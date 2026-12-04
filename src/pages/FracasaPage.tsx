import { Link } from "react-router-dom";
import { MM_DATA, type Coauthor } from "@/data/editorialData";
import { useCart } from "@/context/CartContext";
import { waLink } from "@/lib/utils";
import {
  AUTHOR_BADGE_META,
  CoauthorGallery,
  FRACASA_AUTHOR_ORDER,
} from "@/components/CoauthorGallery";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const FRACASA_AUTHORS: Coauthor[] = MM_DATA.coauthors
  .filter((author) => author.books?.includes("fracasa"))
  .sort((a, b) => {
    const ia = FRACASA_AUTHOR_ORDER.indexOf(a.id as (typeof FRACASA_AUTHOR_ORDER)[number]);
    const ib = FRACASA_AUTHOR_ORDER.indexOf(b.id as (typeof FRACASA_AUTHOR_ORDER)[number]);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  });

const FRACASA_HIGHLIGHTS = [
  {
    badge: "01 · Mentalidad y Propósito",
    title: "De la consciencia personal al impulso emprendedor",
    description:
      "Consciencia emprendedora, desbloqueo de creencias limitantes y reconstrucción de la salud física y emocional para emprender sin agotamiento.",
    image: "/assets/img/branding-speaker.webp",
    imageAlt: "Autor conferencista presentando ante audiencia empresarial",
    tags: ["Capítulos 1–3", "Mindset"],
    href: "#autores-fracasa",
  },
  {
    badge: "02 · Resiliencia y Finanzas",
    title: "Finanzas sanas, equilibrio de vida y método CAPAAS",
    description:
      "Aprendizajes reales sobre equilibrio entre familia y negocio, contabilidad inteligente y cómo convertir un tropiezo laboral en firma propia.",
    image: "/assets/img/impact-consulting.webp",
    imageAlt: "Escritorio editorial minimalista con ejemplar de pasta dura y pluma",
    tags: ["Capítulos 4–6", "Estrategia"],
    href: "#autores-fracasa",
  },
  {
    badge: "03 · Diseño, Imagen y Marca",
    title: "MVP ágil, Design Thinking e imagen con propósito",
    description:
      "Metodologías paso a paso para validar productos mínimos viables, diseñar soluciones centradas en el usuario y construir una marca memorable.",
    image: "/assets/img/sello-craft.webp",
    imageAlt: "Libro abierto de papel algodón con encuadernación artesanal en lino negro",
    tags: ["Capítulos 7–10", "Marca"],
    href: "#adquirir-fracasa",
  },
] as const;

const FRACASA_METRICS = [
  { value: "10", label: "Coautores expertos" },
  { value: "2025", label: "Edición publicada" },
  { value: "$407", label: "MXN ejemplar físico" },
  { value: "291", label: "Páginas · 10 capítulos" },
] as const;

