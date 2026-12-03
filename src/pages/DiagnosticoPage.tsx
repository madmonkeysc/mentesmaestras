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
      <section className="border-b border-white/[0.08] bg-[#0C0B0A] py-20 text-[#F3F1EC] sm:py-24">
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <nav className="mb-4 flex items-center gap-2 font-mono text-xs text-[#ABA69D]" aria-label="Ruta de navegación">
              <Link to="/" className="hover:text-[#FCF200]">Inicio</Link>
              <span>/</span>
              <span className="text-[#F3F1EC]">Diagnóstico de Autor</span>
            </nav>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-[#FCF200]">
              <span className="h-px w-5 bg-[#FCF200]" aria-hidden="true" />
              Cuestionario interactivo · 60 segundos
            </span>
            <h1 className="mt-4 max-w-3xl font-display text-[clamp(2rem,4.2vw,3.4rem)] font-medium leading-[1.08]">
              Descubre la ruta exacta para convertir tu experiencia en{" "}
              <span className="text-[#FCF200]">libro</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[#ABA69D]">
              Evaluamos tu objetivo de marca personal, tu avance actual de escritura, tu
              especialidad y tus tiempos para recomendarte el camino editorial más efectivo.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-[#F7F5F0] py-16 text-[#161513] sm:py-20">
        <div className="container mx-auto max-w-[1200px] px-5">
          <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <ScrollReveal>
              <aside className="rounded-2xl border border-white/[0.08] bg-[#171615] p-7 text-[#F3F1EC] sm:p-8">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[#FCF200]">
                    ¿Qué obtienes?
                  </span>
                  <img
                    src="/assets/img/sello-mm.png"
                    alt="Sello oficial de Mentes Maestras Editorial"
                    className="h-10 w-10 object-contain"
                  />
                </div>
                <h2 className="font-display text-2xl font-medium text-[#F3F1EC]">
                  Tu hoja de ruta personalizada
                </h2>
                <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm text-[#ABA69D]">
                  <li>
                    <strong className="font-medium text-[#F3F1EC]">Modalidad sugerida:</strong> Sello Editorial
                    Individual, Coautoría Estratégica o Incubación desde cero.
                  </li>
                  <li>
                    <strong className="font-medium text-[#F3F1EC]">Colección afín:</strong> si eliges coautoría, te
                    vinculamos con la ficha técnica PDF correspondiente.
                  </li>
                  <li>
                    <strong className="font-medium text-[#F3F1EC]">Envío inmediato:</strong> tu resumen queda listo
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
