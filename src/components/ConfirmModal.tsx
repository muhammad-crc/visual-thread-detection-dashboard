import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmModalProps {
  open: boolean;
  title?: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Style the confirm button as a destructive (red) action. */
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** In-app confirmation dialog (tactical themed). Esc or backdrop click cancels. */
export const ConfirmModal = ({
  open,
  title = 'Confirm',
  message = 'Are you sure?',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
      if (e.key === 'Enter') onConfirm();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel, onConfirm]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-md bg-surface-low border ${danger ? 'border-accent-error/40' : 'border-primary-glow/30'}`}
          >
            {/* Header */}
            <div className="flex justify-between items-center p-4 bg-surface-high border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className={`p-1.5 ${danger ? 'bg-accent-error/15 text-accent-error' : 'bg-primary-glow/15 text-primary-glow'}`}>
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <h3 className="font-headline font-black text-sm tracking-widest uppercase text-white">{title}</h3>
              </div>
              <button
                onClick={onCancel}
                className="w-7 h-7 flex items-center justify-center bg-surface-highest/60 border border-white/10 text-text-dim hover:text-accent-error transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              <p className="text-sm text-text-dim leading-relaxed">{message}</p>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 p-4 bg-surface-lowest/50 border-t border-white/5">
              <button
                onClick={onCancel}
                className="px-4 py-2 text-[10px] font-headline font-bold tracking-widest uppercase border border-white/10 text-text-dim hover:text-white hover:border-white/30 transition-colors"
              >
                {cancelLabel}
              </button>
              <button
                onClick={onConfirm}
                className={`px-4 py-2 text-[10px] font-headline font-bold tracking-widest uppercase border transition-colors ${
                  danger
                    ? 'border-accent-error/50 bg-accent-error/15 text-accent-error hover:bg-accent-error hover:text-white'
                    : 'border-primary-glow/50 bg-primary-glow/15 text-primary-glow hover:bg-primary-glow hover:text-surface-lowest'
                }`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
