import { useState, useEffect, useRef } from "react";
import {
  Terminal,
  Search,
  Download,
  Trash2,
  Filter,
  ChevronRight,
} from "lucide-react";
import {
  TacticalCard,
  TacticalInput,
  TacticalButton,
} from "./TacticalComponents";

interface LogEntry {
  id: string;
  timestamp: string;
  subsystem: string;
  level: "INFO" | "WARN" | "ERROR" | "DEBUG";
  message: string;
}

const INITIAL_LOGS: LogEntry[] = [
  {
    id: "L-001",
    timestamp: "2026-04-11T14:22:01Z",
    subsystem: "AUTH",
    level: "INFO",
    message: "User session validated: OPERATOR_ADMIN_29",
  },
  {
    id: "L-002",
    timestamp: "2026-04-11T14:21:55Z",
    subsystem: "NET",
    level: "DEBUG",
    message: "Handshake successful with satellite node SAT-04",
  },
  {
    id: "L-003",
    timestamp: "2026-04-11T14:21:44Z",
    subsystem: "AI_CORE",
    level: "WARN",
    message: "Anomalous thermal pattern detected in sector 4. Confidence: 0.84",
  },
  {
    id: "L-004",
    timestamp: "2026-04-11T14:20:30Z",
    subsystem: "STORAGE",
    level: "INFO",
    message: "Archive rotation complete. 4.2GB transferred to cold storage.",
  },
  {
    id: "L-005",
    timestamp: "2026-04-11T14:19:12Z",
    subsystem: "CAM_DRV",
    level: "ERROR",
    message: "Node CAM_05 heartbeat lost. Attempting auto-recovery...",
  },
  {
    id: "L-006",
    timestamp: "2026-04-11T14:18:45Z",
    subsystem: "SYS",
    level: "INFO",
    message: "Kernel patch 2.04.1 applied successfully.",
  },
  {
    id: "L-007",
    timestamp: "2026-04-11T14:17:22Z",
    subsystem: "AUTH",
    level: "DEBUG",
    message: "Biometric cache refreshed.",
  },
  {
    id: "L-008",
    timestamp: "2026-04-11T14:16:05Z",
    subsystem: "AI_CORE",
    level: "INFO",
    message: "Model weights updated for object classification.",
  },
];

let logCounter = INITIAL_LOGS.length + 1;

