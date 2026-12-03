import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { MM_DATA } from "@/data/editorialData";
import { useCart } from "@/context/CartContext";
import { waLink } from "@/lib/utils";
import { AUTHOR_BADGE_META, CoauthorGallery } from "@/components/CoauthorGallery";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const RENUNCIA_HIGHLIGHTS = [
  {
    badge: "01 · Confesión Real",
    title: "Aciertos y errores sin discursos vacíos",
    description:
      "Cada coautor comparte los métodos que revolucionaron su carrera y las lecciones reales detrás de las decisiones difíciles en capital humano.",
    image: "/assets/img/cm-organic-wave.jpg",
    imageAlt: "Líderes y especialistas dialogando en sesión editorial de Mentes Maestras",
    tags: ["Casos Reales", "RH"],
    href: "#autores-renuncia",
  },
  {
    badge: "02 · Trayectoria Comprobada",
    title: "Décadas en industrias automotriz, manufactura y consultoría",
    description:
      "Diez referentes de Recursos Humanos con trayectorias que suman más de un siglo dirigiendo plantas, equipos y firmas multinacionales.",
    image: "/assets/img/impact-consulting.jpg",
    imageAlt: "Escritorio editorial minimalista con ejemplar de pasta dura y pluma",
    tags: ["+150 años sumados", "Liderazgo"],
    href: "#autores-renuncia",
  },
  {
    badge: "03 · Enfoque Humano",
    title: "Las personas en el verdadero corazón de las empresas",
    description:
      "Más allá de reglamentos y procesos burocráticos: una obra para quienes eligen liderar organizaciones desde la empatía y el criterio.",
    image: "/assets/img/sello-craft.webp",
    imageAlt: "Libro abierto de papel algodón con encuadernación artesanal en lino negro",
    tags: ["Empatía", "Cultura"],
    href: "#adquirir-renuncia",
  },
] as const;

const RENUNCIA_AUTHORS = MM_DATA.coauthors.filter(
  (author) => !author.books || author.books.includes("renuncia"),
);

const RENUNCIA_METRICS = [
  { value: "10", label: "Coautores expertos" },
  { value: "2025", label: "Edición publicada" },
  { value: "$297", label: "MXN ejemplar físico" },
  { value: "Amazon", label: "Alcance global" },
] as const;

