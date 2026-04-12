import { motion } from 'motion/react';
import { 
  AlertTriangle, 
  ShieldAlert, 
  Clock, 
  MapPin, 
  Eye, 
  CheckCircle2, 
  Filter,
  Download,
  Siren,
  Video
} from 'lucide-react';
import { TacticalCard, TacticalButton } from './TacticalComponents';
import { Alert } from '../types';

const MOCK_ALERTS: Alert[] = [
  {
    id: 'AL-9928',
    timestamp: '2026-04-11T14:21:44Z',
    cameraId: 'CAM_03',
    location: 'Logistics Bay 2',
    type: 'Unidentified Motion',
    severity: 'critical',
    description: 'Thermal signature detected in restricted zone after hours. No corresponding ID badge found.',
    confidence: 0.94
  },
  {
    id: 'AL-9927',
    timestamp: '2026-04-11T14:15:12Z',
    cameraId: 'CAM_01',
    location: 'Server Room Alpha',
    type: 'Access Violation',
    severity: 'warning',
    description: 'Multiple failed biometric attempts at Rack 4 enclosure.',
    confidence: 0.88
  },
  {
    id: 'AL-9926',
    timestamp: '2026-04-11T13:55:01Z',
    cameraId: 'CAM_02',
    location: 'Exterior North',
    type: 'Perimeter Breach',
    severity: 'info',
    description: 'Fence vibration sensor triggered. Visual scan confirms wildlife (deer).',
    confidence: 0.99
  }
];

export const AlertsScreen = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-headline font-black tracking-widest text-white uppercase">Alert_Log</h1>
          <div className="flex gap-2">
            <span className="px-2 py-0.5 bg-accent-error/20 text-accent-error text-[10px] font-mono font-bold border border-accent-error/30">1 CRITICAL</span>
            <span className="px-2 py-0.5 bg-secondary-glow/20 text-secondary-glow text-[10px] font-mono font-bold border border-secondary-glow/30">1 WARNING</span>
          </div>
        </div>
        <div className="flex gap-3">
          <TacticalButton variant="ghost" className="text-[10px] py-2">
            <Filter className="w-3 h-3 mr-2" />
            Filter
          </TacticalButton>
          <TacticalButton variant="ghost" className="text-[10px] py-2">
            <Download className="w-3 h-3 mr-2" />
            Export
          </TacticalButton>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {MOCK_ALERTS.map((alert, i) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`
              bg-surface-low border-l-4 p-6 flex gap-6 relative group
              ${alert.severity === 'critical' ? 'border-accent-error' : 
                alert.severity === 'warning' ? 'border-secondary-glow' : 'border-primary-glow'}
            `}
          >
            <div className={`
              w-12 h-12 flex items-center justify-center shrink-0
              ${alert.severity === 'critical' ? 'bg-accent-error/10 text-accent-error' : 
                alert.severity === 'warning' ? 'bg-secondary-glow/10 text-secondary-glow' : 'bg-primary-glow/10 text-primary-glow'}
            `}>
              {alert.severity === 'critical' ? <Siren className="w-6 h-6" /> : <ShieldAlert className="w-6 h-6" />}
            </div>

            <div className="flex-1 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-[10px] font-mono font-bold text-text-dim/60">{alert.id}</span>
                    <h3 className="text-lg font-headline font-black text-white uppercase tracking-tight">{alert.type}</h3>
                  </div>
                  <div className="flex gap-4 text-[10px] font-mono text-text-dim/40 uppercase tracking-widest">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(alert.timestamp).toLocaleTimeString()}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {alert.location}</span>
                    <span className="flex items-center gap-1"><Video className="w-3 h-3" /> {alert.cameraId}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[9px] font-mono text-text-dim/40 uppercase mb-1">AI_Confidence</div>
                  <div className={`text-sm font-mono font-bold ${alert.confidence > 0.9 ? 'text-primary-glow' : 'text-secondary-glow'}`}>
                    {(alert.confidence * 100).toFixed(1)}%
                  </div>
                </div>
              </div>

              <p className="text-sm text-text-dim leading-relaxed max-w-3xl">
                {alert.description}
              </p>

              <div className="flex gap-3 pt-2">
                <TacticalButton variant="primary" className="text-[9px] py-1.5 px-4">
                  <Eye className="w-3 h-3 mr-2" />
                  View Footage
                </TacticalButton>
                <TacticalButton variant="ghost" className="text-[9px] py-1.5 px-4">
                  <CheckCircle2 className="w-3 h-3 mr-2" />
                  Resolve
                </TacticalButton>
              </div>
            </div>

            {/* Decorative Corner */}
            <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden pointer-events-none opacity-10">
              <div className="absolute top-[-25px] right-[-25px] w-[50px] h-[50px] bg-white rotate-45"></div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        <TacticalCard title="INCIDENT_TRENDS">
          <div className="h-24 flex items-end gap-1">
            {[40, 60, 30, 80, 50, 90, 40, 70, 30, 60, 80, 40].map((h, i) => (
              <div key={i} className="flex-1 bg-surface-high relative group">
                <div 
                  className="absolute bottom-0 left-0 right-0 bg-primary-glow/40 group-hover:bg-primary-glow transition-all" 
                  style={{ height: `${h}%` }}
                ></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-[8px] font-mono text-text-dim/40 uppercase">
            <span>T-12H</span>
            <span>T-0H</span>
          </div>
        </TacticalCard>

        <TacticalCard title="RESPONSE_METRICS">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-[10px] font-mono mb-1">
                <span className="text-text-dim">Avg Response Time</span>
                <span className="text-white">42s</span>
              </div>
              <div className="w-full h-1 bg-surface-highest">
                <div className="h-full bg-secondary-glow w-[40%]"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] font-mono mb-1">
                <span className="text-text-dim">Resolution Rate</span>
                <span className="text-white">98.4%</span>
              </div>
              <div className="w-full h-1 bg-surface-highest">
                <div className="h-full bg-primary-glow w-[98%]"></div>
              </div>
            </div>
          </div>
        </TacticalCard>

        <TacticalCard title="SYSTEM_HEALTH">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16">
              <svg className="w-full h-full" viewBox="0 0 36 36">
                <path
                  className="text-surface-highest stroke-current"
                  strokeWidth="3"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-primary-glow stroke-current"
                  strokeWidth="3"
                  strokeDasharray="85, 100"
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-[10px] font-mono text-white">
                85%
              </div>
            </div>
            <div className="flex-1">
              <div className="text-[10px] font-headline font-bold text-white uppercase">Nodes_Online</div>
              <div className="text-[9px] font-mono text-text-dim/60">1,192 / 1,402 ACTIVE</div>
            </div>
          </div>
        </TacticalCard>
      </div>
    </div>
  );
};
