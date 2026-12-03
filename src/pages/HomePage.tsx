import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { MM_DATA, type CatalogBook } from "@/data/editorialData";
import { getGuideVisual } from "@/data/guideVisuals";
import { useCienMujeresModal } from "@/context/CienMujeresModalContext";
import { HeroTheatre3D } from "@/components/HeroTheatre3D";
import { BrandImpactBento } from "@/components/BrandImpactBento";
import { BookStudio3D } from "@/components/BookStudio3D";
import { CoauthorGallery } from "@/components/CoauthorGallery";
import { FeaturedBooksDeck } from "@/components/FeaturedBooksDeck";
import { EditorialRoutesSection } from "@/components/EditorialRoutesSection";
import { AuthorTestimonialsGlobe } from "@/components/AuthorTestimonialsGlobe";
import { BookCard } from "@/components/BookCard";
import { BookDetailModal } from "@/components/BookDetailModal";
import { DiagnosticQuiz } from "@/components/DiagnosticQuiz";
import { AuthorProfileForm } from "@/components/AuthorProfileForm";
import { FaqSection } from "@/components/FaqSection";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

const FEATURED_IDS = ["el-ultimo-fracaso", "hackea-tu-cuerpo", "revolucion-mental"] as const;

export function HomePage() {
  const { hash } = useLocation();
  const [selectedBook, setSelectedBook] = useState<CatalogBook | null>(null);
  const [hubTab, setHubTab] = useState<"diagnostico" | "perfilamiento">(() =>
    hash === "#postulacion-editorial" ? "perfilamiento" : "diagnostico",
  );
  const { openModal } = useCienMujeresModal();

  useEffect(() => {
    if (hash === "#postulacion-editorial") {
      setHubTab("perfilamiento");
    } else if (hash === "#diagnostico") {
      setHubTab("diagnostico");
    }
  }, [hash]);

  const featuredBooks = FEATURED_IDS.map((id) =>
    MM_DATA.catalog.find((b) => b.id === id)
  ).filter((b): b is CatalogBook => Boolean(b));

  return (
    <>
      <HeroTheatre3D onSelectBook={setSelectedBook} />

      <BrandImpactBento />

      {/* AUTORES PUBLICADOS EN GAFETES + DECK DE OBRAS INSIGNIA */}
      <section
        id="caso-renuncia"
        data-character-pose="reading"
        data-character-theme="dark"
        data-character-tip="Leyendo..."
        className="border-b border-white/10 bg-[#070709] py-20 text-white"
      >
        <div className="mx-auto max-w-[1440px] px-2 sm:px-5">
          <CoauthorGallery
            theme="dark"
            autoplay
            showBookTabs
            eyebrow="Nuestros autores publicados · 19 coautores"
            heading="Conoce a los autores que ya llevan el sello Mentes Maestras"
            caption="Filtra por colección, pasa el cursor por el riel o haz clic en un gafete para leer su trayectoria."
          />
        </div>

        <div className="container mx-auto mt-12 max-w-[1200px] px-5">
          <FeaturedBooksDeck onSelectBook={setSelectedBook} />
        </div>
      </section>

      <AuthorTestimonialsGlobe />

      <BookStudio3D />

      <EditorialRoutesSection />

      {/* MUESTRA CURADA DEL CATÁLOGO (3 TÍTULOS DISTINTOS) */}
      <section
        id="catalogo-muestra"
        data-character-pose="reading"
        data-character-theme="light"
        data-character-tip="Leyendo..."
        className="bg-white py-20 text-[#0A0A0E]"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0A0A0E]">
                  <span className="h-px w-6 bg-[#0A0A0E]" aria-hidden="true" />
                  Obras y próximos lanzamientos del sello
                </span>
                <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.7rem)] font-extrabold">
                  3 títulos para explorar más allá de los destacados.
                </h2>
              </div>
              <MagneticButton to="/catalogo" variant="outline" size="sm">
                Ver las {MM_DATA.catalog.length} obras completas →
              </MagneticButton>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} onSelect={setSelectedBook} />
            ))}
          </div>
        </div>
      </section>

      {/* CENTRO DE CONVERSIÓN UNIFICADO: DIAGNÓSTICO 60S + PERFILAMIENTO DIRECTO */}
      <section
        id="diagnostico"
        data-character-pose={hubTab === "diagnostico" ? "magnifying" : "writing"}
        data-character-theme="light"
        data-character-tip={hubTab === "diagnostico" ? "Buscando..." : "Escribiendo..."}
        className="border-t border-black/10 bg-[#F7F7F9] py-20 text-[#0A0A0E] sm:py-24"
      >
        <span id="postulacion-editorial" className="scroll-mt-24" />
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="mb-2 inline-flex items-center gap-2 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0E]">
                  <span className="h-px w-6 bg-[#0A0A0E]" aria-hidden="true" />
                  Siguiente paso para tu libro
                </span>
                <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold leading-tight">
                  Traza tu ruta editorial o cuéntanos tu proyecto hoy.
                </h2>
                <p className="mt-2.5 text-sm text-[#43434D] sm:text-base">
                  Elige el cuestionario guiado de 60 segundos para descubrir qué modalidad te
                  conviene, o pasa directo al perfilamiento si ya sabes qué quieres escribir.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="tablist"
                  aria-label="Modalidad de inicio editorial"
                  className="inline-flex rounded-full border border-black/10 bg-white p-1 shadow-sm"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={hubTab === "diagnostico"}
                    onClick={() => setHubTab("diagnostico")}
                    className={cn(
                      "rounded-full px-4 py-2 text-xs font-bold transition-colors",
                      hubTab === "diagnostico"
                        ? "bg-[#0A0A0E] text-[#FCF200]"
                        : "text-[#43434D] hover:text-[#0A0A0E]",
                    )}
                  >
                    Diagnóstico rápido (60s)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={hubTab === "perfilamiento"}
                    onClick={() => setHubTab("perfilamiento")}
                    className={cn(
                      "rounded-full px-4 py-2 text-xs font-bold transition-colors",
                      hubTab === "perfilamiento"
                        ? "bg-[#0A0A0E] text-[#FCF200]"
                        : "text-[#43434D] hover:text-[#0A0A0E]",
                    )}
                  >
                    Perfilamiento directo
                  </button>
                </div>

                <MagneticButton onClick={openModal} variant="luxury-gold" size="sm">
                  ¿Buscas 100 Mujeres? Postularme →
                </MagneticButton>
              </div>
            </div>
          </ScrollReveal>

          {hubTab === "diagnostico" ? (
            <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <ScrollReveal>
                <div className="rounded-3xl border border-white/10 bg-[#070709] p-7 text-white shadow-xl sm:p-8">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#FCF200]">
                      Cuestionario · 60 segundos
                    </span>
                    <img
                      src="/assets/img/sello-mm.png"
                      alt="Sello oficial de Mentes Maestras Editorial"
                      className="h-11 w-11 object-contain"
                    />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                    Descubre si te conviene <span className="serif-gold">libro individual</span> o{" "}
                    <span className="serif-gold">coautoría</span>.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    Responde 4 preguntas rápidas y obtén tu ruta sugerida lista para comentar con el
                    equipo por WhatsApp, sin repetir datos.
                  </p>
                  <ul className="mt-5 space-y-2.5 text-xs text-white/75 sm:text-sm">
                    <li>• Si diseñaste tu portada arriba en el Estudio 3D, tu idea se guarda aquí</li>
                    <li>• Recomendación directa de colección y ficha técnica PDF</li>
                    <li>• ¿Prefieres detallar tu idea directamente? Cambia a la pestaña «Perfilamiento directo»</li>
                  </ul>
                </div>
              </ScrollReveal>

              <DiagnosticQuiz />
            </div>
          ) : (
            <div className="mx-auto max-w-[1040px]">
              <AuthorProfileForm />
            </div>
          )}
        </div>
      </section>

      {/* GUÍAS DE MARCA PERSONAL PREVIEW */}
      <section
        id="guias-preview"
        data-character-pose="reading"
        data-character-theme="light"
        data-character-tip="Leyendo..."
        className="border-t border-black/10 bg-white py-20 text-[#0A0A0E]"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="mb-2 inline-flex items-center gap-2 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0E]">
                  <span className="h-px w-6 bg-[#0A0A0E]" aria-hidden="true" />
                  Revista y Guías Editoriales
                </span>
                <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.7rem)] font-extrabold">
                  Lee antes de escribir tu primera página.
                </h2>
              </div>
              <MagneticButton to="/guias" variant="outline" size="sm">
                Leer las 3 guías completas →
              </MagneticButton>
            </div>
          </ScrollReveal>

          <div className="grid gap-8 md:grid-cols-3">
            {MM_DATA.guides.map((guide, idx) => {
              const visual = getGuideVisual(guide.id, guide.tag);
              return (
                <ScrollReveal key={guide.id} delay={idx * 0.06}>
                  <NotchedProjectCard
                    to={`/guias#${guide.id}`}
                    title={guide.title}
                    description={guide.excerpt}
                    image={visual.image}
                    badge={guide.readTime.replace(" de lectura", "")}
                    tags={visual.tags}
                    surfaceColor="#ffffff"
                    theme="light"
                  />
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PREGUNTAS FRECUENTES PARA USUARIOS, SEO Y GEO */}
      <FaqSection id="preguntas-frecuentes" />

      {/* CIERRE LUXURY CTA */}
      <section
        data-character-pose="jumping"
        data-character-theme="dark"
        data-character-tip="¡Brincando!"
        className="editorial-grain relative overflow-hidden bg-[#070709] py-20 text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(252,242,0,0.16),transparent_70%)] blur-3xl"
        />
        <div className="container relative z-10 mx-auto max-w-3xl px-5 text-center">
          <ScrollReveal>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#FCF200]">
              Siguiente paso editorial
            </span>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.3rem)] font-extrabold leading-tight">
              Convierte tu historia en un <span className="serif-gold">legado publicado</span>.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/75">
              Agenda tu valoración editorial sin compromiso o inicia ahora mismo el diagnóstico para
              trazar la ruta exacta de tu libro.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton to="/diagnostico" variant="sheen" size="lg">
                Hacer Diagnóstico de Autor →
              </MagneticButton>
              <MagneticButton to="/contacto" variant="dark-outline" size="lg">
                Hablar con el equipo
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </>
  );
}
