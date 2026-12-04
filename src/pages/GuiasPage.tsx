import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MM_DATA } from "@/data/editorialData";
import { getGuideVisual } from "@/data/guideVisuals";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const CONCAVE_FILLET_PATH = "M 24 0 L 24 24 L 0 24 A 24 24 0 0 0 24 0 Z";

export function GuiasPage() {
  const { hash } = useLocation();
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState(MM_DATA.guides[0].id);

  useEffect(() => {
    const hashId = hash.replace(/^#/, "");
    if (!hashId || !MM_DATA.guides.some((g) => g.id === hashId)) return;
    setSelectedId(hashId);
    const id = window.setTimeout(() => {
      document
        .getElementById("lectura-guia")
        ?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
    }, 120);
    return () => window.clearTimeout(id);
  }, [hash, prefersReduced]);

  const currentIdx = Math.max(
    0,
    MM_DATA.guides.findIndex((g) => g.id === selectedId),
  );
  const currentGuide = MM_DATA.guides[currentIdx] ?? MM_DATA.guides[0];
  const nextGuide = MM_DATA.guides[(currentIdx + 1) % MM_DATA.guides.length];
  const currentVisual = getGuideVisual(currentGuide.id, currentGuide.tag);

  const scrollToReader = () => {
    const reader = document.getElementById("lectura-guia");
    if (!reader) return;
    if (window.innerWidth < 768 || reader.getBoundingClientRect().top > window.innerHeight * 0.72) {
      reader.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
    }
  };

  const handleSelectGuide = (id: string) => {
    setSelectedId(id);
    scrollToReader();
  };

  return (
    <>
      <section className="border-b border-white/[0.08] bg-[#0C0B0A] py-20 text-white sm:py-24">
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <nav
              className="mb-4 flex items-center gap-2 font-mono text-xs text-[#9C968D]"
              aria-label="Ruta de navegación"
            >
              <Link to="/" className="hover:text-[#FCF200]">
                Inicio
              </Link>
              <span>/</span>
              <span className="text-white">Guías</span>
            </nav>
            <span className="inline-flex items-center gap-2 rounded-md border border-white/[0.12] bg-[#171615] px-2.5 py-1 font-mono text-xs font-medium text-[#FCF200]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FCF200]" aria-hidden="true" />
              Revista y guías editoriales
            </span>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2rem,4.2vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.02em]">
              Antes de iniciar a escribir tu libro, lee estas{" "}
              <span className="text-[#FCF200]">guías</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[#C8C3B9]">
              Tres lecturas clave sobre diseño de marca personal para autores, estructura para
              principiantes y la hoja de ruta para publicar con estándar profesional.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* SELECTOR SUPERIOR CON LÍNEA VISUAL NOTCHED */}
      <section className="border-b border-black/[0.08] bg-white py-14 text-[#161513] sm:py-16">
        <div className="container mx-auto max-w-[1200px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-medium text-[#161513]">
                Índice visual de lectura
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-medium tracking-tight text-[#161513] sm:text-3xl">
                Selecciona una guía editorial
              </h2>
            </div>
            <p className="text-sm text-[#55514B]">
              Haz clic en cualquiera de las tres tarjetas para abrir su contenido completo abajo.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {MM_DATA.guides.map((guide) => {
              const visual = getGuideVisual(guide.id, guide.tag);
              return (
                <NotchedProjectCard
                  key={guide.id}
                  title={guide.title}
                  description={guide.excerpt}
                  image={visual.image}
                  badge={guide.readTime.replace(" de lectura", "")}
                  tags={visual.tags}
                  active={guide.id === currentGuide.id}
                  onClick={() => handleSelectGuide(guide.id)}
                  surfaceColor="#ffffff"
                  theme="light"
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* LECTURA INMERSIVA */}
      <section
        id="lectura-guia"
        className="border-t border-black/[0.08] bg-[#F7F5F0] py-16 text-[#161513] sm:py-20"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
            <article className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentGuide.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Portada notched en color completo */}
                  <div className="relative mb-7 aspect-[21/9] w-full overflow-hidden rounded-xl bg-[#0C0B0A]">
                    <img
                      src={currentVisual.image}
                      alt={currentGuide.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="pointer-events-none absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-md bg-[#FCF200] px-2.5 py-1 font-mono text-xs font-medium text-[#0C0B0A]">
                      {currentGuide.tag} · {currentGuide.readTime}
                    </span>

                    {/* Recorte cóncavo concéntrico */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 right-0 z-10 h-[66px] w-[66px] rounded-tl-[36px] bg-white"
                    />
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-[65.5px] right-0 z-10 h-6 w-6"
                    >
                      <path d={CONCAVE_FILLET_PATH} fill="#ffffff" />
                    </svg>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 right-[65.5px] z-10 h-6 w-6"
                    >
                      <path d={CONCAVE_FILLET_PATH} fill="#ffffff" />
                    </svg>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 right-0 z-20 flex size-[54px] items-center justify-center rounded-full bg-[#FCF200] font-mono text-sm font-medium tabular-nums text-[#0C0B0A]"
                    >
                      {String(currentIdx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-medium leading-tight text-[#161513] sm:text-3xl">
                    {currentGuide.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#55514B]">
                    {currentGuide.excerpt}
                  </p>

                  <div className="mt-8 space-y-8 border-t border-black/[0.08] pt-8">
                    {currentGuide.sections.map((sec, sIdx) => (
                      <section key={sec.heading} id={`${currentGuide.id}-sec-${sIdx}`} className="scroll-mt-28">
                        <h3 className="font-sans text-xl font-medium text-[#161513]">
                          {sec.heading}
                        </h3>
                        {sec.paragraphs?.map((p) => (
                          <p
                            key={p}
                            className="mt-2.5 text-[15.5px] leading-[1.75] text-[#55514B] sm:text-base"
                          >
                            {p}
                          </p>
                        ))}
                        {sec.list && (
                          <ul className="mt-4 space-y-2.5 text-[15.5px] leading-[1.7] text-[#55514B] sm:text-base">
                            {sec.list.map((li) => (
                              <li key={li} className="flex items-start gap-3">
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#161513]"
                                />
                                <span>{li}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </section>
                    ))}
                  </div>

                  <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] pt-6">
                    <span className="font-mono text-xs tabular-nums text-[#736E66]">
                      Guía {currentIdx + 1} de {MM_DATA.guides.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectGuide(nextGuide.id)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0C0B0A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#FCF200] hover:text-[#0C0B0A]"
                    >
                      <span>Siguiente guía: {nextGuide.tag}</span>
                      <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </article>

            <aside className="space-y-5 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-black/[0.08] bg-white p-5">
                <span className="font-mono text-xs font-medium text-[#161513]">
                  En esta guía
                </span>
                <ul className="mt-3 space-y-2">
                  {currentGuide.sections.map((sec, sIdx) => (
                    <li key={sec.heading}>
                      <button
                        type="button"
                        onClick={() => {
                          document
                            .getElementById(`${currentGuide.id}-sec-${sIdx}`)
                            ?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
                        }}
                        className="flex w-full items-start gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm font-medium text-[#55514B] transition-colors hover:bg-[#FCF200]/20 hover:text-[#161513]"
                      >
                        <span className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[#161513]">
                          {String(sIdx + 1).padStart(2, "0")}
                        </span>
                        <span className="leading-snug">{sec.heading}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#0C0B0A] p-6 text-white">
                <span className="inline-block rounded-md border border-[#FCF200]/40 bg-[#171615] px-2.5 py-0.5 font-mono text-xs font-medium text-[#FCF200]">
                  Libro gratuito
                </span>
                <h3 className="mt-2.5 font-sans text-lg font-medium text-white">
                  Código Cien
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#C8C3B9]">
                  El sistema para atraer clientes de alto ticket con un libro colaborativo que
                  trabaja 24/7.
                </p>
                <MagneticButton
                  to="/catalogo#codigo-cien"
                  variant="gold"
                  size="sm"
                  className="mt-4 w-full"
                >
                  Ver libro gratuito en Catálogo →
                </MagneticButton>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08] bg-[#0C0B0A] py-20 text-white">
        <div className="container mx-auto max-w-3xl px-5 text-center">
          <ScrollReveal>
            <span className="font-mono text-xs font-medium text-[#FCF200]">
              De la lectura a la acción
            </span>
            <h2 className="mt-3 font-display text-[clamp(1.95rem,4vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.02em]">
              ¿Ya sabes por dónde empezar <span className="text-[#FCF200]">tu libro</span>?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-[#C8C3B9]">
              Responde el diagnóstico editorial en 60 segundos y te indicamos la mejor ruta para
              posicionar tu marca personal.
            </p>
            <MagneticButton to="/diagnostico" variant="gold" size="lg" className="mt-7">
              Hacer Diagnóstico de Autor →
            </MagneticButton>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
