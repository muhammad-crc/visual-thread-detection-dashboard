import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Video, 
  Search, 
  Filter, 
  Maximize2, 
  Settings, 
  Activity, 
  Shield, 
  AlertTriangle,
  Target,
  Radar,
  Eye,
  Lock
} from 'lucide-react';
import { TacticalCard, TacticalInput, TacticalButton } from './TacticalComponents';
import { Camera } from '../types';

const MOCK_CAMERAS: Camera[] = [
  { id: 'CAM_01', name: 'Server Room Alpha', status: 'online', thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsSA8xH8lcxPqdRK_ET-tjwToufP17o6QcxPfrPwCOgMpUGX_U0QxW4LXRCoekEBm6aQA5kX2cFGRatHewRX3uvfVydFPP5qPuVX65yeEe3gxsLvvuHJBNLJUCaiFRW26l8Sjl3H2G1IqP6XKN6XzjmokTzJF6mh2Qu8QUimtRnu5Yh38-5TP5Rg4WhSNofsP9D5UQ5W51LGUZ2bWt5S1kNpbLtfWbtuM2sXgpGYNuKfUyiQsMTMDuD361jrn3O-_OATNqFt2LZzPH', coords: [40.7128, -74.0060] },
  { id: 'CAM_02', name: 'Exterior North Perimeter', status: 'online', thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuKH6whNKFMmXka6KbkRWmJHWoZNpFnGyzcLsfKjSCMm9rISdM1Yt_nBGY3SQmxn8NVrGxpoQkZ8ZW0PntJgqj4uRLk87Mo8V0Vwgcggu3q8S2yf5KLOUIIo7V69Ud79gCmka0sqi1Qb4P2Gq2dUV5H9mkNIjnmhEX7pan1LqOSWITiQ9viAWmvrJC0xWTqoqH7taWQHl9wNumAE-CkbVPamllMQ1kkH0HXIQEAr-CsJJQlDmFSQwhtv2IXlF3uwdmHrihYUxnzsmV', coords: [40.7130, -74.0065] },
  { id: 'CAM_03', name: 'Logistics Bay 2', status: 'alert', thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvqV3pv2nX7viFeGv5Dy1jq7p74egqQ975UUxEbFJU-_tluxlMg5MCNE5JW4lJ9Y_-y6DK8dXxMtjKuKKUcfHSWBKfIZ3FwUQTMWJFJXO-8oNF-YptEkeHqqmbJylT4s7ChPkdFWY4kEFfbcEpL1mra_9DPQu2SJPgloucelXwxc8kluqxjjY8YXq3SRw6_FK0Pj18-v3qs2rVGStYIqdeakMHibpcQ_OG8v8Ab5MGMj5oIdi3Ei-wriH7zwW-Syht0FFG3fndNK71', coords: [40.7125, -74.0055] },
  { id: 'CAM_04', name: 'Executive Suite Hallway', status: 'online', thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXVTfrYcvjiJeJlPPUnak1gokwY-vqBgGyl4ald6sEUBM2QvbeZWjdwTAyWZZQ6kowBomF8TiFwzSSftjdnI0W5r6vgbYNhhwUqTRIED84P2yFM1TPHjnoKvPwIU6MPmdm8sglHZk2i6_vTuJBi4jU1_uAFMCTVsdG9jBuhrldc-mF5y-9I4LF6EURHLefobkeLP9AqVwm7gKhB4AMsEwZUaP8pWDLB8p-ZeuyGgVgzrSUd-wJhWRKzUZvaDre_Ra5drQZYIMwfsbJ', coords: [40.7135, -74.0070] },
  { id: 'CAM_05', name: 'Main Lobby Entrance', status: 'offline', thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXVTfrYcvjiJeJlPPUnak1gokwY-vqBgGyl4ald6sEUBM2QvbeZWjdwTAyWZZQ6kowBomF8TiFwzSSftjdnI0W5r6vgbYNhhwUqTRIED84P2yFM1TPHjnoKvPwIU6MPmdm8sglHZk2i6_vTuJBi4jU1_uAFMCTVsdG9jBuhrldc-mF5y-9I4LF6EURHLefobkeLP9AqVwm7gKhB4AMsEwZUaP8pWDLB8p-ZeuyGgVgzrSUd-wJhWRKzUZvaDre_Ra5drQZYIMwfsbJ', coords: [40.7120, -74.0050] },
];

export const CamerasScreen = () => {
  const [selectedCamera, setSelectedCamera] = useState<Camera>(MOCK_CAMERAS[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCameras = MOCK_CAMERAS.filter(cam => 
    cam.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    cam.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="grid grid-cols-12 gap-6 h-full">
      {/* Left: Camera List */}
      <div className="col-span-12 lg:col-span-3 flex flex-col gap-4">
        <div className="space-y-4">
          <TacticalInput 
            placeholder="Search nodes..." 
            icon={Search} 
            value={searchQuery}
            onChange={(e: any) => setSearchQuery(e.target.value)}
          />
          <div className="flex gap-2">
            <TacticalButton variant="ghost" className="flex-1 text-[10px] py-2">
              <Filter className="w-3 h-3 mr-2" />
              Filter
            </TacticalButton>
            <TacticalButton variant="ghost" className="flex-1 text-[10px] py-2">
              <Activity className="w-3 h-3 mr-2" />
              Status
            </TacticalButton>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar pr-2">
          {filteredCameras.map((cam) => (
            <button
              key={cam.id}
              onClick={() => setSelectedCamera(cam)}
              className={`
                w-full text-left p-3 border transition-all duration-300 relative group
                ${selectedCamera.id === cam.id 
                  ? 'bg-surface-high border-primary-glow/50' 
                  : 'bg-surface-low border-white/5 hover:border-white/20'}
              `}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`text-[10px] font-mono font-bold ${selectedCamera.id === cam.id ? 'text-primary-glow' : 'text-text-dim'}`}>
                  {cam.id}
                </span>
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    cam.status === 'online' ? 'bg-primary-glow' : 
                    cam.status === 'alert' ? 'bg-accent-error animate-pulse' : 'bg-text-dim/30'
                  }`}></span>
                  <span className="text-[8px] font-mono text-text-dim/60 uppercase">{cam.status}</span>
                </div>
              </div>
              <div className="text-xs font-headline font-bold text-white mb-1">{cam.name}</div>
              <div className="text-[9px] font-mono text-text-dim/40 tracking-widest">LAT: {cam.coords[0]} // LNG: {cam.coords[1]}</div>
              
              {selectedCamera.id === cam.id && (
                <motion.div 
                  layoutId="active-indicator"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-primary-glow shadow-[0_0_10px_#00ffaa]"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Center: Main Viewport */}
      <div className="col-span-12 lg:col-span-6 flex flex-col gap-4">
        <div className="relative flex-1 bg-surface-lowest border border-white/5 overflow-hidden group">
          <AnimatePresence mode="wait">
            <motion.img 
              key={selectedCamera.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              src={selectedCamera.thumbnail}
              alt={selectedCamera.name}
              className="w-full h-full object-cover opacity-80"
            />
          </AnimatePresence>
          
          {/* Overlays */}
          <div className="absolute inset-0 scanline opacity-20 pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/40 pointer-events-none"></div>
          
          {/* Viewport UI */}
          <div className="absolute top-6 left-6 flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <div className="bg-primary-glow text-surface-lowest px-3 py-1 font-headline font-black text-xs tracking-widest uppercase">
                LIVE_FEED
              </div>
              <div className="bg-background/80 border border-white/10 px-3 py-1 font-mono text-xs text-white">
                {selectedCamera.id} // {selectedCamera.name}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-accent-error rounded-full animate-pulse"></span>
              <span className="font-mono text-[10px] text-accent-error tracking-widest uppercase">Recording_Active</span>
            </div>
          </div>

          <div className="absolute top-6 right-6 flex gap-2">
            <button className="p-2 bg-background/60 hover:bg-primary-glow hover:text-surface-lowest transition-all border border-white/10">
              <Maximize2 className="w-4 h-4" />
            </button>
            <button className="p-2 bg-background/60 hover:bg-primary-glow hover:text-surface-lowest transition-all border border-white/10">
              <Settings className="w-4 h-4" />
            </button>
          </div>

          {/* AI Detection Overlays (Mock) */}
          <div className="absolute top-1/3 left-1/4 w-32 h-48 border-2 border-primary-glow/40 flex flex-col justify-end p-2">
            <div className="absolute -top-1 -left-1 w-2 h-2 bg-primary-glow"></div>
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary-glow"></div>
            <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-primary-glow"></div>
            <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-primary-glow"></div>
            <div className="bg-primary-glow/20 text-primary-glow text-[8px] font-mono p-1">
              PERSON_01 [98.2%]
            </div>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
            <div className="flex flex-col gap-1">
              <div className="flex gap-4 font-mono text-[10px] text-text-dim/60">
                <span>ISO: 800</span>
                <span>F: 2.8</span>
                <span>SHUTTER: 1/500</span>
              </div>
              <div className="font-mono text-lg text-white tracking-widest">
                14:22:15:09 <span className="text-primary-glow/40 text-sm">UTC</span>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col items-end">
                <span className="text-[8px] font-mono text-text-dim uppercase">Signal_Strength</span>
                <div className="flex gap-0.5 mt-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className={`w-1 h-3 ${i <= 4 ? 'bg-primary-glow' : 'bg-white/10'}`}></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Control Bar */}
        <div className="h-20 bg-surface-low border border-white/5 flex items-center px-6 gap-8">
          <div className="flex items-center gap-4">
            <TacticalButton variant="primary" className="p-2">
              <Target className="w-5 h-5" />
            </TacticalButton>
            <TacticalButton variant="secondary" className="p-2">
              <Radar className="w-5 h-5" />
            </TacticalButton>
            <TacticalButton variant="ghost" className="p-2">
              <Eye className="w-5 h-5" />
            </TacticalButton>
          </div>
          <div className="h-8 w-px bg-white/10"></div>
          <div className="flex-1 flex items-center gap-4">
            <div className="flex-1 h-1 bg-surface-highest relative">
              <div className="absolute left-0 top-0 bottom-0 w-2/3 bg-primary-glow shadow-[0_0_8px_#00ffaa]"></div>
              <div className="absolute left-2/3 top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-primary-glow rounded-full cursor-pointer"></div>
            </div>
            <span className="font-mono text-xs text-text-dim">LIVE</span>
          </div>
        </div>
      </div>

      {/* Right: Telemetry & AI Insights */}
      <div className="col-span-12 lg:col-span-3 flex flex-col gap-6">
        <TacticalCard title="NODE_TELEMETRY" icon={Activity}>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono text-text-dim">Uptime</span>
              <span className="text-[10px] font-mono text-white">12D 04H 22M</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono text-text-dim">Data_Rate</span>
              <span className="text-[10px] font-mono text-primary-glow">42.8 MB/s</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono text-text-dim">Temp_Core</span>
              <span className="text-[10px] font-mono text-secondary-glow">38°C</span>
            </div>
            <div className="pt-4 border-t border-white/5">
              <div className="text-[9px] font-headline font-bold text-text-dim uppercase mb-2">Network_Hops</div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                  <div key={i} className={`flex-1 h-1 ${i < 5 ? 'bg-secondary-glow' : 'bg-white/5'}`}></div>
                ))}
              </div>
            </div>
          </div>
        </TacticalCard>

        <TacticalCard title="AI_DETECTION_LOG" icon={Shield}>
          <div className="space-y-3">
            {[
              { time: '14:21:05', type: 'Person', conf: '98%', icon: Eye },
              { time: '14:18:44', type: 'Vehicle', conf: '84%', icon: Lock },
              { time: '14:15:12', type: 'Motion', conf: '92%', icon: Activity },
            ].map((log, i) => (
              <div key={i} className="flex items-center gap-3 p-2 bg-surface-lowest border border-white/5">
                <div className="p-1.5 bg-surface-high">
                  <log.icon className="w-3 h-3 text-secondary-glow" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-headline font-bold text-white uppercase">{log.type}</span>
                    <span className="text-[9px] font-mono text-primary-glow">{log.conf}</span>
                  </div>
                  <div className="text-[8px] font-mono text-text-dim/40">{log.time}</div>
                </div>
              </div>
            ))}
          </div>
          <TacticalButton variant="ghost" className="w-full mt-4 text-[9px] py-2">
            View Full Analysis
          </TacticalButton>
        </TacticalCard>

        <div className="mt-auto p-4 bg-accent-error/5 border border-accent-error/20 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-accent-error" />
            <span className="text-[10px] font-headline font-black text-accent-error uppercase tracking-widest">Security_Alert</span>
          </div>
          <p className="text-[9px] font-mono text-accent-error/80 leading-tight uppercase">
            Anomaly detected in sector 4. Automated drone response initialized.
          </p>
          <TacticalButton variant="error" className="w-full text-[9px] py-2">
            Acknowledge Alert
          </TacticalButton>
        </div>
      </div>
    </div>
  );
};
