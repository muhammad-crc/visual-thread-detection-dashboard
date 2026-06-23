/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Auth client: login/logout, token + user storage (localStorage), and the
 * super-admin user-management API. The token is attached to all backend calls.
 */

import { User } from './types';

const API_URL: string =
  (import.meta as any).env?.VITE_API_URL?.replace(/\/$/, '') || 'http://localhost:8000';

const TOKEN_KEY = 'vtd_token';
const USER_KEY = 'vtd_user';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): User | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

function setSession(token: string, user: User): void {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

/** Authorization header (spread into fetch options) when logged in. */
export function authHeader(): Record<string, string> {
  const t = getToken();
  return t ? { Authorization: `Bearer ${t}` } : {};
}

/** Log in with email + password. Stores the session and returns the user. */
export async function login(email: string, password: string): Promise<User> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const detail = await res.json().catch(() => ({}));
    throw new Error(detail.detail || 'Login failed');
  }
  const data = await res.json();
  setSession(data.token, data.user);
  return data.user as User;
}

export function logout(): void {
  clearSession();
}

/** Verify the stored token is still valid and refresh the user. */
export async function fetchMe(): Promise<User | null> {
  if (!getToken()) return null;
  const res = await fetch(`${API_URL}/auth/me`, { headers: { ...authHeader() } });
  if (!res.ok) {
    clearSession();
    return null;
  }
  const user = (await res.json()) as User;
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
}

// --- Super-admin: user management ------------------------------------------

export async function listUsers(): Promise<User[]> {
  const res = await fetch(`${API_URL}/users`, { headers: { ...authHeader() } });
  if (!res.ok) throw new Error(`GET /users failed: ${res.status}`);
  return res.json();
}

export async function createUser(email: string, name: string, password: string): Promise<User> {
  const res = await fetch(`${API_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeader() },
    body: JSON.stringify({ email, name, password }),
  });
  if (!res.ok) {
    const detail = await res.json().catch(() => ({}));
    throw new Error(detail.detail || 'Could not create admin');
  }
  return res.json();
}

export async function updateUser(
  id: string,
  changes: { name?: string; active?: boolean; password?: string; regenerateKey?: boolean }
): Promise<User> {
  const res = await fetch(`${API_URL}/users/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...authHeader() },
    body: JSON.stringify(changes),
  });
  if (!res.ok) throw new Error(`Update failed: ${res.status}`);
  return res.json();
}

export async function deleteUser(id: string): Promise<void> {
  const res = await fetch(`${API_URL}/users/${id}`, {
    method: 'DELETE',
    headers: { ...authHeader() },
  });
  if (!res.ok && res.status !== 204) throw new Error(`Delete failed: ${res.status}`);
}
