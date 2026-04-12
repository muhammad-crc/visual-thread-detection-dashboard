import { Settings, Shield, Network, Cpu, Bell, Eye, Lock, Save, RefreshCw } from 'lucide-react';
import { TacticalCard, TacticalToggle, TacticalInput, TacticalButton } from './TacticalComponents';

export const ConfigScreen = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-headline font-black tracking-widest text-white uppercase">System_Configuration</h1>
        <div className="flex gap-3">
          <TacticalButton variant="ghost" className="text-[10px] py-2">
            <RefreshCw className="w-3 h-3 mr-2" />
            Reset
          </TacticalButton>
          <TacticalButton variant="primary" className="text-[10px] py-2">
            <Save className="w-3 h-3 mr-2" />
            Save Changes
          </TacticalButton>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TacticalCard title="SECURITY_PROTOCOLS" icon={Shield}>
          <div className="space-y-6">
            <TacticalToggle label="AI Threat Isolation" description="Automatically isolate nodes on critical threat detection." defaultChecked />
            <TacticalToggle label="Biometric Enforcement" description="Require fingerprint verification for all administrative actions." defaultChecked />
            <TacticalToggle label="Encrypted Uplink" description="Force 256-bit AES encryption on all outgoing data streams." defaultChecked />
          </div>
        </TacticalCard>

        <TacticalCard title="NETWORK_TOPOLOGY" icon={Network}>
          <div className="space-y-4">
            <TacticalInput label="Primary Node ID" defaultValue="NODE_ALPHA_01" icon={Cpu} />
            <TacticalInput label="Gateway Proxy" defaultValue="192.168.1.254" icon={Network} />
            <div className="pt-4">
              <div className="text-[10px] font-headline font-bold text-text-dim uppercase mb-2">Active_Subnets</div>
              <div className="flex flex-wrap gap-2">
                {['10.0.1.x', '10.0.2.x', '10.0.5.x', '172.16.0.x'].map(subnet => (
                  <span key={subnet} className="px-2 py-1 bg-surface-high border border-white/10 text-[9px] font-mono text-secondary-glow">
                    {subnet}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </TacticalCard>

        <TacticalCard title="NOTIFICATION_ENGINE" icon={Bell}>
          <div className="space-y-6">
            <TacticalToggle label="Push Alerts" description="Send real-time notifications to mobile operator units." defaultChecked />
            <TacticalToggle label="Email Summaries" description="Generate daily intelligence reports and send to command." />
            <TacticalToggle label="Audio Cues" description="Enable localized terminal alerts for critical events." defaultChecked />
          </div>
        </TacticalCard>

        <TacticalCard title="AI_MODEL_PARAMETERS" icon={Eye}>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-[10px] font-mono mb-2">
                <span className="text-text-dim">Detection Sensitivity</span>
                <span className="text-primary-glow">85%</span>
              </div>
              <input type="range" className="w-full accent-primary-glow bg-surface-highest h-1 appearance-none cursor-pointer" />
            </div>
            <div>
              <div className="flex justify-between text-[10px] font-mono mb-2">
                <span className="text-text-dim">False Positive Filter</span>
                <span className="text-secondary-glow">Aggressive</span>
              </div>
              <input type="range" className="w-full accent-secondary-glow bg-surface-highest h-1 appearance-none cursor-pointer" />
            </div>
            <div className="pt-4">
              <TacticalButton variant="ghost" className="w-full text-[9px] py-2">
                <RefreshCw className="w-3 h-3 mr-2" />
                Recalibrate AI Models
              </TacticalButton>
            </div>
          </div>
        </TacticalCard>
      </div>

      <div className="bg-accent-error/5 border border-accent-error/20 p-6 flex items-start gap-4">
        <Lock className="w-6 h-6 text-accent-error shrink-0" />
        <div>
          <h3 className="text-sm font-headline font-black text-accent-error uppercase mb-1">Danger Zone</h3>
          <p className="text-xs text-text-dim mb-4">
            Modifying these settings can lead to system instability or security vulnerabilities. Ensure you have the necessary authorization before proceeding.
          </p>
          <TacticalButton variant="error" className="text-[10px] py-2 px-6">
            Factory Reset Terminal
          </TacticalButton>
        </div>
      </div>
    </div>
  );
};
