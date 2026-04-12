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
} from "lucide-react";
import { Screen } from "../types";

interface LayoutProps {
  children: React.ReactNode;
  activeScreen: Screen;
  onScreenChange: (screen: Screen) => void;
  onLogout: () => void;
}

export const Layout = ({
  children,
  activeScreen,
  onScreenChange,
  onLogout,
}: LayoutProps) => {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
    { id: "cameras", label: "Live Cameras", icon: Video },
    { id: "alerts", label: "Alerts", icon: AlertTriangle },
    { id: "analytics", label: "Analytics", icon: Activity },
    { id: "logs", label: "Logs", icon: Terminal },
    { id: "config", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background text-white flex flex-col overflow-hidden">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-background shadow-[0_0_15px_rgba(0,255,170,0.05)] border-b border-white/5">
        <div className="flex items-center gap-8">
          <span className="text-xl font-black tracking-widest text-primary-glow font-headline uppercase">
            Visual Thread Detection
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
          <div className="w-8 h-8 rounded bg-surface-highest border border-white/10 overflow-hidden">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhG-pijSCA9TruqBD338-iMH3aHkY5hugnZLhTHaI9naSOvWUao8-73Bp1rr7ACQvXUgsEoyBVRICZxT0yOYVjot2JwK8zfoNh4MxAuSUQAQAYVKCOTBWShPfzIrjQOt6tdW4qAU5wyIBZPjF2_fIFz7FQiEgc8X9EtQcwGe-O89Jy74QWo1SxAr4bq493G7a8Zk3Z1vBbjWB22JoSWEXB6888QR5K39QksxxTgxTzFuFkL290as3D7tFlDluCQIfF5-GMLP7l0DIi"
              alt="Operator"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      <div className="flex flex-1 pt-16 h-screen">
        {/* SideNavBar */}
        <aside className="w-64 bg-surface-low border-r border-white/5 flex flex-col transition-all duration-300">
          <div className="p-6 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-surface-high flex items-center justify-center border border-primary-glow/20">
                <Network className="w-5 h-5 text-primary-glow" />
              </div>
              <div>
                <p className="font-headline text-[10px] tracking-[0.1em] uppercase text-primary-glow font-bold">
                  NODE_ALPHA_01
                </p>
                <p className="font-headline text-[8px] tracking-[0.05em] uppercase text-text-dim">
                  SECURE_ENCLAVE
                </p>
              </div>
            </div>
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
                onClick={() => onScreenChange(item.id as Screen)}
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
