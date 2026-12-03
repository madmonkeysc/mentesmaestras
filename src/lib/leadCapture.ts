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

/**
 * Registra leads en almacenamiento local y los envía de forma no bloqueante
 * al endpoint CRM configurado en VITE_CRM_WEBHOOK_URL (ej. crm.mentesmaestraseditorial.com).
 */
export function submitEditorialLead(payload: EditorialLeadPayload): void {
  if (typeof window === "undefined") return;

  const record = {
    ...payload,
    timestamp: new Date().toISOString(),
    pagePath: window.location.pathname,
    legalEntity: "Specter Technologies and Consulting S.A.S.",
    legalConsentVersion: LEGAL_CONSENT_VERSION,
    acceptedLegal: true,
  };

  try {
    const raw = window.localStorage.getItem(LEADS_QUEUE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const existing = Array.isArray(parsed) ? parsed : [];
    const next = [...existing.slice(-(MAX_QUEUED_LEADS - 1)), record];
    window.localStorage.setItem(LEADS_QUEUE_KEY, JSON.stringify(next));
  } catch {
    // ignorar en navegación privada o almacenamiento restringido
  }

  const webhookUrl = import.meta.env.VITE_CRM_WEBHOOK_URL as string | undefined;
  if (webhookUrl && webhookUrl.trim().length > 0) {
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