export function FracasaPage() {
  const { addItem } = useCart();

  const waOrderMsg =
    "Hola Mentes Maestras Editorial, quiero solicitar ejemplares de '¡Fracasa! Porque el éxito comienza con un tropiezo'.";
  const waNextBookMsg =
    "Hola Mentes Maestras Editorial, conocí '¡Fracasa! Porque el éxito comienza con un tropiezo' y quiero postularme a una próxima colección colaborativa.";

  return (
    <>
      {/* 1. HERO EDITORIAL OSCURO CON PORTADA Y TIRA DE LOS 10 COAUTORES */}
      <section className="border-b border-white/[0.08] bg-[#0C0B0A] py-20 text-white sm:py-24">
        <div className="container mx-auto max-w-[1200px] px-5">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <ScrollReveal>
              <nav
                className="mb-4 flex flex-wrap items-center gap-2 font-mono text-xs text-[#9C968D]"
                aria-label="Ruta de navegación"
              >
                <Link to="/" className="hover:text-[#FCF200]">
                  Inicio
                </Link>
                <span>/</span>
                <Link to="/catalogo" className="hover:text-[#FCF200]">
                  Catálogo
                </Link>
                <span>/</span>
                <span className="text-white">¡Fracasa!</span>
              </nav>

              <span className="inline-flex items-center gap-2 rounded-md border border-white/[0.12] bg-[#171615] px-2.5 py-1 font-mono text-xs font-medium text-[#FCF200]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FCF200]" aria-hidden="true" />
                Libro publicado · Edición 2025 · 10 coautores · 291 páginas
              </span>

              <h1 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.025em] text-white">
                ¡Fracasa!{" "}
                <span className="text-[#FCF200]">Porque el éxito comienza con un tropiezo</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C8C3B9] sm:text-lg">
                Diez mentes maestras compartiendo lo mejor y lo más real de emprender: cómo
                transformar tropiezos en criterio estratégico, propósito y resultados medibles.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  onClick={() => addItem("fracasa")}
                  variant="gold"
                  size="lg"
                >
                  Agregar al pedido ($407 MXN) →
                </MagneticButton>
                <a
                  href="#autores-fracasa"
                  className="px-2 py-2 font-mono text-xs font-medium text-[#FCF200] underline underline-offset-4 hover:text-white"
                >
                  Conocer a los 10 coautores ↓
                </a>
              </div>

              {/* Tira rápida de los 10 autores en el hero */}
              <div className="mt-9 border-t border-white/[0.08] pt-6">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex flex-wrap -space-x-2.5">
                    {FRACASA_AUTHORS.map((author) => {
                      const meta = AUTHOR_BADGE_META[author.id];
                      return (
                        <a
                          key={author.id}
                          href={`#autor-fracasa-${author.id}`}
                          title={`Ir al perfil de ${author.name}`}
                          aria-label={`Ir al perfil de ${author.name}`}
                          className="group relative h-11 w-11 overflow-hidden rounded-full bg-white ring-2 ring-[#0C0B0A] transition-transform duration-200 hover:z-20 hover:-translate-y-0.5 hover:ring-[#FCF200]"
                        >
                          <img
                            src={author.photo}
                            alt={author.name}
                            className="h-full w-full object-cover"
                            style={{
                              objectPosition: "50% 0%",
                              transform: meta?.imageTransform,
                              transformOrigin: "50% 0%",
                            }}
                          />
                        </a>
                      );
                    })}
                  </div>
                  <p className="font-mono text-xs text-[#C8C3B9]">
                    10 autores publicados · Haz clic para ir a cada capítulo
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="relative flex items-center justify-center rounded-2xl border border-white/[0.08] bg-[#171615] p-6 sm:p-10">
                <img
                  src="/assets/img/sello-mm.png"
                  alt="Sello oficial de Mentes Maestras Editorial"
                  className="pointer-events-none absolute right-5 top-5 z-20 h-14 w-14 object-contain sm:h-16 sm:w-16"
                />
                <img
                  src="/assets/img/covers/fracasa.webp"
                  alt="Portada oficial de ¡Fracasa! Porque el éxito comienza con un tropiezo"
                  className="h-auto w-[260px] select-none rounded-xl border border-white/[0.1] object-cover sm:w-[310px]"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. PRÓLOGO Y CLAVES DE LA OBRA */}
      <section id="sobre-fracasa" className="bg-white py-24 text-[#161513] sm:py-28">
        <div className="container mx-auto max-w-[1200px] px-5">
          <div className="grid items-start gap-12 lg:grid-cols-[0.88fr_1.12fr]">
            <ScrollReveal>
              <span className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-medium text-[#161513]">
                <span className="h-px w-6 bg-[#161513]" aria-hidden="true" />
                Prólogo oficial · Edición 2025
              </span>
              <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.02em]">
                El fracaso no es el final: es tu primer maestro estratégico
              </h2>

              <blockquote className="mt-6 border-l-2 border-[#161513] pl-5 font-display text-lg font-medium leading-relaxed text-[#161513]">
                «Este no es un libro sobre fracasos. Este es EL libro sobre cómo el fracaso puede ser
                tu mejor aliado.»
              </blockquote>

              <div className="mt-8 grid grid-cols-2 gap-5 border-t border-black/[0.08] pt-6">
                {FRACASA_METRICS.map((item) => (
                  <div key={item.label} className="flex flex-col border-l border-black/[0.12] pl-4">
                    <span className="font-display text-2xl font-medium tabular-nums tracking-tight text-[#161513] sm:text-3xl">
                      {item.value}
                    </span>
                    <span className="mt-1 text-xs font-medium text-[#55514B]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div className="space-y-5 text-base leading-relaxed text-[#55514B] sm:text-[1.05rem]">
                <p>
                  Cuando se abre un libro sobre emprendimiento suelen abundar historias de éxito
                  maquilladas donde todo salió bien al primer intento.{" "}
                  <strong className="font-medium text-[#161513]">
                    ¡Fracasa! Porque el éxito comienza con un tropiezo
                  </strong>{" "}
                  parte de la verdad opuesta: detrás de cada liderazgo sólido hay caídas reales,
                  decisiones difíciles y aprendizajes pagados con experiencia propia.
                </p>
                <p>
                  Contado por <strong className="font-medium text-[#161513]">10 coautores</strong> desde
                  Querétaro, Guanajuato, Ciudad de México, Chihuahua e Hidalgo —abarcando mejora
                  continua, coaching ejecutivo, medicina de estilo de vida, finanzas, Design
                  Thinking, validación de MVP, imagen estratégica y marca— este volumen reúne
                  herramientas aplicables sin rodeos.
                </p>
                <p>
                  Porque, al final del día,{" "}
                  <strong className="font-medium text-[#161513]">
                    el éxito no es para los que nunca caen, sino para los que no temen levantarse
                  </strong>
                  .
                </p>
              </div>
            </ScrollReveal>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {FRACASA_HIGHLIGHTS.map((card, idx) => (
              <ScrollReveal key={card.badge} delay={idx * 0.06}>
                <NotchedProjectCard
                  href={card.href}
                  title={card.title}
                  description={card.description}
                  image={card.image}
                  imageAlt={card.imageAlt}
                  badge={card.badge}
                  tags={[...card.tags]}
                  surfaceColor="#ffffff"
                  theme="light"
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. GALERÍA INTERACTIVA EN GAFETES: 10 COAUTORES DE ¡FRACASA! */}
      <section className="border-t border-white/[0.08] bg-[#0C0B0A] py-20 text-white">
        <div className="mx-auto max-w-[1440px] px-2 sm:px-5">
          <CoauthorGallery
            theme="dark"
            autoplay={false}
            bookFilter="fracasa"
            showBookTabs={false}
            eyebrow="Riel interactivo · Autores de ¡Fracasa!"
            heading="Conoce a los 10 coautores de ¡Fracasa!"
            caption="Pasa el cursor por el riel, arrastra una tarjeta o haz clic para voltearla y ver su capítulo y trayectoria."
          />
        </div>
      </section>

      {/* 4. DOSSIER COMPLETO: LOS 10 CAPÍTULOS Y SEMBLANZAS */}
      <section
        id="autores-fracasa"
        className="border-t border-black/[0.08] bg-[#F7F5F0] py-24 text-[#161513] sm:py-28"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="max-w-2xl">
              <span className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-medium text-[#161513]">
                <span className="h-px w-6 bg-[#161513]" aria-hidden="true" />
                Índice oficial · Capítulos 01 al 10
              </span>
              <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.02em]">
                Diez capítulos, metodologías y semblanzas reales
              </h2>
              <p className="mt-2.5 text-sm text-[#55514B] sm:text-base">
                Recorre cada capítulo en orden de publicación con la semblanza completa de su autor
                y sus aprendizajes clave.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {FRACASA_AUTHORS.map((author, idx) => (
                <a
                  key={author.id}
                  href={`#autor-fracasa-${author.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-1.5 font-mono text-xs font-medium tabular-nums text-[#161513] transition-colors hover:border-[#161513] hover:bg-[#FCF200]/20"
                >
                  <span className="text-[#736E66]">Cap. {String(idx + 1).padStart(2, "0")}</span>
                  <span>{author.name}</span>
                </a>
              ))}
            </div>
          </ScrollReveal>

          <div className="mt-10 grid gap-7 lg:grid-cols-2">
            {FRACASA_AUTHORS.map((author, idx) => {
              const meta = AUTHOR_BADGE_META[author.id];
              const paragraphs = author.fullBio ?? [author.bio];

              return (
                <ScrollReveal key={author.id} delay={(idx % 2) * 0.05}>
                  <article
                    id={`autor-fracasa-${author.id}`}
                    className="flex h-full scroll-mt-24 flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-7 transition-colors duration-200 hover:border-black/25 sm:p-8"
                  >
                    <div>
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-black/[0.08] bg-white sm:h-28 sm:w-28">
                          <img
                            src={author.photo}
                            alt={`Retrato oficial de ${author.name}`}
                            loading="lazy"
                            className="h-full w-full object-cover"
                            style={{
                              objectPosition: "50% 0%",
                              transform: meta?.imageTransform,
                              transformOrigin: "50% 0%",
                            }}
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-black/[0.08] bg-[#F7F5F0] px-2.5 py-0.5 font-mono text-xs font-medium tabular-nums text-[#161513]">
                            Capítulo {String(idx + 1).padStart(2, "0")} / 10 ·{" "}
                            {author.editionYear ?? "Autor 2025"}
                          </span>
                          <h3 className="mt-2.5 font-sans text-xl font-medium leading-snug text-[#161513]">
                            {author.name}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-[#736E66] sm:text-sm">
                            {author.role}
                          </p>
                        </div>
                      </div>

                      {author.chapterTitle && (
                        <div className="mt-5 rounded-xl border border-black/[0.08] bg-[#F7F5F0] px-4 py-3">
                          <span className="font-mono text-xs font-medium text-[#736E66]">
                            Capítulo del libro
                          </span>
                          <p className="mt-0.5 font-sans text-sm font-medium text-[#161513] sm:text-base">
                            «{author.chapterTitle}»
                          </p>
                          {author.chapterSummary && (
                            <p className="mt-1.5 text-xs leading-relaxed text-[#55514B]">
                              {author.chapterSummary}
                            </p>
                          )}
                        </div>
                      )}

                      <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#55514B]">
                        {paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-black/[0.08] pt-5">
                      {author.website && (
                        <MagneticButton
                          href={author.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="primary"
                          size="sm"
                        >
                          Visitar{" "}
                          {author.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")} ↗
                        </MagneticButton>
                      )}
                      {author.linkedin && (
                        <MagneticButton
                          href={author.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant={author.website ? "outline" : "primary"}
                          size="sm"
                        >
                          Seguir en LinkedIn ↗
                        </MagneticButton>
                      )}
                      {!author.website && !author.linkedin && (
                        <MagneticButton
                          onClick={() => addItem("fracasa")}
                          variant="outline"
                          size="sm"
                        >
                          Solicitar ejemplar con su capítulo →
                        </MagneticButton>
                      )}
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CONSIGUE TU EJEMPLAR & COAUTORÍA */}
      <section
        id="adquirir-fracasa"
        className="border-t border-black/[0.08] bg-white py-24 text-[#161513] sm:py-28"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <div className="grid gap-7 lg:grid-cols-2">
            <ScrollReveal>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-[#F7F5F0] p-8 sm:p-10">
                <div>
                  <span className="font-mono text-xs font-medium text-[#55514B]">
                    Ejemplar físico · $407 MXN
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-medium leading-tight text-[#161513] sm:text-3xl">
                    Llévate ¡Fracasa! para tu biblioteca personal o equipo emprendedor
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#55514B] sm:text-base">
                    291 páginas con herramientas directas de mentalidad, finanzas, resiliencia,
                    Design Thinking, validación MVP y construcción de marca.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <MagneticButton
                    onClick={() => addItem("fracasa")}
                    variant="primary"
                    size="md"
                  >
                    Agregar a mi lista ($407 MXN)
                  </MagneticButton>
                  <MagneticButton
                    href={waLink(waOrderMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    size="md"
                    className="bg-white"
                  >
                    Pedir por WhatsApp ↗
                  </MagneticButton>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0C0B0A] p-8 text-white sm:p-10">
                <div>
                  <span className="font-mono text-xs font-medium text-[#FCF200]">
                    Próximas coautorías
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-medium leading-tight text-white sm:text-3xl">
                    ¿Quieres compartir tu propia historia de transformación?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#C8C3B9] sm:text-base">
                    Publica tu capítulo en nuestras colecciones activas junto a líderes de México y
                    Latinoamérica o evalúa tu libro individual.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <MagneticButton to="/se-autor" variant="gold" size="md">
                    Ver las 7 colecciones →
                  </MagneticButton>
                  <MagneticButton
                    href={waLink(waNextBookMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="dark-outline"
                    size="md"
                  >
                    Postularme por WhatsApp ↗
                  </MagneticButton>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. CIERRE FINAL */}
      <section className="border-t border-white/[0.08] bg-[#0C0B0A] py-24 text-white sm:py-28">
        <div className="container mx-auto max-w-3xl px-5 text-center">
          <ScrollReveal>
            <span className="font-mono text-xs font-medium text-[#FCF200]">
              Explora más títulos del sello
            </span>
            <h2 className="mt-3 font-display text-[clamp(1.95rem,4vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.02em]">
              Conoce nuestro catálogo de <span className="text-[#FCF200]">22 obras</span> o diseña tu
              propio libro
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton to="/diagnostico?preset=coautoria" variant="gold" size="lg">
                Hacer Diagnóstico Editorial →
              </MagneticButton>
              <MagneticButton to="/renuncia" variant="dark-outline" size="lg">
                Ver Renuncia (10 autores) →
              </MagneticButton>
              <MagneticButton to="/catalogo" variant="dark-outline" size="lg">
                Ir al catálogo completo
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
