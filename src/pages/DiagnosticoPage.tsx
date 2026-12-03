import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useQuiz } from "@/context/QuizContext";
import { DiagnosticQuiz } from "@/components/DiagnosticQuiz";
import { FaqSection } from "@/components/FaqSection";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function DiagnosticoPage() {
  const [searchParams] = useSearchParams();
  const { applyPreset } = useQuiz();

  const preset = searchParams.get("preset");
  const book = searchParams.get("book") ?? "";

  useEffect(() => {
    if (preset) {
      applyPreset(preset, book);
    }
  }, [preset, book, applyPreset]);

  return (
    <>
      <section
        data-character-pose="thinking"
        data-character-theme="dark"
        data-character-tip="Pensando..."
        className="editorial-grain relative overflow-hidden border-b border-white/10 bg-[#070709] py-20 text-white sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(252,242,0,0.14),transparent_68%)] blur-3xl"
        />
        <div className="container relative z-10 mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <nav className="mb-4 flex items-center gap-2 font-mono text-xs text-white/60" aria-label="Ruta de navegación">
              <Link to="/" className="hover:text-[#FCF200]">Inicio</Link>
              <span>/</span>
              <span className="text-white">Diagnóstico de Autor</span>
            </nav>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FCF200]/30 bg-white/5 px-3.5 py-1.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#FCF200]">
              <span className="h-2 w-2 rounded-full bg-[#FCF200]" aria-hidden="true" />
              Cuestionario Interactivo · 60 segundos
            </span>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2rem,4.2vw,3.4rem)] font-extrabold leading-tight">
              Descubre la ruta exacta para convertir tu experiencia en{" "}
              <em className="serif-gold not-italic">libro</em>.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-white/78">
              Evaluamos tu objetivo de marca personal, tu avance actual de escritura, tu
              especialidad y tus tiempos para recomendarte el camino editorial más efectivo.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section
        data-character-pose="magnifying"
        data-character-theme="light"
        data-character-tip="Pensando..."
        className="bg-[#F7F7F9] py-16 text-[#0A0A0E] sm:py-20"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <ScrollReveal>
              <aside className="rounded-3xl border border-white/10 bg-[#070709] p-7 text-white shadow-xl sm:p-8">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#FCF200]">
                    ¿Qué obtienes?
                  </span>
                  <img
                    src="/assets/img/sello-mm.png"
                    alt="Sello oficial de Mentes Maestras Editorial"
                    className="h-12 w-12 object-contain"
                  />
                </div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Tu hoja de ruta personalizada
                </h2>
                <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm text-white/80">
                  <li>
                    <strong className="text-white">Modalidad sugerida:</strong> Sello Editorial
                    Individual, Coautoría Estratégica o Incubación desde cero.
                  </li>
                  <li>
                    <strong className="text-white">Colección afín:</strong> si eliges coautoría, te
                    vinculamos con la ficha técnica PDF correspondiente.
                  </li>
                  <li>
                    <strong className="text-white">Envío inmediato:</strong> tu resumen queda listo
                    para abrir conversación directa por WhatsApp sin repetir datos.
                  </li>
                </ul>
                <MagneticButton
                  to="/contacto#canales-y-formularios"
                  variant="dark-outline"
                  size="sm"
                  className="mt-6 w-full"
                >
                  Ir al perfilamiento directo →
                </MagneticButton>
              </aside>
            </ScrollReveal>

            <DiagnosticQuiz />
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
