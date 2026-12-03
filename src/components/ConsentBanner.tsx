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
      className="fixed bottom-4 left-4 right-24 z-30 max-w-sm rounded-2xl border border-white/[0.1] bg-[#141311]/95 p-4 text-[#F3F1EC] shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md sm:right-auto"
    >
      <p className="font-mono text-xs text-[#FCF200]">
        Privacidad y transparencia
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-[#ABA69D]">
        Usamos almacenamiento local para guardar tu diagnóstico, tu pedido y mejorar tu experiencia
        bajo nuestro{" "}
        <Link
          to="/privacidad"
          className="font-medium text-[#F3F1EC] underline decoration-white/30 underline-offset-2 hover:text-[#FCF200]"
        >
          Aviso de Privacidad
        </Link>{" "}
        y{" "}
        <Link
          to="/terminos"
          className="font-medium text-[#F3F1EC] underline decoration-white/30 underline-offset-2 hover:text-[#FCF200]"
        >
          Términos
        </Link>
        .
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => persistChoice("accepted")}
          className="h-8 rounded-lg bg-[#FCF200] px-3 font-sans text-xs font-medium text-[#0C0B0A] transition-colors duration-150 hover:bg-[#EAE000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF200]"
        >
          Aceptar
        </button>
        <button
          type="button"
          onClick={() => persistChoice("essential")}
          className="h-8 rounded-lg border border-white/[0.14] px-3 font-sans text-xs font-medium text-[#ABA69D] transition-colors duration-150 hover:bg-white/[0.06] hover:text-[#F3F1EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          Solo esenciales
        </button>
      </div>
    </aside>
  );
}
