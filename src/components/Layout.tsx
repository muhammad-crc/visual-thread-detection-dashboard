import { useState, useEffect } from "react";
import {
  Shield,
  BellRing,
  LayoutGrid,
  Video,
  AlertTriangle,
  Activity,
  Terminal,
  Settings,
  HelpCircle,
  Lock,
  Network,
  Menu,
  X,
  UserCog,
} from "lucide-react";
import { Screen, User } from "../types";

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  activeScreen: Screen;
  onScreenChange: (screen: Screen) => void;
  onLogout: () => void;
}

export const Layout = ({
  children,
  user,
  activeScreen,
  onScreenChange,
  onLogout,
}: LayoutProps) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    if (!mobileSidebarOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileSidebarOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileSidebarOpen]);

  useEffect(() => {
    if (!mobileSidebarOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileSidebarOpen]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mq.matches) setMobileSidebarOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
    { id: "cameras", label: "Live Cameras", icon: Video },
    { id: "alerts", label: "Alerts", icon: AlertTriangle },
    { id: "analytics", label: "Analytics", icon: Activity },
    { id: "logs", label: "Logs", icon: Terminal },
    { id: "config", label: "Settings", icon: Settings },
    // Super-admin only: manage admin accounts.
    ...(user.role === "superadmin"
      ? [{ id: "admins", label: "Admins", icon: UserCog }]
      : []),
  ];

  const initials = (user.name || user.email || "?")
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join("");

  return (
    <div className="min-h-screen bg-background text-white flex flex-col overflow-hidden">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-60 flex justify-between items-center px-4 sm:px-6 h-16 bg-background shadow-[0_0_15px_rgba(0,255,170,0.05)] border-b border-white/5">
        <div className="flex items-center gap-3 md:gap-8 min-w-0">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen((o) => !o)}
            className="md:hidden shrink-0 p-2 -ml-1 text-primary-glow hover:bg-surface-high rounded transition-colors"
            aria-expanded={mobileSidebarOpen}
            aria-label={mobileSidebarOpen ? "Close navigation" : "Open navigation"}
          >
            {mobileSidebarOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
          <span className="text-base sm:text-xl font-black tracking-widest text-primary-glow font-headline uppercase truncate">
            Visual Threat Detection
          </span>
          <nav className="hidden md:flex gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onScreenChange(item.id as Screen)}
                className={`
                  font-headline tracking-tighter uppercase font-bold text-sm transition-colors pb-1 border-b-2
                  ${activeScreen === item.id ? "text-primary-glow border-primary-glow" : "text-text-dim border-transparent hover:text-primary-glow"}
                `}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-text-dim hover:bg-surface-high transition-all rounded">
            <Shield className="w-5 h-5" />
          </button>
          <button className="p-2 text-text-dim hover:bg-surface-high transition-all rounded relative">
            <BellRing className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-accent-error rounded-full ring-2 ring-background"></span>
          </button>
          <div className="hidden sm:flex flex-col items-end leading-tight">
            <span className="font-headline text-[11px] font-bold text-white truncate max-w-[140px]">{user.name || user.email}</span>
            <span className={`font-mono text-[8px] uppercase tracking-widest ${user.role === "superadmin" ? "text-secondary-glow" : "text-text-dim"}`}>
              {user.role === "superadmin" ? "SUPER ADMIN" : "ADMIN"}
            </span>
          </div>
          <div className="w-8 h-8 rounded bg-surface-highest border border-primary-glow/30 flex items-center justify-center font-headline text-[11px] font-bold text-primary-glow">
            {initials}
          </div>
          <button
            onClick={onLogout}
            title="Log out"
            className="p-2 text-text-dim hover:text-accent-error hover:bg-surface-high transition-all rounded"
          >
            <Lock className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile: dim background when drawer open */}
      <div
        role="presentation"
        className={`fixed inset-0 z-55 bg-black/70 backdrop-blur-[2px] transition-opacity md:hidden ${
          mobileSidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileSidebarOpen(false)}
      />

      <div className="flex flex-1 pt-16 h-screen min-h-0">
        {/* SideNavBar — drawer on mobile, static on md+ */}
        <aside
          className={`
            fixed md:static inset-y-0 left-0 z-56 md:z-auto
            top-16 md:top-auto
            w-64 max-w-[85vw] md:max-w-none
            bg-surface-low border-r border-white/5 flex flex-col
            transition-transform duration-300 ease-out
            md:translate-x-0
            ${mobileSidebarOpen ? "translate-x-0 shadow-2xl shadow-black/50" : "-translate-x-full"}
          `}
        >
          <div className="p-6 border-b border-white/5 flex items-start justify-between gap-2 md:block">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 shrink-0 bg-surface-high flex items-center justify-center border border-primary-glow/20">
                <Network className="w-5 h-5 text-primary-glow" />
              </div>
              <div className="min-w-0">
                <p className="font-headline text-[10px] tracking-[0.1em] uppercase text-primary-glow font-bold">
                  NODE_ALPHA_01
                </p>
                <p className="font-headline text-[8px] tracking-[0.05em] uppercase text-text-dim">
                  SECURE_ENCLAVE
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="md:hidden shrink-0 p-1.5 text-text-dim hover:text-primary-glow rounded"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 py-4 overflow-y-auto">
            <div className="px-3 mb-2">
              <p className="px-3 py-2 font-headline text-[10px] tracking-[0.1em] uppercase text-text-dim opacity-50">
                Operations
              </p>
            </div>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onScreenChange(item.id as Screen);
                  setMobileSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-4 px-6 py-3 transition-all duration-300
                  ${
                    activeScreen === item.id
                      ? "bg-surface-high text-primary-glow border-l-2 border-primary-glow"
                      : "text-text-dim opacity-70 hover:bg-surface-high hover:opacity-100 border-l-2 border-transparent"
                  }
                `}
              >
                <item.icon className="w-4 h-4" />
                <span className="font-headline text-[10px] tracking-[0.1em] uppercase">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="p-6 space-y-4">
            <button className="w-full py-3 bg-primary-glow text-surface-lowest font-headline font-bold text-[10px] tracking-widest uppercase hover:brightness-110 transition-all clipped-corner">
              INITIATE SCAN
            </button>
            <div className="flex justify-between pt-4 border-t border-white/5">
              <button className="text-text-dim opacity-70 hover:text-primary-glow transition-colors">
                <HelpCircle className="w-4 h-4" />
              </button>
              <button
                onClick={onLogout}
                className="text-text-dim opacity-70 hover:text-accent-error transition-colors"
              >
                <Lock className="w-4 h-4" />
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-hidden relative">
          <div className="absolute inset-0 scanline opacity-[0.02] pointer-events-none"></div>
          <div className="h-full overflow-y-auto p-6 custom-scrollbar">
            {children}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="fixed bottom-0 w-full z-50 flex justify-between items-center px-4 h-8 bg-surface-lowest border-t border-white/5">
        <div className="flex items-center gap-6">
          <span className="font-mono text-[9px] uppercase tracking-widest text-white/20">
            SYSTEM_STABLE // 128-BIT_ENC
          </span>
          <div className="flex gap-4">
            <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-glow/40 hover:text-secondary-glow cursor-pointer transition-colors">
              UPLINK_PRIMARY
            </span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-white/20">
              LATENCY: 14MS
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-primary-glow rounded-full animate-pulse"></span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-primary-glow">
            HEARTBEAT
          </span>
        </div>
      </footer>
    </div>
  );
};
