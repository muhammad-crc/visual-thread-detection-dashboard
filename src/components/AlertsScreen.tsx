import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ToastContainer, useToast } from './Toast';
import {
  ShieldAlert,
  Clock,
  MapPin,
  Eye,
  Trash2,
  Filter,
  Download,
  Siren,
  Video,
  Wifi,
  WifiOff,
  ImageOff,
  Network,
  Camera,
  CheckSquare,
  Square,
  CheckCheck,
  X,
} from 'lucide-react';
import { TacticalCard, TacticalButton } from './TacticalComponents';
import { ImageLightbox } from './ImageLightbox';
import { ConfirmModal } from './ConfirmModal';
import { useAlerts } from '../useAlerts';
import { Alert } from '../types';
import { isNetworkAlert, attackLabel } from '../alertKind';

type AlertTab = 'visual' | 'behaviour';

export const AlertsScreen = () => {
  const { alerts, connected, loading, error, remove, removeMany } = useAlerts();
  const { toasts, add: addToast, remove: removeToast } = useToast();
  const [lightbox, setLightbox] = useState<{ url: string; title: string; subtitle: string } | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Alert | null>(null);
  const [pendingBulkDelete, setPendingBulkDelete] = useState(false);
  const [tab, setTab] = useState<AlertTab>('visual');
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const visualAlerts = alerts.filter((a) => !isNetworkAlert(a));
  const behaviourAlerts = alerts.filter(isNetworkAlert);
  const filtered = tab === 'visual' ? visualAlerts : behaviourAlerts;

  const criticalCount = filtered.filter((a) => a.severity === 'critical').length;
  const warningCount = filtered.filter((a) => a.severity === 'warning').length;

  // Selection helpers
  const selectedInTab = filtered.filter((a) => selected.has(a.id));
  const allSelected = filtered.length > 0 && selectedInTab.length === filtered.length;
  const someSelected = selectedInTab.length > 0;

  const toggleOne = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (allSelected) {
      // deselect all in current tab
      setSelected((prev) => {
        const next = new Set(prev);
        filtered.forEach((a) => next.delete(a.id));
        return next;
      });
    } else {
      setSelected((prev) => {
        const next = new Set(prev);
        filtered.forEach((a) => next.add(a.id));
        return next;
      });
    }
  };

  const clearSelection = () => setSelected(new Set());

  const handleBulkDelete = async () => {
    const ids = filtered.filter((a) => selected.has(a.id)).map((a) => a.id);
    const count = ids.length;
    clearSelection();
    setPendingBulkDelete(false);
    await removeMany(ids);
    addToast(`${count} alert${count !== 1 ? 's' : ''} deleted successfully`, 'success');
  };

  // Clear selection when switching tabs
  const switchTab = (t: AlertTab) => {
    setTab(t);
    clearSelection();
  };

  return (
    <div className="space-y-6 pb-24">
      <ImageLightbox
        url={lightbox?.url ?? null}
        title={lightbox?.title}
        subtitle={lightbox?.subtitle}
        onClose={() => setLightbox(null)}
      />

      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* Single delete confirm */}
      <ConfirmModal
        open={!!pendingDelete}
        danger
        title="Delete Alert"
        confirmLabel="Delete"
        cancelLabel="Cancel"
        message={
          pendingDelete?.imageUrl
            ? `Delete this ${attackLabel(pendingDelete.type)} alert and its snapshot from Cloudinary? This cannot be undone.`
            : `Delete this ${pendingDelete ? attackLabel(pendingDelete.type) : ''} alert? This cannot be undone.`
        }
        onConfirm={() => {
          if (pendingDelete) {
            remove(pendingDelete.id);
            addToast(`Alert deleted successfully`, 'success');
          }
          setPendingDelete(null);
        }}
        onCancel={() => setPendingDelete(null)}
      />

      {/* Bulk delete confirm */}
      <ConfirmModal
        open={pendingBulkDelete}
        danger
        title="Delete Selected Alerts"
        confirmLabel={`Delete ${selectedInTab.length}`}
        cancelLabel="Cancel"
        message={`Delete ${selectedInTab.length} selected alert${selectedInTab.length !== 1 ? 's' : ''}? Any associated snapshots will also be removed from Cloudinary. This cannot be undone.`}
        onConfirm={handleBulkDelete}
        onCancel={() => setPendingBulkDelete(false)}
      />

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-headline font-black tracking-widest text-white uppercase">Alert_Log</h1>
          <div className="flex gap-2">
            <span className="px-2 py-0.5 bg-accent-error/20 text-accent-error text-[10px] font-mono font-bold border border-accent-error/30">{criticalCount} CRITICAL</span>
            <span className="px-2 py-0.5 bg-secondary-glow/20 text-secondary-glow text-[10px] font-mono font-bold border border-secondary-glow/30">{warningCount} WARNING</span>
            <span className={`px-2 py-0.5 text-[10px] font-mono font-bold border flex items-center gap-1 ${connected ? 'bg-primary-glow/20 text-primary-glow border-primary-glow/30' : 'bg-white/10 text-text-dim border-white/20'}`}>
              {connected ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              {connected ? 'LIVE' : 'OFFLINE'}
            </span>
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

      {/* Sub-tabs */}
      <div className="flex gap-2 border-b border-white/10">
        {([
          { id: 'visual' as AlertTab, label: 'Visual', sub: 'Camera detections', icon: Camera, count: visualAlerts.length },
          { id: 'behaviour' as AlertTab, label: 'Behaviour', sub: 'Network / IDS attacks', icon: Network, count: behaviourAlerts.length },
        ]).map((t) => (
          <button
            key={t.id}
            onClick={() => switchTab(t.id)}
            className={`
              flex items-center gap-2 px-4 py-3 -mb-px border-b-2 transition-all
              ${tab === t.id
                ? 'border-primary-glow text-white'
                : 'border-transparent text-text-dim hover:text-white'}
            `}
          >
            <t.icon className="w-4 h-4" />
            <span className="font-headline text-sm font-bold uppercase">{t.label}</span>
            <span className={`text-[10px] font-mono px-1.5 py-0.5 border ${tab === t.id ? 'border-primary-glow/40 text-primary-glow' : 'border-white/10 text-text-dim/60'}`}>
              {t.count}
            </span>
            <span className="hidden md:inline font-mono text-[9px] text-text-dim/40 uppercase ml-1">{t.sub}</span>
          </button>
        ))}
      </div>

      {/* ── Bulk-action toolbar — fixed at bottom so it's always visible ── */}
      <AnimatePresence>
        {someSelected && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-0 left-0 right-0 z-50 flex items-center gap-3 px-6 py-3 bg-surface-low/95 backdrop-blur border-t border-primary-glow/30 shadow-lg"
          >
            {/* Select all / deselect all toggle */}
            <button
              onClick={toggleAll}
              className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase text-primary-glow hover:text-white transition-colors"
            >
              {allSelected
                ? <CheckCheck className="w-4 h-4" />
                : <CheckSquare className="w-4 h-4" />}
              {allSelected ? 'Deselect All' : 'Select All'}
            </button>

            <span className="text-text-dim/30 text-xs">|</span>

            <span className="text-[10px] font-mono text-text-dim/60 uppercase">
              {selectedInTab.length} selected
            </span>

            <div className="flex-1" />

            <TacticalButton
              variant="ghost"
              className="text-[9px] py-1.5 px-4 text-accent-error hover:bg-accent-error/10"
              onClick={() => setPendingBulkDelete(true)}
            >
              <Trash2 className="w-3 h-3 mr-2" />
              Delete Selected ({selectedInTab.length})
            </TacticalButton>

            <button
              onClick={clearSelection}
              className="text-text-dim/50 hover:text-white transition-colors"
              title="Clear selection"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Select-all row when nothing selected yet but items exist */}
      {!someSelected && filtered.length > 0 && (
        <div className="flex items-center gap-2">
          <button
            onClick={toggleAll}
            className="flex items-center gap-2 text-[9px] font-mono text-text-dim/40 hover:text-primary-glow uppercase transition-colors"
          >
            <Square className="w-3.5 h-3.5" />
            Select All
          </button>
        </div>
      )}

      {loading && (
        <div className="text-center py-12 font-mono text-[10px] text-primary-glow uppercase tracking-widest animate-pulse">
          Loading_Alerts...
        </div>
      )}

      {error && !loading && (
        <div className="bg-accent-error/10 border border-accent-error/30 p-4 font-mono text-[11px] text-accent-error">
          Could not reach backend ({error}). Is the FastAPI server running on the configured VITE_API_URL?
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="text-center py-12 font-mono text-[10px] text-text-dim/60 uppercase tracking-widest">
          {tab === 'visual'
            ? 'No camera alerts yet. Waiting for detections...'
            : 'No network attacks yet. Waiting for IDS...'}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {filtered.map((alert, i) => {
          const isChecked = selected.has(alert.id);
          const subtitle = `${attackLabel(alert.type)} · ${alert.cameraId} · ${alert.location} · ${(alert.confidence * 100).toFixed(1)}%`;
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: Math.min(i * 0.05, 0.4) }}
              className={`
                bg-surface-low border-l-4 p-6 flex gap-4 relative group transition-colors
                ${alert.severity === 'critical' ? 'border-accent-error' :
                  alert.severity === 'warning' ? 'border-secondary-glow' : 'border-primary-glow'}
                ${isChecked ? 'ring-1 ring-primary-glow/40 bg-primary-glow/5' : ''}
              `}
            >
              {/* Always-visible checkbox column */}
              <button
                onClick={() => toggleOne(alert.id)}
                className={`shrink-0 self-center w-5 h-5 flex items-center justify-center transition-colors ${isChecked ? 'text-primary-glow' : 'text-text-dim/30 hover:text-primary-glow'}`}
                title={isChecked ? 'Deselect' : 'Select'}
              >
                {isChecked ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
              </button>

              {/* Thumbnail (or icon if no snapshot) */}
              {alert.imageUrl ? (
                <button
                  onClick={() => setLightbox({ url: alert.imageUrl!, title: attackLabel(alert.type), subtitle })}
                  className="relative w-28 h-28 shrink-0 overflow-hidden border border-white/10 group/thumb"
                  title="Click to enlarge"
                >
                  <img src={alert.imageUrl} alt={alert.type} className="w-full h-full object-cover opacity-80 group-hover/thumb:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center">
                    <Eye className="w-5 h-5 text-primary-glow" />
                  </div>
                </button>
              ) : (
                <div className={`
                  w-28 h-28 flex flex-col items-center justify-center shrink-0 gap-1 border border-white/5
                  ${alert.severity === 'critical' ? 'bg-accent-error/10 text-accent-error' :
                    alert.severity === 'warning' ? 'bg-secondary-glow/10 text-secondary-glow' : 'bg-primary-glow/10 text-primary-glow'}
                `}>
                  {alert.severity === 'critical' ? <Siren className="w-7 h-7" /> : <ShieldAlert className="w-7 h-7" />}
                  <span className="text-[8px] font-mono uppercase text-text-dim/50 flex items-center gap-1"><ImageOff className="w-2.5 h-2.5" /> No snap</span>
                </div>
              )}

              <div className="flex-1 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-[10px] font-mono font-bold text-text-dim/60">{alert.id.slice(-6).toUpperCase()}</span>
                      <h3 className="text-lg font-headline font-black text-white uppercase tracking-tight">{attackLabel(alert.type)}</h3>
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

                {tab === 'visual' && (
                  <p className="text-sm text-text-dim leading-relaxed max-w-3xl">
                    {alert.description}
                  </p>
                )}

                <div className="flex gap-3 pt-2">
                  {alert.imageUrl ? (
                    <TacticalButton variant="primary" className="text-[9px] py-1.5 px-4" onClick={() => setLightbox({ url: alert.imageUrl!, title: attackLabel(alert.type), subtitle })}>
                      <Eye className="w-3 h-3 mr-2" />
                      View Footage
                    </TacticalButton>
                  ) : (
                    <TacticalButton variant="ghost" className="text-[9px] py-1.5 px-4 opacity-50 cursor-not-allowed" disabled>
                      <ImageOff className="w-3 h-3 mr-2" />
                      No Snapshot
                    </TacticalButton>
                  )}
                  <TacticalButton
                    variant="ghost"
                    className="text-[9px] py-1.5 px-4 text-accent-error hover:bg-accent-error/10"
                    onClick={() => setPendingDelete(alert)}
                    title={alert.imageUrl ? 'Deletes the record and its Cloudinary image' : 'Deletes the record'}
                  >
                    <Trash2 className="w-3 h-3 mr-2" />
                    Delete
                  </TacticalButton>
                </div>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden pointer-events-none opacity-10">
                <div className="absolute top-[-25px] right-[-25px] w-[50px] h-[50px] bg-white rotate-45"></div>
              </div>
            </motion.div>
          );
        })}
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
                <span className="text-text-dim">Total Alerts</span>
                <span className="text-white">{alerts.length}</span>
              </div>
              <div className="w-full h-1 bg-surface-highest">
                <div className="h-full bg-secondary-glow" style={{ width: `${Math.min(alerts.length * 5, 100)}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] font-mono mb-1">
                <span className="text-text-dim">Critical Share</span>
                <span className="text-white">{alerts.length ? ((criticalCount / alerts.length) * 100).toFixed(0) : 0}%</span>
              </div>
              <div className="w-full h-1 bg-surface-highest">
                <div className="h-full bg-accent-error" style={{ width: `${alerts.length ? (criticalCount / alerts.length) * 100 : 0}%` }}></div>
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
                  className={connected ? 'text-primary-glow stroke-current' : 'text-accent-error stroke-current'}
                  strokeWidth="3"
                  strokeDasharray={connected ? '100, 100' : '20, 100'}
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-[10px] font-mono text-white">
                {connected ? 'UP' : 'DN'}
              </div>
            </div>
            <div className="flex-1">
              <div className="text-[10px] font-headline font-bold text-white uppercase">Backend_Link</div>
              <div className="text-[9px] font-mono text-text-dim/60">{connected ? 'LIVE STREAM ACTIVE' : 'DISCONNECTED'}</div>
            </div>
          </div>
        </TacticalCard>
      </div>
    </div>
  );
};
