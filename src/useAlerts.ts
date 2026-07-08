/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Shared hook: loads alert history once, then keeps it live via WebSocket.
 * Used by both the Alerts screen and the Dashboard so they share one source of truth.
 */

import { useCallback, useEffect, useState } from 'react';
import { Alert } from './types';
import { getAlerts, deleteAlert, bulkDeleteAlerts, connectAlertSocket } from './api';

/**
 * Live alerts for the current user. The backend already scopes results to the
 * logged-in account; `ownerId` lets a super-admin view one specific admin's feed.
 */
export function useAlerts(limit = 100, ownerId?: string) {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    getAlerts(limit, ownerId)
      .then((data) => mounted && setAlerts(data))
      .catch((e) => mounted && setError(e.message))
      .finally(() => mounted && setLoading(false));

    const disconnect = connectAlertSocket({
      onCreated: (alert) => {
        // When viewing one admin's feed, ignore live events for other owners.
        if (ownerId && alert.ownerId !== ownerId) return;
        setAlerts((prev) => [alert, ...prev.filter((a) => a.id !== alert.id)]);
      },
      onDeleted: (id) => setAlerts((prev) => prev.filter((a) => a.id !== id)),
      onStatusChange: (isConnected) => mounted && setConnected(isConnected)
    });

    return () => {
      mounted = false;
      disconnect();
    };
  }, [limit, ownerId]);

  const remove = useCallback(async (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    try {
      await deleteAlert(id);
    } catch {
      getAlerts(limit, ownerId).then(setAlerts).catch(() => undefined);
    }
  }, [limit, ownerId]);

  const removeMany = useCallback(async (ids: string[]) => {
    const idSet = new Set(ids);
    setAlerts((prev) => prev.filter((a) => !idSet.has(a.id)));
    try {
      await bulkDeleteAlerts(ids);
    } catch {
      getAlerts(limit, ownerId).then(setAlerts).catch(() => undefined);
    }
  }, [limit, ownerId]);

  return { alerts, connected, loading, error, remove, removeMany };
}