export const LogsScreen = () => {
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [searchQuery, setSearchQuery] = useState("");
  const [newestLogId, setNewestLogId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Simulate incoming logs
  useEffect(() => {
    const subsystems = ["AUTH", "NET", "AI_CORE", "SYS", "CAM_DRV", "STORAGE"];
    const levels: ("INFO" | "WARN" | "ERROR" | "DEBUG")[] = [
      "INFO",
      "DEBUG",
      "INFO",
      "INFO",
      "WARN",
    ];
    const messages = [
      "Heartbeat signal received from node ALPHA_01",
      "Packet inspection complete. No malicious payloads found.",
      "Thermal sensor recalibrated.",
      "Database query optimized: SELECT * FROM threat_vectors",
      "Uplink latency stabilized at 14ms",
    ];

    const interval = setInterval(() => {
      const id = `L-${String(logCounter++).padStart(4, "0")}`;
      const newLog: LogEntry = {
        id,
        timestamp: new Date().toISOString(),
        subsystem: subsystems[Math.floor(Math.random() * subsystems.length)],
        level: levels[Math.floor(Math.random() * levels.length)],
        message: messages[Math.floor(Math.random() * messages.length)],
      };

      setNewestLogId(id);
      setLogs((prev) => [newLog, ...prev].slice(0, 100));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const filteredLogs = logs.filter(
    (log) =>
      log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.subsystem.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.level.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const getLevelColor = (level: string) => {
    switch (level) {
      case "ERROR":
        return "text-accent-error";
      case "WARN":
        return "text-secondary-glow";
      case "DEBUG":
        return "text-white/40";
      default:
        return "text-primary-glow";
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-headline font-black tracking-widest text-white uppercase">
            System_Logs
          </h1>
          <div className="flex items-center gap-2 px-3 py-1 bg-surface-high border border-white/10">
            <div className="w-1.5 h-1.5 bg-primary-glow rounded-full animate-pulse"></div>
            <span className="font-mono text-[10px] text-primary-glow uppercase tracking-widest">
              Live_Stream
            </span>
          </div>
        </div>
        <div className="flex gap-3">
          <TacticalButton variant="ghost" className="text-[10px] py-2">
            <Download className="w-3 h-3 mr-2" />
            Download
          </TacticalButton>
          <TacticalButton
            variant="ghost"
            className="text-[10px] py-2 text-accent-error/60 hover:text-accent-error"
          >
            <Trash2 className="w-3 h-3 mr-2" />
            Clear
          </TacticalButton>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 flex-1 overflow-hidden">
        {/* Sidebar Filters */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <TacticalCard title="SEARCH_LOGS" icon={Search}>
            <TacticalInput
              placeholder="Filter by keyword..."
              value={searchQuery}
              onChange={(e: any) => setSearchQuery(e.target.value)}
              icon={Search}
            />
          </TacticalCard>

          <TacticalCard title="SUBSYSTEMS" icon={Filter}>
            <div className="space-y-2">
              {["AUTH", "NET", "AI_CORE", "SYS", "CAM_DRV", "STORAGE"].map(
                (sub) => (
                  <button
                    key={sub}
                    className="w-full flex justify-between items-center p-2 bg-surface-lowest border border-white/5 hover:border-primary-glow/30 transition-colors group"
                  >
                    <span className="text-[10px] font-mono text-text-dim group-hover:text-white uppercase">
                      {sub}
                    </span>
                    <ChevronRight className="w-3 h-3 text-text-dim/20 group-hover:text-primary-glow" />
                  </button>
                ),
              )}
            </div>
          </TacticalCard>

          <TacticalCard title="LOG_LEVELS">
            <div className="grid grid-cols-2 gap-2">
              {["INFO", "WARN", "ERROR", "DEBUG"].map((level) => (
                <button
                  key={level}
                  className="p-2 bg-surface-lowest border border-white/5 text-[9px] font-mono text-text-dim hover:text-white uppercase"
                >
                  {level}
                </button>
              ))}
            </div>
          </TacticalCard>
        </div>

        {/* Terminal View */}
        <div className="col-span-12 lg:col-span-9 bg-surface-lowest border border-white/5 flex flex-col overflow-hidden relative">
          <div className="absolute inset-0 scanline opacity-[0.03] pointer-events-none"></div>

          {/* Terminal Header */}
          <div className="p-3 bg-surface-high border-b border-white/5 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Terminal className="w-4 h-4 text-primary-glow" />
              <span className="text-[10px] font-mono text-text-dim uppercase tracking-widest">
                root@Visual Thread Detection:~# tail -f /var/log/syslog
              </span>
            </div>
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-white/10"></div>
              <div className="w-2 h-2 rounded-full bg-white/10"></div>
              <div className="w-2 h-2 rounded-full bg-white/10"></div>
            </div>
          </div>

          {/* Terminal Content */}
          <div
            className="flex-1 overflow-y-auto p-4 font-mono text-[11px] space-y-1 custom-scrollbar"
            ref={scrollRef}
          >
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className={`flex gap-4 group hover:bg-white/5 py-0.5 px-2 -mx-2 transition-colors ${log.id === newestLogId ? "animate-[fadeSlideIn_0.3s_ease-out]" : ""}`}
              >
                <span className="text-text-dim/30 shrink-0">
                  [{new Date(log.timestamp).toLocaleTimeString()}]
                </span>
                <span
                  className={`w-16 shrink-0 font-bold ${getLevelColor(log.level)}`}
                >
                  {log.level}
                </span>
                <span className="text-secondary-glow/60 shrink-0 w-20">
                  [{log.subsystem}]
                </span>
                <span className="text-white/80">{log.message}</span>
              </div>
            ))}
            <div className="flex gap-4 py-0.5 px-2 -mx-2">
              <span className="text-primary-glow animate-pulse">_</span>
            </div>
          </div>

          {/* Terminal Footer */}
          <div className="p-2 bg-surface-low border-t border-white/5 flex justify-between items-center px-4">
            <span className="text-[9px] font-mono text-text-dim/40 uppercase">
              Showing {filteredLogs.length} entries
            </span>
            <div className="flex gap-4 text-[9px] font-mono text-text-dim/40 uppercase">
              <span>UTF-8</span>
              <span>LF</span>
              <span>Visual Thread Detection_OS v2.04</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
