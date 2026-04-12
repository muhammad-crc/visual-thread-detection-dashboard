import { useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export const TacticalButton = ({
  children,
  className,
  variant = 'primary',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' | 'error' }) => {
  const variants = {
    primary: 'bg-primary-glow text-surface-lowest hover:brightness-110 shadow-[0_0_15px_rgba(0,255,170,0.3)]',
    secondary: 'bg-secondary-glow text-surface-lowest hover:brightness-110 shadow-[0_0_15px_rgba(0,241,254,0.3)]',
    ghost: 'bg-surface-high/20 border border-border-tactical/40 text-text-dim hover:bg-surface-high/40',
    error: 'bg-accent-error/20 border border-accent-error/40 text-accent-error hover:bg-accent-error/30'
  };

  return (
    <button 
      className={`
        clipped-corner px-6 py-3 font-headline font-bold text-xs tracking-widest uppercase transition-all active:scale-95
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

interface TacticalCardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  icon?: LucideIcon;
}

export const TacticalCard = ({ children, className, title, subtitle, icon: Icon }: TacticalCardProps) => (
  <div className={`bg-surface-low border-l-2 border-primary-glow/20 p-6 relative overflow-hidden ${className}`}>
    <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/5"></div>
    {(title || Icon) && (
      <div className="flex justify-between items-start mb-6">
        <div>
          {title && <h3 className="font-headline font-bold text-sm tracking-widest uppercase text-white">{title}</h3>}
          {subtitle && <p className="font-mono text-[10px] text-text-dim uppercase mt-1">{subtitle}</p>}
        </div>
        {Icon && <Icon className="w-5 h-5 text-primary-glow/60" />}
      </div>
    )}
    {children}
  </div>
);

interface TacticalInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: LucideIcon;
}

export const TacticalInput = ({ label, icon: Icon, ...props }: TacticalInputProps) => (
  <div className="space-y-2">
    {label && <label className="font-headline text-[10px] font-bold tracking-[0.2em] text-text-dim uppercase block">{label}</label>}
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 w-[2px] bg-border-tactical group-focus-within:bg-secondary-glow transition-colors"></div>
      <input 
        className="w-full bg-surface-high/50 border border-white/5 text-white text-sm font-mono py-4 pl-6 focus:ring-0 focus:bg-surface-highest/80 transition-all placeholder:text-white/20"
        {...props}
      />
      {Icon && <Icon className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-secondary-glow transition-all" />}
    </div>
  </div>
);

interface TacticalToggleProps {
  label: string;
  sublabel?: string;
  description?: string;
  active?: boolean;
  defaultChecked?: boolean;
  onToggle?: () => void;
}

export const TacticalToggle = ({ label, sublabel, description, active, defaultChecked, onToggle }: TacticalToggleProps) => {
  const [internalActive, setInternalActive] = useState(defaultChecked ?? false);
  const isControlled = active !== undefined;
  const isActive = isControlled ? active : internalActive;

  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    }
    if (!isControlled) {
      setInternalActive(prev => !prev);
    }
  };

  return (
    <div className="flex items-center justify-between py-3 border-b border-white/5">
      <div>
        <p className="font-headline text-[11px] uppercase font-bold text-white">{label}</p>
        <p className="text-[9px] text-text-dim font-mono uppercase">{sublabel ?? description}</p>
      </div>
      <button
        onClick={handleToggle}
        className={`w-10 h-5 p-0.5 flex transition-all ${isActive ? 'bg-primary-glow/20 border-primary-glow/40 justify-end' : 'bg-surface-highest border-border-tactical justify-start'} border`}
      >
        <div className={`w-3.5 h-3.5 ${isActive ? 'bg-primary-glow shadow-[0_0_8px_#00ffaa]' : 'bg-border-tactical'}`}></div>
      </button>
    </div>
  );
};
