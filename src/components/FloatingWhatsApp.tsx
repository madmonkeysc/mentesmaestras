import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BookOpen, Compass, Layers, MessageCircle, X } from "lucide-react";
import { MM_DATA } from "@/data/editorialData";
import { waLink } from "@/lib/utils";

const QUICK_INTENTS = [
  {
    title: "Publicar mi libro individual",
    subtitle: "Sello Editorial Integral · 5 fases",
    icon: BookOpen,
    message:
      "Hola Mentes Maestras Editorial, quiero información para publicar mi libro individual bajo el Sello Editorial Integral.",
  },
  {
    title: "Ser coautor / 100 Mujeres",
    subtitle: "Colecciones colaborativas e ISBN",
    icon: Layers,
    message:
      "Hola Mentes Maestras Editorial, me interesa conocer disponibilidad e inversión para participar como coautor(a) en un libro colaborativo.",
  },
  {
    title: "Pedir libros o lotes impresos",
    subtitle: "Catálogo directo y eventos",
    icon: Compass,
    message:
      "Hola Mentes Maestras Editorial, quiero cotizar o adquirir ejemplares de su catálogo.",
  },
] as const;

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id="whatsapp-concierge-panel"
            role="dialog"
            aria-label="Asesoría editorial por WhatsApp"
            initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-[min(calc(100vw-2rem),340px)] overflow-hidden rounded-3xl border border-black/15 bg-white text-[#0A0A0E] shadow-[0_24px_64px_rgba(7,7,9,0.28)]"
          >
            {/* Cabecera oscura */}
            <div className="flex items-start justify-between gap-3 bg-[#070709] px-5 py-4 text-white">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] font-bold uppercase tracking-[0.14em] text-[#FCF200]">
                  <span className="h-2 w-2 rounded-full bg-[#25D366]" aria-hidden="true" />
                  Mentes Maestras · Asesoría directa
                </span>
                <p className="mt-1 font-display text-base font-bold text-white">
                  ¿Cómo podemos ayudarte hoy?
                </p>
                <p className="mt-0.5 text-[11px] text-white/65">
                  Atención editorial · {MM_DATA.contact.whatsappDisplay}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar menú de WhatsApp"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-[#FCF200]/70 hover:text-[#FCF200]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Accesos rápidos prellenados */}
            <div className="space-y-2 p-4">
              {QUICK_INTENTS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.title}
                    href={waLink(item.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-3 rounded-2xl border border-black/10 bg-[#F7F7F9] p-3 text-left transition-all hover:border-[#0A0A0E]/35 hover:bg-white hover:shadow-sm"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0A0A0E] text-[#FCF200] transition-transform group-hover:scale-105">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <strong className="block font-display text-xs font-bold text-[#0A0A0E] sm:text-sm">
                        {item.title}
                      </strong>
                      <span className="block truncate text-[11px] text-[#6C6C78]">
                        {item.subtitle}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#6C6C78] transition-colors group-hover:text-[#0A0A0E]"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>

            {/* Pie del panel */}
            <div className="flex flex-col gap-2 border-t border-black/10 bg-[#F7F7F9] px-4 py-3.5">
              <a
                href={MM_DATA.contact.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0A0A0E] px-4 py-2.5 text-xs font-bold text-[#FCF200] transition-colors hover:bg-neutral-800"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Abrir chat libre en WhatsApp ↗
              </a>
              <Link
                to="/diagnostico"
                onClick={() => setOpen(false)}
                className="text-center text-[11px] font-semibold text-[#43434D] underline-offset-4 transition-colors hover:text-[#0A0A0E] hover:underline"
              >
                ¿No sabes cuál elegir? Diagnóstico 60s →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pill flotante principal de lujo */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="whatsapp-concierge-panel"
        aria-label={open ? "Cerrar menú de WhatsApp editorial" : "Asesoría editorial por WhatsApp"}
        className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#070709]/95 py-2 pl-2.5 pr-4 text-left text-white shadow-[0_14px_34px_rgba(7,7,9,0.38)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FCF200]/75 hover:shadow-[0_18px_40px_rgba(7,7,9,0.48)]"
      >
        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-[#070709] shadow-inner">
          {open ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-4.5 w-4.5 h-[18px] w-[18px] fill-current"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.07c-.24.67-1.4 1.28-1.93 1.36-.49.07-1.1.1-1.78-.11-.41-.13-.94-.31-1.62-.6-2.85-1.23-4.71-4.1-4.85-4.29-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.09.99-2.37.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.64.49.24.57.82 1.98.89 2.13.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.16.29.73 1.2 1.56 1.95 1.07.96 1.98 1.26 2.27 1.4.29.14.45.12.62-.07.16-.19.71-.83.9-1.12.19-.29.38-.24.64-.14.26.1 1.66.78 1.95.92.29.14.48.22.55.34.07.12.07.7-.17 1.37Z" />
            </svg>
          )}
          <span
            className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#070709] bg-[#FCF200]"
            aria-hidden="true"
          />
        </span>

        <span className="flex flex-col leading-tight">
          <span className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.14em] text-[#FCF200]">
            Atención editorial
          </span>
          <span className="text-xs font-bold text-white sm:hidden">WhatsApp</span>
          <span className="hidden text-xs font-bold text-white sm:inline">
            Hablar por WhatsApp
          </span>
        </span>
      </button>
    </div>
  );
}
