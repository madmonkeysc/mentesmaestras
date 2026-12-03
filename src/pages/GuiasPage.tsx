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
    if (hashId && MM_DATA.guides.some((g) => g.id === hashId)) {
      setSelectedId(hashId);
    }
  }, [hash]);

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
      <section
        data-character-pose="reading"
        data-character-theme="dark"
        data-character-tip="Leyendo..."
        className="editorial-grain relative overflow-hidden border-b border-white/10 bg-[#070709] py-20 text-white sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(252,242,0,0.14),transparent_68%)] blur-3xl"
        />
        <div className="container relative z-10 mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <nav
              className="mb-4 flex items-center gap-2 font-mono text-xs text-white/60"
              aria-label="Ruta de navegación"
            >
              <Link to="/" className="hover:text-[#FCF200]">
                Inicio
              </Link>
              <span>/</span>
              <span className="text-white">Guías</span>
            </nav>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FCF200]/30 bg-white/5 px-3.5 py-1.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#FCF200]">
              <span className="h-2 w-2 rounded-full bg-[#FCF200]" aria-hidden="true" />
              Revista y Guías Editoriales
            </span>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2rem,4.2vw,3.4rem)] font-extrabold leading-tight">
              Antes de iniciar a escribir tu libro, lee estas{" "}
              <em className="serif-gold not-italic">guías</em>.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-white/78">
              Tres lecturas clave sobre diseño de marca personal para autores, estructura para
              principiantes y la hoja de ruta para publicar con estándar profesional.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* SELECTOR SUPERIOR CON LÍNEA VISUAL NOTCHED */}
      <section
        data-character-pose="reading"
        data-character-theme="light"
        data-character-tip="Leyendo..."
        className="border-b border-black/10 bg-white py-14 text-[#0A0A0E] sm:py-16"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0E]">
                Índice visual de lectura
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#0A0A0E] sm:text-3xl">
                Selecciona una guía editorial
              </h2>
            </div>
            <p className="text-sm text-[#43434D]">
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
        data-character-pose="reading"
        data-character-theme="light"
        data-character-tip="Leyendo..."
        className="border-t border-black/10 bg-[#F7F7F9] py-16 text-[#0A0A0E] sm:py-20"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
            <article className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentGuide.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                >
                  {/* Portada notched en color completo */}
                  <div className="relative mb-7 aspect-[21/9] w-full overflow-hidden rounded-[22px] bg-neutral-900">
                    <img
                      src={currentVisual.image}
                      alt={currentGuide.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="pointer-events-none absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#FCF200] px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#070709] shadow-md">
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
                      className="absolute bottom-0 right-0 z-20 flex size-[54px] items-center justify-center rounded-full bg-[#FCF200] font-mono text-sm font-bold text-[#070709] shadow-[0_10px_24px_rgba(252,242,0,0.35)]"
                    >
                      {String(currentIdx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-extrabold leading-tight text-[#0A0A0E] sm:text-3xl">
                    {currentGuide.title}
                  </h2>
                  <p className="mt-3 text-base font-medium leading-relaxed text-[#43434D]">
                    {currentGuide.excerpt}
                  </p>

                  <div className="mt-8 space-y-8 border-t border-black/10 pt-8">
                    {currentGuide.sections.map((sec, sIdx) => (
                      <section key={sec.heading} id={`${currentGuide.id}-sec-${sIdx}`} className="scroll-mt-28">
                        <h3 className="font-display text-xl font-bold text-[#0A0A0E]">
                          {sec.heading}
                        </h3>
                        {sec.paragraphs?.map((p) => (
                          <p
                            key={p}
                            className="mt-2.5 text-[15.5px] leading-[1.75] text-[#43434D] sm:text-base"
                          >
                            {p}
                          </p>
                        ))}
                        {sec.list && (
                          <ul className="mt-4 space-y-2.5 text-[15.5px] leading-[1.7] text-[#43434D] sm:text-base">
                            {sec.list.map((li) => (
                              <li key={li} className="flex items-start gap-3">
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 size-2 shrink-0 rounded-full bg-[#0A0A0E]"
                                />
                                <span>{li}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </section>
                    ))}
                  </div>

                  <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#6C6C78]">
                      Guía {currentIdx + 1} de {MM_DATA.guides.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectGuide(nextGuide.id)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#FCF200] hover:text-[#070709]"
                    >
                      <span>Siguiente guía: {nextGuide.tag}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </article>

            <aside className="space-y-5 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
                <span className="font-condensed text-xs font-semibold uppercase tracking-[0.18em] text-[#0A0A0E]">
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
                        className="flex w-full items-start gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm font-medium text-[#43434D] transition-colors hover:bg-[#FCF200]/25 hover:text-[#0A0A0E]"
                      >
                        <span className="mt-0.5 font-mono text-[11px] font-bold text-[#0A0A0E]">
                          {String(sIdx + 1).padStart(2, "0")}
                        </span>
                        <span className="leading-snug">{sec.heading}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#070709] p-6 text-white shadow-xl">
                <span className="inline-block rounded-full border border-[#FCF200]/45 px-2.5 py-0.5 font-mono text-[0.65rem] font-bold uppercase text-[#FCF200]">
                  Libro gratuito
                </span>
                <h3 className="mt-2.5 font-display text-lg font-bold text-white">
                  Código Cien
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  El sistema para atraer clientes de alto ticket con un libro colaborativo que
                  trabaja 24/7.
                </p>
                <MagneticButton
                  to="/catalogo#codigo-cien"
                  variant="sheen"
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

      <section
        data-character-pose="celebrating"
        data-character-theme="dark"
        data-character-tip="Leyendo..."
        className="editorial-grain bg-[#070709] py-20 text-white"
      >
        <div className="container mx-auto max-w-3xl px-5 text-center">
          <ScrollReveal>
            <span className="font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#FCF200]">
              De la lectura a la acción
            </span>
            <h2 className="mt-3 font-display text-[clamp(1.95rem,4vw,3.1rem)] font-extrabold">
              ¿Ya sabes por dónde empezar <span className="serif-gold">tu libro</span>?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-white/78">
              Responde el diagnóstico editorial en 60 segundos y te indicamos la mejor ruta para
              posicionar tu marca personal.
            </p>
            <MagneticButton to="/diagnostico" variant="sheen" size="lg" className="mt-7">
              Hacer Diagnóstico de Autor →
            </MagneticButton>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
