import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LEGAL_CONSENT_VERSION } from "@/lib/leadCapture";

const CONSENT_STORAGE_KEY = "mm_consent_v1";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // Si el almacenamiento está bloqueado, evitar mostrar bucles visuales
    }
  }, []);

  const persistChoice = (mode: "accepted" | "essential") => {
    try {
      window.localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({
          mode,
          version: LEGAL_CONSENT_VERSION,
          timestamp: new Date().toISOString(),
        }),
      );
    } catch {
      // Ignorar errores de almacenamiento restringido
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Aviso de privacidad y almacenamiento local"
      className="fixed bottom-4 left-4 right-24 z-30 max-w-sm rounded-2xl border border-white/15 bg-[#0A0A0E]/95 p-4 text-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.75)] backdrop-blur-md sm:right-auto"
    >
      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#FCF200]">
        Privacidad &amp; Transparencia
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-white/80">
        Usamos almacenamiento local para guardar tu diagnóstico, tu pedido y mejorar tu experiencia
        bajo nuestro{" "}
        <Link
          to="/privacidad"
          className="font-semibold text-white underline decoration-white/40 underline-offset-2 hover:text-[#FCF200]"
        >
          Aviso de Privacidad
        </Link>{" "}
        y{" "}
        <Link
          to="/terminos"
          className="font-semibold text-white underline decoration-white/40 underline-offset-2 hover:text-[#FCF200]"
        >
          Términos
        </Link>
        .
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => persistChoice("accepted")}
          className="rounded-lg bg-[#FCF200] px-3 py-1.5 font-display text-xs font-bold text-[#0A0A0E] transition-transform hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF200]"
        >
          Aceptar
        </button>
        <button
          type="button"
          onClick={() => persistChoice("essential")}
          className="rounded-lg border border-white/20 px-3 py-1.5 font-display text-xs font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          Solo esenciales
        </button>
      </div>
    </aside>
  );
}
