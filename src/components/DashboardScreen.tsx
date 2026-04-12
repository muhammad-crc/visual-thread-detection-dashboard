import { motion } from 'motion/react';
import { Activity, TrendingUp } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { TacticalCard } from './TacticalComponents';

const analyticsData = [
  { time: 'T-60', value: 40 },
  { time: 'T-50', value: 60 },
  { time: 'T-40', value: 80 },
  { time: 'T-30', value: 50 },
  { time: 'T-20', value: 70 },
  { time: 'T-10', value: 90 },
  { time: 'LIVE', value: 100 },
];

export const DashboardScreen = () => {
  return (
    <div className="space-y-6">
      {/* KPI Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'ACTIVE_NODES', value: '1,402', trend: '+12.4%', color: 'text-primary-glow', border: 'border-primary-glow' },
          { label: 'THREAT_INDEX', value: '0.04', trend: 'STABLE', color: 'text-secondary-glow', border: 'border-secondary-glow' },
          { label: 'CRITICAL_BREACHES', value: '00', trend: 'NOMINAL', color: 'text-accent-error', border: 'border-accent-error' },
          { label: 'UPTIME_CORE', value: '99.98%', trend: 'MS_34', color: 'text-white', border: 'border-white/20' },
        ].map((kpi, i) => (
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
        {/* Left: Live Threat Feed */}
        <section className="col-span-12 lg:col-span-3 bg-surface-low flex flex-col overflow-hidden border-l-2 border-primary-glow/20">
          <div className="p-4 bg-surface-high flex justify-between items-center">
            <h2 className="text-[10px] font-headline font-black tracking-widest text-primary-glow uppercase">Live_Threat_Stream</h2>
            <span className="text-[9px] font-mono text-primary-glow animate-pulse flex items-center gap-1">
              REC <span className="w-1.5 h-1.5 bg-primary-glow rounded-full"></span>
            </span>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar">
            {[
              { id: 'UID_8829_SEC', time: '14:22:01', msg: 'Authorized entry detected at Perimeter A-4. Facial signature verified.', color: 'border-primary-glow' },
              { id: 'ANOMALY_DET_09', time: '14:21:44', msg: 'Unidentified thermal signature in Loading Bay 2. Scanning for ID...', color: 'border-accent-error' },
              { id: 'SYS_REBOOT_7', time: '14:21:12', msg: 'Camera node 102 successfully recalibrated. AI model updated.', color: 'border-white/10', opacity: 'opacity-60' },
              { id: 'DATA_UPLINK', time: '14:19:55', msg: 'Satellite bridge established. 1.2GB/s throughput nominal.', color: 'border-secondary-glow' },
              { id: 'LOG_CHECK', time: '14:18:30', msg: 'Automated sweep of sector 7 complete. No threats identified.', color: 'border-white/10' },
            ].map((item, i) => (
              <div key={i} className={`p-3 bg-surface-lowest border-l-2 ${item.color} ${item.opacity || ''} flex flex-col gap-1`}>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono font-bold text-white/80">{item.id}</span>
                  <span className="text-[9px] font-mono text-text-dim/40">{item.time}</span>
                </div>
                <div className="text-[11px] text-text-dim leading-relaxed">{item.msg}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Center: 2x2 Camera Grid */}
        <section className="col-span-12 lg:col-span-6 grid grid-cols-2 grid-rows-2 gap-4">
          {[
            { id: 'CAM_01_SERVER_RM', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsSA8xH8lcxPqdRK_ET-tjwToufP17o6QcxPfrPwCOgMpUGX_U0QxW4LXRCoekEBm6aQA5kX2cFGRatHewRX3uvfVydFPP5qPuVX65yeEe3gxsLvvuHJBNLJUCaiFRW26l8Sjl3H2G1IqP6XKN6XzjmokTzJF6mh2Qu8QUimtRnu5Yh38-5TP5Rg4WhSNofsP9D5UQ5W51LGUZ2bWt5S1kNpbLtfWbtuM2sXgpGYNuKfUyiQsMTMDuD361jrn3O-_OATNqFt2LZzPH', color: 'text-primary-glow', border: 'border-primary-glow/30' },
            { id: 'CAM_02_EXT_NORTH', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuKH6whNKFMmXka6KbkRWmJHWoZNpFnGyzcLsfKjSCMm9rISdM1Yt_nBGY3SQmxn8NVrGxpoQkZ8ZW0PntJgqj4uRLk87Mo8V0Vwgcggu3q8S2yf5KLOUIIo7V69Ud79gCmka0sqi1Qb4P2Gq2dUV5H9mkNIjnmhEX7pan1LqOSWITiQ9viAWmvrJC0xWTqoqH7taWQHl9wNumAE-CkbVPamllMQ1kkH0HXIQEAr-CsJJQlDmFSQwhtv2IXlF3uwdmHrihYUxnzsmV', color: 'text-secondary-glow', border: 'border-secondary-glow/30' },
            { id: 'CAM_03_LOGISTICS', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvqV3pv2nX7viFeGv5Dy1jq7p74egqQ975UUxEbFJU-_tluxlMg5MCNE5JW4lJ9Y_-y6DK8dXxMtjKuKKUcfHSWBKfIZ3FwUQTMWJFJXO-8oNF-YptEkeHqqmbJylT4s7ChPkdFWY4kEFfbcEpL1mra_9DPQu2SJPgloucelXwxc8kluqxjjY8YXq3SRw6_FK0Pj18-v3qs2rVGStYIqdeakMHibpcQ_OG8v8Ab5MGMj5oIdi3Ei-wriH7zwW-Syht0FFG3fndNK71', color: 'text-accent-error', border: 'border-accent-error/30', alert: 'DETECT_MVT' },
            { id: 'CAM_04_EX_SUITE', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXVTfrYcvjiJeJlPPUnak1gokwY-vqBgGyl4ald6sEUBM2QvbeZWjdwTAyWZZQ6kowBomF8TiFwzSSftjdnI0W5r6vgbYNhhwUqTRIED84P2yFM1TPHjnoKvPwIU6MPmdm8sglHZk2i6_vTuJBi4jU1_uAFMCTVsdG9jBuhrldc-mF5y-9I4LF6EURHLefobkeLP9AqVwm7gKhB4AMsEwZUaP8pWDLB8p-ZeuyGgVgzrSUd-wJhWRKzUZvaDre_Ra5drQZYIMwfsbJ', color: 'text-primary-glow', border: 'border-primary-glow/30' },
          ].map((cam, i) => (
            <div key={i} className="relative group bg-surface-lowest overflow-hidden border border-white/5">
              <img 
                src={cam.src} 
                alt={cam.id} 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
              />
              <div className="absolute inset-0 scanline opacity-20 pointer-events-none"></div>
              <div className="absolute top-3 left-3 flex gap-2">
                <span className={`bg-background/80 px-2 py-0.5 text-[9px] font-mono tracking-widest border ${cam.border} ${cam.color}`}>
                  {cam.id}
                </span>
                {cam.alert && (
                  <span className="bg-accent-error/20 px-1 text-[8px] font-bold text-accent-error animate-pulse flex items-center">
                    {cam.alert}
                  </span>
                )}
              </div>
              <div className="absolute bottom-3 right-3 text-[10px] font-mono text-white/60 bg-background/60 px-2">14:22:15:09</div>
              <div className={`absolute inset-0 border-2 border-transparent group-hover:${cam.border} transition-all pointer-events-none`}></div>
            </div>
          ))}
        </section>

        {/* Right: AI Analytics Overview */}
        <section className="col-span-12 lg:col-span-3 space-y-6">
          <TacticalCard title="AI_CONFIDENCE_RT" icon={TrendingUp}>
            <div className="h-32 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsData}>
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
              <span>T-60M</span>
              <span>NOMINAL_98.2%</span>
              <span>LIVE</span>
            </div>
          </TacticalCard>

          <TacticalCard title="OBJECT_CLUSTERS" icon={Activity}>
            <div className="space-y-4">
              {[
                { label: 'PERSON_DET', count: 42, color: 'bg-primary-glow', width: '65%' },
                { label: 'VEHICLE_LOG', count: 12, color: 'bg-secondary-glow', width: '20%' },
                { label: 'UNK_THREAT', count: 0, color: 'bg-accent-error', width: '0%' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[10px] font-mono mb-1">
                    <span className="text-text-dim">{stat.label}</span>
                    <span className="text-white">{stat.count} active</span>
                  </div>
                  <div className="w-full h-1 bg-surface-highest">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: stat.width }}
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
                { label: 'LATENCY', value: '14ms', color: 'text-primary-glow' },
                { label: 'ENCRYPTION', value: 'AES_256', color: 'text-primary-glow' },
                { label: 'SENS_GAIN', value: 'AUTO', color: 'text-secondary-glow' },
                { label: 'BUFF_LVL', value: '4%', color: 'text-white' },
              ].map((diag, i) => (
                <div key={i} className="bg-surface-lowest p-2 border border-white/5">
                  <div className="text-[8px] text-text-dim/60 font-mono">{diag.label}</div>
                  <div className={`text-xs font-mono ${diag.color}`}>{diag.value}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-primary-glow rounded-full animate-pulse"></div>
              <span className="text-[9px] font-mono text-primary-glow tracking-widest">NETWORK_BACKBONE_STABLE</span>
            </div>
          </TacticalCard>
        </section>
      </div>
    </div>
  );
};