export function RenunciaPage() {
  const { addItem } = useCart();
  const prefersReduced = useReducedMotion();

  const waCorporateMsg =
    "Hola Mentes Maestras Editorial, quiero cotizar ejemplares de 'Renuncia, Somos Recursos Humanos' para mi equipo u organización.";
  const waNextBookMsg =
    "Hola Mentes Maestras Editorial, conocí la historia de 'Renuncia, Somos Recursos Humanos' y quiero postularme a una próxima colección colaborativa.";

  return (
    <>
      {/* 1. HERO EDITORIAL OSCURO CON MOCKUP 3D Y TIRA RÁPIDA DE LOS 10 AUTORES */}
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
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <ScrollReveal>
              <nav
                className="mb-4 flex flex-wrap items-center gap-2 font-mono text-xs text-white/60"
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
                <span className="text-white">Renuncia, Somos Recursos Humanos</span>
              </nav>

              <span className="inline-flex items-center gap-2 rounded-full border border-[#FCF200]/30 bg-white/5 px-3.5 py-1.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#FCF200]">
                <span className="h-2 w-2 rounded-full bg-[#FCF200]" aria-hidden="true" />
                Libro publicado · Amazon · Edición 2025 · 10 Coautores
              </span>

              <h1 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
                Renuncia, <span className="serif-gold">Somos Recursos Humanos.</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/78 sm:text-lg">
                Más que una guía de gestión del talento: una confesión honesta escrita por 10
                líderes de Recursos Humanos que han transformado organizaciones reales.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  href={MM_DATA.contact.amazonRenunciaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="sheen"
                  size="lg"
                >
                  Comprar en Amazon ↗
                </MagneticButton>
                <MagneticButton
                  onClick={() => addItem("renuncia")}
                  variant="dark-outline"
                  size="lg"
                >
                  Agregar a pedido · $297 MXN
                </MagneticButton>
                <a
                  href="#autores-renuncia"
                  className="px-2 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#FCF200] underline underline-offset-4 hover:text-white"
                >
                  Ver los 10 autores ↓
                </a>
              </div>

              {/* Tira rápida de los 10 autores en el hero */}
              <div className="mt-9 border-t border-white/10 pt-6">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex flex-wrap -space-x-2.5">
                    {RENUNCIA_AUTHORS.map((author) => {
                      const meta = AUTHOR_BADGE_META[author.id];
                      return (
                        <a
                          key={author.id}
                          href={`#autor-${author.id}`}
                          title={`Ir al perfil de ${author.name}`}
                          aria-label={`Ir al perfil de ${author.name}`}
                          className="group relative h-11 w-11 overflow-hidden rounded-full bg-white ring-2 ring-[#070709] transition-transform duration-200 hover:z-20 hover:-translate-y-1 hover:ring-[#FCF200]"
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
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-white/65">
                    10 autores publicados · Haz clic para ir a cada perfil
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="relative flex items-center justify-center rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl sm:p-10">
                <img
                  src="/assets/img/sello-mm.png"
                  alt="Sello oficial de Mentes Maestras Editorial"
                  className="pointer-events-none absolute right-5 top-5 z-20 h-14 w-14 object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.55)] sm:h-16 sm:w-16"
                />
                <motion.img
                  src="/assets/img/book-mockup-renuncia.webp"
                  alt="Ejemplar 3D de Renuncia, Somos Recursos Humanos de Mentes Maestras Editorial"
                  whileHover={prefersReduced ? undefined : { y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="h-auto w-[300px] select-none object-contain drop-shadow-[0_26px_42px_rgba(0,0,0,0.75)] sm:w-[360px]"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. SINOPSIS OFICIAL Y CLAVES DE LA OBRA */}
      <section
        id="sobre-el-libro"
        data-character-pose="reading"
        data-character-theme="light"
        data-character-tip="Leyendo..."
        className="bg-white py-24 text-[#0A0A0E] sm:py-28"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <div className="grid items-start gap-12 lg:grid-cols-[0.88fr_1.12fr]">
            <ScrollReveal>
              <span className="mb-2 inline-flex items-center gap-2 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0E]">
                <span className="h-px w-6 bg-[#0A0A0E]" aria-hidden="true" />
                Sinopsis oficial
              </span>
              <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold leading-tight">
                Los secretos más guardados detrás de Recursos Humanos.
              </h2>

              <blockquote className="mt-6 border-l-2 border-[#0A0A0E] pl-5 text-base font-medium italic leading-relaxed text-[#0A0A0E]">
                «En RH, lo más importante no son los “recursos”, sino las historias, los sueños y
                los desafíos de cada individuo.»
              </blockquote>

              <div className="mt-8 grid grid-cols-2 gap-5 border-t border-black/10 pt-6">
                {RENUNCIA_METRICS.map((item) => (
                  <div key={item.label} className="flex flex-col">
                    <span className="font-display text-2xl font-extrabold tracking-tight text-[#0A0A0E] sm:text-3xl">
                      {item.value}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#43434D]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FCF200]" aria-hidden="true" />
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div className="space-y-5 text-base leading-relaxed text-[#43434D] sm:text-[1.05rem]">
                <p>
                  Atrévete a descubrir los secretos más guardados detrás de las puertas del
                  departamento de Recursos Humanos. Este libro, escrito por{" "}
                  <strong className="text-[#0A0A0E]">10 expertos</strong> que han vivido la
                  realidad de gestionar talento, enfrentar desafíos y transformar organizaciones, es
                  más que una guía: <strong className="text-[#0A0A0E]">es una confesión</strong>.
                </p>
                <p>
                  En cada capítulo, los autores te llevan a explorar los métodos que han
                  revolucionado sus carreras, los aciertos que marcaron un antes y un después y, lo
                  más valioso, los errores que forjaron su aprendizaje. Aquí no encontrarás
                  discursos vacíos ni fórmulas perfectas: es un reflejo honesto de lo que
                  significa trabajar con lo más complejo y valioso que existe: las personas.
                </p>
                <p>
                  Con un enfoque humano, directo y lleno de emociones,{" "}
                  <strong className="text-[#0A0A0E]">RENUNCIA, Somos Recursos Humanos</strong>{" "}
                  revela cómo este campo va mucho más allá de procesos, reglamentos y políticas. Es
                  un recordatorio vivo del propósito detrás de cada área de talento.
                </p>
                <p>
                  Este libro es para ti, que buscas entender el verdadero corazón de las empresas.
                  Para ti, que quieres liderar desde la empatía y el conocimiento. Y para ti, que
                  necesitas inspiración para transformar no solo tu carrera, sino la manera en la
                  que ves el liderazgo y las personas.
                </p>
              </div>
            </ScrollReveal>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {RENUNCIA_HIGHLIGHTS.map((card, idx) => (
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

      {/* 3. GALERÍA INTERACTIVA DE COAUTORES */}
      <section
        data-character-pose="reading"
        data-character-theme="dark"
        data-character-tip="Leyendo..."
        className="border-t border-white/10 bg-[#070709] py-20 text-white"
      >
        <div className="mx-auto max-w-[1440px] px-2 sm:px-5">
          <CoauthorGallery
            theme="dark"
            autoplay={false}
            bookFilter="renuncia"
            showBookTabs={false}
            eyebrow="Riel interactivo · Autores 2025"
            heading="Conoce a los 10 coautores publicados"
            caption="Pasa el cursor por el riel, arrastra una tarjeta o haz clic para voltearla."
          />
        </div>
      </section>

      {/* 4. DOSSIER COMPLETO: LOS 10 AUTORES */}
      <section
        id="autores-renuncia"
        data-character-pose="magnifying"
        data-character-theme="light"
        data-character-tip="Buscando..."
        className="border-t border-black/10 bg-[#F7F7F9] py-24 text-[#0A0A0E] sm:py-28"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="max-w-2xl">
              <span className="mb-2 inline-flex items-center gap-2 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0E]">
                <span className="h-px w-6 bg-[#0A0A0E]" aria-hidden="true" />
                Autores 2025 · Biografías completas
              </span>
              <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold leading-tight">
                Diez voces expertas que dan vida a Renuncia.
              </h2>
              <p className="mt-2.5 text-sm text-[#43434D] sm:text-base">
                Explora la trayectoria completa de cada especialista en Capital Humano y conecta
                directamente con su red profesional.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {RENUNCIA_AUTHORS.map((author, idx) => (
                <a
                  key={author.id}
                  href={`#autor-${author.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 font-mono text-[0.7rem] font-semibold text-[#0A0A0E] transition-colors hover:border-[#0A0A0E] hover:bg-[#FCF200]/25"
                >
                  <span className="text-[#6C6C78]">{String(idx + 1).padStart(2, "0")}</span>
                  <span>{author.name.replace(/\s*\(Dr\. Moño\)/i, "")}</span>
                </a>
              ))}
            </div>
          </ScrollReveal>

          <div className="mt-10 grid gap-7 lg:grid-cols-2">
            {RENUNCIA_AUTHORS.map((author, idx) => {
              const meta = AUTHOR_BADGE_META[author.id];
              const paragraphs = author.fullBio ?? [author.bio];

              return (
                <ScrollReveal key={author.id} delay={(idx % 2) * 0.05}>
                  <article
                    id={`autor-${author.id}`}
                    className="flex h-full scroll-mt-24 flex-col justify-between rounded-3xl border border-black/10 bg-white p-7 shadow-sm transition-all duration-300 hover:border-black/25 hover:shadow-md sm:p-8"
                  >
                    <div>
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-black/10 bg-white sm:h-28 sm:w-28">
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
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#F7F7F9] px-3 py-1 font-mono text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[#0A0A0E]">
                            {String(idx + 1).padStart(2, "0")} / 10 ·{" "}
                            {author.editionYear ?? "Autor 2025"}
                          </span>
                          <h3 className="mt-2.5 font-display text-2xl font-extrabold leading-snug text-[#0A0A0E]">
                            {author.name}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-[#6C6C78] sm:text-sm">
                            {author.role}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#43434D]">
                        {paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-black/10 pt-5">
                      {author.linkedin ? (
                        <MagneticButton
                          href={author.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="primary"
                          size="sm"
                        >
                          Seguir en LinkedIn ↗
                        </MagneticButton>
                      ) : !author.website ? (
                        <MagneticButton
                          href={MM_DATA.contact.amazonRenunciaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="primary"
                          size="sm"
                        >
                          Leer su capítulo en Amazon ↗
                        </MagneticButton>
                      ) : null}

                      {author.website && (
                        <MagneticButton
                          href={author.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="outline"
                          size="sm"
                        >
                          Sitio web ↗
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

      {/* 5. CONSIGUE TU EJEMPLAR & CONVIÉRTETE EN MENTE MAESTRA */}
      <section
        id="adquirir-renuncia"
        data-character-pose="writing"
        data-character-theme="light"
        data-character-tip="Escribiendo..."
        className="border-t border-black/10 bg-white py-24 text-[#0A0A0E] sm:py-28"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <div className="grid gap-7 lg:grid-cols-2">
            <ScrollReveal>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-black/10 bg-[#F7F7F9] p-8 sm:p-10">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#43434D]">
                    Versión impresa y digital · $297 MXN
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-[#0A0A0E] sm:text-3xl">
                    Llévate tu ejemplar físico o pide lotes para tu equipo de RH.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#43434D] sm:text-base">
                    Disponible en Amazon para envío global o mediante pedido directo con Mentes
                    Maestras Editorial para capacitaciones, áreas de Capital Humano y eventos
                    corporativos.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <MagneticButton
                    href={MM_DATA.contact.amazonRenunciaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="md"
                  >
                    Comprar en Amazon ↗
                  </MagneticButton>
                  <MagneticButton
                    onClick={() => addItem("renuncia")}
                    variant="outline"
                    size="md"
                    className="bg-white"
                  >
                    Agregar a mi lista
                  </MagneticButton>
                  <MagneticButton
                    href={waLink(waCorporateMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    size="md"
                    className="bg-white"
                  >
                    Pedidos corporativos WhatsApp ↗
                  </MagneticButton>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-[#070709] p-8 text-white sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(252,242,0,0.16),transparent_68%)] blur-2xl"
                />
                <div className="relative z-10">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#FCF200]">
                    Próximas coautorías
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                    ¿Quieres ser una Mente Maestra?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                    Buscamos mentes excepcionales que inspiren y dejen legado en nuestras próximas
                    colecciones colaborativas. Suma tu capítulo acompañado de nuestro equipo
                    editorial.
                  </p>
                </div>

                <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3">
                  <MagneticButton to="/se-autor" variant="sheen" size="md">
                    Ver las 7 colecciones →
                  </MagneticButton>
                  <MagneticButton to="/diagnostico?preset=coautoria" variant="dark-outline" size="md">
                    Diagnóstico de Autor →
                  </MagneticButton>
                  <Link
                    to="/contacto#canales-y-formularios"
                    className="ml-auto font-mono text-xs font-bold text-[#FCF200] underline underline-offset-4 hover:text-white"
                  >
                    Postulación directa →
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. CIERRE OSCURO UNIFICADO */}
      <section
        data-character-pose="jumping"
        data-character-theme="dark"
        data-character-tip="¡Brincando!"
        className="editorial-grain relative overflow-hidden border-t border-white/10 bg-[#070709] py-24 text-white sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(252,242,0,0.14),transparent_68%)] blur-3xl"
        />
        <div className="container relative z-10 mx-auto max-w-3xl px-5 text-center">
          <ScrollReveal>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#FCF200]">
              Siguiente colección
            </span>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-tight">
              ¿Te imaginas tu nombre en la{" "}
              <span className="serif-gold">próxima portada</span>?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-white/75">
              Explora nuestras colecciones colaborativas abiertas o reserva tu capítulo hoy mismo.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton to="/se-autor" variant="sheen" size="lg">
                Explorar coautorías →
              </MagneticButton>
              <MagneticButton to="/100-mujeres" variant="dark-outline" size="lg">
                100 Mujeres Cambiando el Mundo
              </MagneticButton>
              <MagneticButton
                href={waLink(waNextBookMsg)}
                target="_blank"
                rel="noopener noreferrer"
                variant="dark-outline"
                size="lg"
              >
                WhatsApp ↗
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
