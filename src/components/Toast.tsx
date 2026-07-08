import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, XCircle, X } from 'lucide-react';

export type ToastType = 'success' | 'error';

export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

export const ToastContainer = ({ toasts, onRemove }: ToastProps) => (
  <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-2 pointer-events-none">
    <AnimatePresence>
      {toasts.map((t) => (
        <motion.div
          key={t.id}
          initial={{ opacity: 0, x: 60, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 60, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className={`
            pointer-events-auto flex items-center gap-3 px-4 py-3 min-w-[260px] max-w-sm
            border font-mono text-[11px] uppercase tracking-wide shadow-lg
            ${t.type === 'success'
              ? 'bg-surface-low border-primary-glow/40 text-primary-glow'
              : 'bg-surface-low border-accent-error/40 text-accent-error'}
          `}
        >
          {t.type === 'success'
            ? <CheckCircle className="w-4 h-4 shrink-0" />
            : <XCircle className="w-4 h-4 shrink-0" />}
          <span className="flex-1 text-white text-[10px]">{t.message}</span>
          <button onClick={() => onRemove(t.id)} className="text-text-dim/50 hover:text-white transition-colors">
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      ))}
    </AnimatePresence>
  </div>
);

/** Hook to manage toasts */
export function useToast(durationMs = 3000) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const add = (message: string, type: ToastType = 'success') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => remove(id), durationMs);
  };

  const remove = (id: string) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return { toasts, add, remove };
}
