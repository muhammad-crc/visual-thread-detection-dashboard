import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  UserPlus,
  Users,
  KeyRound,
  Trash2,
  Power,
  RefreshCw,
  Copy,
  Check,
  Eye,
  ShieldCheck,
} from "lucide-react";
import { TacticalCard, TacticalButton, TacticalInput } from "./TacticalComponents";
import { ConfirmModal } from "./ConfirmModal";
import { useAlerts } from "../useAlerts";
import { listUsers, createUser, updateUser, deleteUser } from "../auth";
import { User } from "../types";

/** Inline panel: a super-admin viewing one admin's live alert feed. */
const AdminAlertsPanel = ({ ownerId }: { ownerId: string }) => {
  const { alerts, loading } = useAlerts(50, ownerId);
  const critical = alerts.filter((a) => a.severity === "critical").length;
  return (
    <div className="mt-3 border-t border-white/5 pt-3">
      <div className="flex gap-4 mb-2 font-mono text-[10px] uppercase tracking-widest">
        <span className="text-text-dim">Total: <span className="text-white">{alerts.length}</span></span>
        <span className="text-text-dim">Critical: <span className="text-accent-error">{critical}</span></span>
      </div>
      {loading ? (
        <div className="font-mono text-[10px] text-primary-glow/70 uppercase animate-pulse">Loading feed…</div>
      ) : alerts.length === 0 ? (
        <div className="font-mono text-[10px] text-text-dim/50 uppercase">No alerts for this admin yet.</div>
      ) : (
        <div className="space-y-1 max-h-48 overflow-y-auto custom-scrollbar">
          {alerts.slice(0, 12).map((a) => (
            <div key={a.id} className="flex items-center justify-between gap-3 px-2 py-1 bg-surface-lowest border-l-2 border-white/10 text-[11px]">
              <span className="font-mono uppercase text-white/80">{a.type} · {a.cameraId}</span>
              <span className="font-mono text-text-dim/50">{new Date(a.timestamp).toLocaleTimeString()}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const KeyField = ({ value }: { value: string | null | undefined }) => {
  const [copied, setCopied] = useState(false);
  if (!value) return <span className="font-mono text-[10px] text-text-dim/40">— no key —</span>;
  const copy = () => {
    navigator.clipboard?.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };
  return (
    <button onClick={copy} title="Copy ingest key" className="group flex items-center gap-2 font-mono text-[10px] text-secondary-glow hover:text-primary-glow transition-colors">
      <KeyRound className="w-3 h-3 shrink-0" />
      <span className="truncate max-w-[180px]">{value}</span>
      {copied ? <Check className="w-3 h-3 text-primary-glow" /> : <Copy className="w-3 h-3 opacity-50 group-hover:opacity-100" />}
    </button>
  );
};

export const AdminsScreen = () => {
  const [admins, setAdmins] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // create form
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [creating, setCreating] = useState(false);
  const [justCreated, setJustCreated] = useState<User | null>(null);

  const [viewing, setViewing] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<User | null>(null);

  const load = () => {
    setLoading(true);
    listUsers()
      .then(setAdmins)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const onCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (creating) return;
    setError(null);
    setCreating(true);
    try {
      const created = await createUser(email.trim(), name.trim(), password);
      setJustCreated(created);
      setEmail(""); setName(""); setPassword("");
      load();
    } catch (err: any) {
      setError(err?.message || "Could not create admin");
    } finally {
      setCreating(false);
    }
  };

  const toggleActive = async (u: User) => {
    await updateUser(u.id, { active: !u.active });
    load();
  };
  const regenKey = async (u: User) => {
    const updated = await updateUser(u.id, { regenerateKey: true });
    setAdmins((prev) => prev.map((a) => (a.id === u.id ? updated : a)));
  };
  const confirmDelete = async () => {
    if (pendingDelete) {
      await deleteUser(pendingDelete.id);
      setPendingDelete(null);
      load();
    }
  };

  return (
    <div className="space-y-6">
      <ConfirmModal
        open={!!pendingDelete}
        danger
        title="Delete Admin"
        confirmLabel="Delete"
        message={`Delete admin "${pendingDelete?.name || pendingDelete?.email}"? Their account and ingest key stop working immediately. This cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />

      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-headline font-black tracking-widest text-white uppercase">Admin_Management</h1>
        <span className="px-2 py-0.5 bg-secondary-glow/20 text-secondary-glow text-[10px] font-mono font-bold border border-secondary-glow/30 flex items-center gap-1">
          <ShieldCheck className="w-3 h-3" /> SUPER ADMIN
        </span>
      </div>

      {/* Create admin */}
      <TacticalCard title="CREATE_ADMIN" icon={UserPlus}>
        <form onSubmit={onCreate} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
          <TacticalInput label="Name" placeholder="Site A Operator" value={name} onChange={(e: any) => setName(e.target.value)} />
          <TacticalInput label="Email" type="email" placeholder="admin@site.com" value={email} onChange={(e: any) => setEmail(e.target.value)} />
          <TacticalInput label="Password" type="password" placeholder="••••••••" value={password} onChange={(e: any) => setPassword(e.target.value)} />
          <TacticalButton type="submit" disabled={creating} className="flex items-center justify-center gap-2 disabled:opacity-60">
            <UserPlus className="w-4 h-4" /> {creating ? "Creating…" : "Create Admin"}
          </TacticalButton>
        </form>
        {error && <div className="mt-3 font-mono text-[11px] text-accent-error">{error}</div>}

        {justCreated && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 p-4 bg-primary-glow/5 border border-primary-glow/30">
            <div className="font-headline text-[11px] font-bold text-primary-glow uppercase tracking-widest mb-2">
              Admin "{justCreated.name}" created — give them this ingest key
            </div>
            <p className="font-mono text-[10px] text-text-dim mb-2">
              Add it to that admin's camera pipeline command so their alerts are tagged to them:
            </p>
            <div className="bg-surface-lowest border border-white/10 p-2"><KeyField value={justCreated.ingestApiKey} /></div>
            <p className="font-mono text-[9px] text-text-dim/60 mt-2">
              pipeline … <span className="text-secondary-glow">--api-key {justCreated.ingestApiKey}</span>
            </p>
          </motion.div>
        )}
      </TacticalCard>

      {/* Admin list */}
      <TacticalCard title="ADMINS" icon={Users}>
        {loading ? (
          <div className="py-6 text-center font-mono text-[10px] text-primary-glow uppercase tracking-widest animate-pulse">Loading_Admins…</div>
        ) : admins.length === 0 ? (
          <div className="py-6 text-center font-mono text-[10px] text-text-dim/60 uppercase tracking-widest">No admins yet. Create one above.</div>
        ) : (
          <div className="space-y-3">
            {admins.map((u) => (
              <div key={u.id} className="bg-surface-lowest border-l-2 border-white/10 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-headline font-bold text-white">{u.name}</span>
                      <span className={`px-1.5 py-0.5 text-[8px] font-mono font-bold uppercase border ${u.active ? "text-primary-glow border-primary-glow/30 bg-primary-glow/10" : "text-text-dim border-white/10 bg-white/5"}`}>
                        {u.active ? "ACTIVE" : "DISABLED"}
                      </span>
                    </div>
                    <div className="font-mono text-[10px] text-text-dim/60">{u.email}</div>
                    <div className="mt-1"><KeyField value={u.ingestApiKey} /></div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <TacticalButton variant="ghost" className="text-[9px] py-1.5 px-3" onClick={() => setViewing(viewing === u.id ? null : u.id)}>
                      <Eye className="w-3 h-3 mr-1" /> {viewing === u.id ? "Hide" : "View"}
                    </TacticalButton>
                    <TacticalButton variant="ghost" className="text-[9px] py-1.5 px-3" onClick={() => regenKey(u)} title="Regenerate ingest key">
                      <RefreshCw className="w-3 h-3 mr-1" /> Key
                    </TacticalButton>
                    <TacticalButton variant="ghost" className="text-[9px] py-1.5 px-3" onClick={() => toggleActive(u)}>
                      <Power className="w-3 h-3 mr-1" /> {u.active ? "Disable" : "Enable"}
                    </TacticalButton>
                    <TacticalButton variant="ghost" className="text-[9px] py-1.5 px-3 text-accent-error hover:bg-accent-error/10" onClick={() => setPendingDelete(u)}>
                      <Trash2 className="w-3 h-3 mr-1" /> Delete
                    </TacticalButton>
                  </div>
                </div>
                {viewing === u.id && <AdminAlertsPanel ownerId={u.id} />}
              </div>
            ))}
          </div>
        )}
      </TacticalCard>
    </div>
  );
};
