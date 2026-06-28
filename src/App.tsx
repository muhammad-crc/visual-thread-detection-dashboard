/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Screen, User } from "./types";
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
  const [activeScreen, setActiveScreen] = useState<Screen>("dashboard");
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
    setActiveScreen("dashboard");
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

  const renderScreen = () => {
    switch (activeScreen) {
      case "dashboard":
        return <DashboardScreen />;
      case "cameras":
        return <CamerasScreen />;
      case "alerts":
        return <AlertsScreen />;
      case "analytics":
        return <AnalyticsScreen />;
      case "logs":
        return <LogsScreen />;
      case "config":
        return <ConfigScreen />;
      case "docs":
        return <DocumentationScreen />;
      case "usecases":
        return <UseCasesScreen />;
      case "admins":
        return isSuper ? <AdminsScreen /> : <DashboardScreen />;
      default:
        return <DashboardScreen />;
    }
  };

  return (
    <Layout
      user={user}
      activeScreen={activeScreen}
      onScreenChange={setActiveScreen}
      onLogout={handleLogout}
    >
      {renderScreen()}
    </Layout>
  );
}
