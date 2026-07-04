/**
 * Shared classifier: splits alerts into "visual" (camera detections) and
 * "behaviour" (network / IDS attacks). Used by Alerts, Logs, and Dashboard so
 * the two feeds are separated consistently everywhere.
 */
import { Alert } from './types';

// Network / IDS attack types come from the Ubuntu IDS. Everything else is a
// camera (visual) detection.
export const NETWORK_TYPES = new Set([
  'ids_attack', 'dos', 'ddos', 'botnet', 'portscan', 'port_scan',
  'syn_flood', 'benign', 'attack', 'network', 'intrusion', 'bruteforce', 'mitm',
]);

export type AlertKind = 'visual' | 'behaviour';

export const isNetworkAlert = (a: Alert): boolean =>
  NETWORK_TYPES.has((a.type || '').toLowerCase());

export const alertKind = (a: Alert): AlertKind =>
  isNetworkAlert(a) ? 'behaviour' : 'visual';

// Human-readable display names for raw alert types (both network + camera).
const LABELS: Record<string, string> = {
  // network / IDS
  dos: 'DoS Attack',
  ddos: 'DDoS Attack',
  botnet: 'Botnet Attack',
  ids_attack: 'IDS Attack',
  portscan: 'Port Scan',
  port_scan: 'Port Scan',
  syn_flood: 'SYN Flood',
  bruteforce: 'Brute Force',
  mitm: 'MITM Attack',
  intrusion: 'Intrusion',
  benign: 'Benign Traffic',
  attack: 'Network Attack',
  network: 'Network Attack',
  // camera / visual
  weapon: 'Weapon',
  fighting: 'Fighting',
  shoplifting: 'Shoplifting',
};

/** Friendly display label for an alert type, e.g. "ddos" -> "DDoS Attack". */
export const attackLabel = (type: string): string => {
  const key = (type || '').toLowerCase();
  if (LABELS[key]) return LABELS[key];
  // Fallback: turn "some_type" into "Some Type".
  return key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) || 'Unknown';
};
