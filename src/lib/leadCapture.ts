/// <reference types="vite/client" />

export type LeadSource =
  | "codigo-cien"
  | "100-mujeres"
  | "perfilamiento-autor"
  | "diagnostico"
  | "contacto-newsletter"
  | "footer-newsletter";

export interface EditorialLeadPayload {
  source: LeadSource;
  fullName?: string;
  email?: string;
  whatsapp?: string;
  cityCountry?: string;
  meta?: Record<string, string | number | boolean | undefined>;
}

export const LEGAL_CONSENT_VERSION = "2026-11";
const LEADS_QUEUE_KEY = "mm_leads_queue_v1";
const MAX_QUEUED_LEADS = 30;
const MAX_FIELD_LEN = 320;
const MAX_META_LEN = 500;

export function sanitizeLeadText(value: string | undefined, maxLen = MAX_FIELD_LEN): string | undefined {
  if (typeof value !== "string") return undefined;
  const cleaned = value
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return undefined;
  return cleaned.length > maxLen ? cleaned.slice(0, maxLen) : cleaned;
}

export function isAllowedCrmWebhookUrl(rawUrl: string | undefined): boolean {
  if (!rawUrl || !rawUrl.trim()) return false;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === "https:") return true;
    return (
      parsed.protocol === "http:" &&
      (parsed.hostname === "127.0.0.1" || parsed.hostname === "localhost")
    );
  } catch {
    return false;
  }
}

export function hasCrmWebhook(): boolean {
  const url = import.meta.env?.VITE_CRM_WEBHOOK_URL as string | undefined;
  return isAllowedCrmWebhookUrl(url);
}

export function buildEditorialLeadRecord(payload: EditorialLeadPayload, pagePath: string) {
  const safeMeta: Record<string, string | number | boolean> = {};
  if (payload.meta) {
    for (const [k, v] of Object.entries(payload.meta)) {
      if (v === undefined) continue;
      const safeKey = sanitizeLeadText(k, 64);
      if (!safeKey) continue;
      safeMeta[safeKey] =
        typeof v === "string" ? sanitizeLeadText(v, MAX_META_LEN) ?? "" : v;
    }
  }

  return {
    source: payload.source,
    ...(payload.fullName ? { fullName: sanitizeLeadText(payload.fullName, 120) } : {}),
    ...(payload.email ? { email: sanitizeLeadText(payload.email, 160)?.toLowerCase() } : {}),
    ...(payload.whatsapp ? { whatsapp: sanitizeLeadText(payload.whatsapp, 40) } : {}),
    ...(payload.cityCountry ? { cityCountry: sanitizeLeadText(payload.cityCountry, 120) } : {}),
    ...(Object.keys(safeMeta).length > 0 ? { meta: safeMeta } : {}),
    timestamp: new Date().toISOString(),
    pagePath: sanitizeLeadText(pagePath, 160) ?? "/",
    legalEntity: "Specter Technologies and Consulting S.A.S.",
    legalConsentVersion: LEGAL_CONSENT_VERSION,
    acceptedLegal: true,
  };
}

/**
 * Registra leads en almacenamiento local y los envía de forma no bloqueante
 * al endpoint CRM HTTPS configurado en VITE_CRM_WEBHOOK_URL (ej. crm.mentesmaestraseditorial.com).
 */
export function submitEditorialLead(payload: EditorialLeadPayload): void {
  if (typeof window === "undefined") return;

  const record = buildEditorialLeadRecord(payload, window.location.pathname);

  try {
    const raw = window.localStorage.getItem(LEADS_QUEUE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const existing = Array.isArray(parsed) ? parsed : [];
    const next = [...existing.slice(-(MAX_QUEUED_LEADS - 1)), record];
    window.localStorage.setItem(LEADS_QUEUE_KEY, JSON.stringify(next));
  } catch {
    // ignorar en navegación privada o almacenamiento restringido
  }

  const webhookUrl = import.meta.env?.VITE_CRM_WEBHOOK_URL as string | undefined;
  if (webhookUrl && isAllowedCrmWebhookUrl(webhookUrl)) {
    try {
      void fetch(webhookUrl.trim(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
        keepalive: true,
      }).catch(() => undefined);
    } catch {
      // el respaldo local garantiza que no se bloquee la UI
    }
  }
}
