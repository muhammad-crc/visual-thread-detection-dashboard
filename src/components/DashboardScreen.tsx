import { useState } from 'react';
import { motion } from 'motion/react';
import { Activity, TrendingUp, Eye } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TacticalCard } from './TacticalComponents';
import { ImageLightbox } from './ImageLightbox';
import { useAlerts } from '../useAlerts';

export const DashboardScreen = () => {
  const { alerts, connected } = useAlerts();
  const [lightbox, setLightbox] = useState<{ url: string; title: string; subtitle: string } | null>(null);

  // All alerts that have a snapshot, newest first (the snapshot grid below).
  const snapshots = alerts.filter((a) => a.imageUrl);

  // ---- Derived real metrics ----
  const cameras = new Set(alerts.map((a) => a.cameraId));
  const criticalCount = alerts.filter((a) => a.severity === 'critical').length;

  const oneHourAgo = Date.now() - 60 * 60 * 1000;
  const recentCount = alerts.filter((a) => new Date(a.timestamp).getTime() >= oneHourAgo).length;
  // Threat index = share of recent alerts that are critical (0.00 - 1.00).
  const recentCritical = alerts.filter(
    (a) => a.severity === 'critical' && new Date(a.timestamp).getTime() >= oneHourAgo
  ).length;
  const threatIndex = recentCount ? recentCritical / recentCount : 0;

  const countByType = (type: string) => alerts.filter((a) => a.type.toLowerCase() === type).length;
  const clusters = [
    { label: 'WEAPON', count: countByType('weapon'), color: 'bg-accent-error' },
    { label: 'FIGHTING', count: countByType('fighting'), color: 'bg-secondary-glow' },
    { label: 'SHOPLIFTING', count: countByType('shoplifting'), color: 'bg-primary-glow' }
  ];
  const maxCluster = Math.max(1, ...clusters.map((c) => c.count));

  // AI confidence chart from the last 7 alerts (oldest -> newest).
  const confSeries = alerts
    .slice(0, 7)
    .reverse()
    .map((a, i) => ({ time: i, value: Math.round(a.confidence * 100) }));
  const chartData = confSeries.length ? confSeries : [{ time: 0, value: 0 }];
  const avgConf = alerts.length
    ? (alerts.reduce((s, a) => s + a.confidence, 0) / alerts.length) * 100
    : 0;

  const kpis = [
    { label: 'ACTIVE_CAMERAS', value: String(cameras.size || 0), trend: connected ? 'LIVE' : 'OFFLINE', color: 'text-primary-glow', border: 'border-primary-glow' },
    { label: 'THREAT_INDEX', value: threatIndex.toFixed(2), trend: threatIndex > 0.5 ? 'ELEVATED' : 'STABLE', color: 'text-secondary-glow', border: 'border-secondary-glow' },
    { label: 'CRITICAL_BREACHES', value: String(criticalCount).padStart(2, '0'), trend: criticalCount ? 'ACTION REQ' : 'NOMINAL', color: 'text-accent-error', border: 'border-accent-error' },
    { label: 'TOTAL_ALERTS', value: String(alerts.length), trend: `${recentCount} /1H`, color: 'text-white', border: 'border-white/20' }
  ];

  const borderForSeverity = (sev: string) =>
    sev === 'critical' ? 'border-accent-error' : sev === 'warning' ? 'border-secondary-glow' : 'border-primary-glow';

  return (
    <div className="space-y-6">
      <ImageLightbox
        url={lightbox?.url ?? null}
        title={lightbox?.title}
        subtitle={lightbox?.subtitle}
        onClose={() => setLightbox(null)}
      />

      {/* KPI Bar (real data) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <TacticalCard key={i} className={`border-l-2 ${kpi.border}`}>
            <span className="text-[10px] font-headline font-bold tracking-[0.2em] text-text-dim/70 uppercase">{kpi.label}</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className={`text-3xl font-mono font-black ${kpi.color}`}>{kpi.value}</span>
              <span className="text-[10px] text-text-dim/40">{kpi.trend}</span>
            </div>
          </TacticalCard>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-6 h-[calc(100vh-280px)]">
        {/* Left: Live Threat Feed (real alerts) */}
        <section className="col-span-12 lg:col-span-3 bg-surface-low flex flex-col overflow-hidden border-l-2 border-primary-glow/20">
          <div className="p-4 bg-surface-high flex justify-between items-center">
            <h2 className="text-[10px] font-headline font-black tracking-widest text-primary-glow uppercase">Live_Threat_Stream</h2>
            <span className={`text-[9px] font-mono flex items-center gap-1 ${connected ? 'text-primary-glow animate-pulse' : 'text-text-dim'}`}>
              {connected ? 'REC' : 'OFF'} <span className={`w-1.5 h-1.5 rounded-full ${connected ? 'bg-primary-glow' : 'bg-text-dim'}`}></span>
            </span>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar">
            {alerts.length === 0 && (
              <div className="text-center py-8 text-[10px] font-mono text-text-dim/50 uppercase">No threats detected</div>
            )}
            {alerts.slice(0, 30).map((alert) => (
              <div key={alert.id} className={`p-3 bg-surface-lowest border-l-2 ${borderForSeverity(alert.severity)} flex flex-col gap-1`}>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono font-bold text-white/80 uppercase">{alert.type} · {alert.cameraId}</span>
                  <span className="text-[9px] font-mono text-text-dim/40">{new Date(alert.timestamp).toLocaleTimeString()}</span>
                </div>
                <div className="text-[11px] text-text-dim leading-relaxed">{alert.description}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Center: snapshots of recent alerts (real images, click to enlarge) */}
        <section className="col-span-12 lg:col-span-6 bg-surface-low flex flex-col overflow-hidden border border-white/5">
          <div className="p-4 bg-surface-high flex justify-between items-center">
            <h2 className="text-[10px] font-headline font-black tracking-widest text-primary-glow uppercase">Recent_Snapshots</h2>
            <span className="text-[9px] font-mono text-text-dim/50">{snapshots.length} CAPTURED</span>
          </div>
          {snapshots.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-2 text-text-dim/30">
              <Activity className="w-6 h-6" />
              <span className="text-[9px] font-mono uppercase tracking-widest">No snapshots yet</span>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-3 custom-scrollbar">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {snapshots.map((alert) => {
                  const subtitle = `${alert.type.toUpperCase()} · ${alert.cameraId} · ${alert.location} · ${(alert.confidence * 100).toFixed(1)}%`;
                  return (
                    <button
                      key={alert.id}
                      onClick={() => setLightbox({ url: alert.imageUrl!, title: alert.type, subtitle })}
                      className="relative group aspect-video bg-surface-lowest overflow-hidden border border-white/5 hover:border-primary-glow/50 transition-colors"
                      title="Click to enlarge"
                    >
                      <img src={alert.imageUrl!} alt={alert.type} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="absolute inset-0 scanline opacity-20 pointer-events-none"></div>
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Eye className="w-5 h-5 text-primary-glow" />
                      </div>
                      <div className="absolute top-2 left-2 flex gap-1">
                        <span className="bg-background/80 px-1.5 py-0.5 text-[8px] font-mono tracking-widest border border-accent-error/30 text-accent-error">{alert.cameraId}</span>
                        <span className="bg-accent-error/20 px-1 text-[8px] font-bold text-accent-error flex items-center">{alert.type.toUpperCase()}</span>
                      </div>
                      <div className="absolute bottom-2 right-2 text-[9px] font-mono text-white/60 bg-background/60 px-1.5">{new Date(alert.timestamp).toLocaleTimeString()}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Right: AI Analytics Overview (real data) */}
        <section className="col-span-12 lg:col-span-3 space-y-6">
          <TacticalCard title="AI_CONFIDENCE_RT" icon={TrendingUp}>
            <div className="h-32 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00f1fe" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00f1fe" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="value" stroke="#00f1fe" fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-between text-[9px] font-mono text-text-dim/50">
              <span>RECENT</span>
              <span>AVG_{avgConf.toFixed(1)}%</span>
              <span>LIVE</span>
            </div>
          </TacticalCard>

          <TacticalCard title="DETECTION_CLUSTERS" icon={Activity}>
            <div className="space-y-4">
              {clusters.map((stat, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[10px] font-mono mb-1">
                    <span className="text-text-dim">{stat.label}</span>
                    <span className="text-white">{stat.count}</span>
                  </div>
                  <div className="w-full h-1 bg-surface-highest">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(stat.count / maxCluster) * 100}%` }}
                      className={`h-full ${stat.color} shadow-[0_0_8px_rgba(0,255,170,0.5)]`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </TacticalCard>

          <TacticalCard title="SYSTEM_DIAGNOSTICS">
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'BACKEND', value: connected ? 'ONLINE' : 'OFFLINE', color: connected ? 'text-primary-glow' : 'text-accent-error' },
                { label: 'STREAM', value: connected ? 'LIVE' : 'DOWN', color: connected ? 'text-primary-glow' : 'text-accent-error' },
                { label: 'CAMERAS', value: String(cameras.size || 0), color: 'text-secondary-glow' },
                { label: 'ALERTS', value: String(alerts.length), color: 'text-white' }
              ].map((diag, i) => (
                <div key={i} className="bg-surface-lowest p-2 border border-white/5">
                  <div className="text-[8px] text-text-dim/60 font-mono">{diag.label}</div>
                  <div className={`text-xs font-mono ${diag.color}`}>{diag.value}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2">
              <div className={`w-1.5 h-1.5 rounded-full ${connected ? 'bg-primary-glow animate-pulse' : 'bg-accent-error'}`}></div>
              <span className={`text-[9px] font-mono tracking-widest ${connected ? 'text-primary-glow' : 'text-accent-error'}`}>
                {connected ? 'NETWORK_BACKBONE_STABLE' : 'BACKEND_UNREACHABLE'}
              </span>
            </div>
          </TacticalCard>
        </section>
      </div>
    </div>
  );
};
