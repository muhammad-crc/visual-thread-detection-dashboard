/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { User } from "./types";
import { Layout } from "./components/Layout";
import { LoginScreen } from "./components/LoginScreen";
import { DashboardScreen } from "./components/DashboardScreen";
import { CamerasScreen } from "./components/CamerasScreen";
import { AlertsScreen } from "./components/AlertsScreen";
import { AnalyticsScreen } from "./components/AnalyticsScreen";
import { LogsScreen } from "./components/LogsScreen";
import { ConfigScreen } from "./components/ConfigScreen";
import { AdminsScreen } from "./components/AdminsScreen";
import { DocumentationScreen } from "./components/DocumentationScreen";
import { UseCasesScreen } from "./components/UseCasesScreen";
import { fetchMe, getStoredUser, logout } from "./auth";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  // On load, validate any stored token against the backend.
  useEffect(() => {
    let mounted = true;
    setUser(getStoredUser()); // optimistic — avoids a flash of the login screen
    fetchMe()
      .then((u) => mounted && setUser(u))
      .finally(() => mounted && setIsAuthReady(true));
    return () => {
      mounted = false;
    };
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
  };

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  if (!isAuthReady) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-2 border-primary-glow border-t-transparent rounded-full animate-spin shadow-[0_0_15px_#1853ff]"></div>
          <span className="font-mono text-[10px] text-primary-glow tracking-[0.3em] uppercase animate-pulse">
            Initializing_Visual Threat Detection_AI
          </span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const isSuper = user.role === "superadmin";

  return (
    <BrowserRouter>
      <Layout user={user} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardScreen />} />
          <Route path="/cameras" element={<CamerasScreen />} />
          <Route path="/alerts" element={<AlertsScreen />} />
          <Route path="/analytics" element={<AnalyticsScreen />} />
          <Route path="/logs" element={<LogsScreen />} />
          <Route path="/architecture" element={<DocumentationScreen />} />
          <Route path="/usecases" element={<UseCasesScreen />} />
          <Route path="/settings" element={<ConfigScreen />} />
          <Route
            path="/admins"
            element={isSuper ? <AdminsScreen /> : <Navigate to="/dashboard" replace />}
          />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
