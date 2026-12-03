import { Link } from "react-router-dom";
import { MM_DATA, type FaqItem } from "@/data/editorialData";
import { useCart } from "@/context/CartContext";
import { useCienMujeresModal } from "@/context/CienMujeresModalContext";
import { cn, waLink } from "@/lib/utils";
import { CoauthorGallery } from "@/components/CoauthorGallery";
import { AuthorProfileForm } from "@/components/AuthorProfileForm";
import { FaqSection } from "@/components/FaqSection";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { CanvasCrowdHero } from "@/components/ui/canvas-crowd-hero";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const COAUTHOR_NOTCHED_CARDS = [
  {
    badge: "01 · Autoridad Compartida",
    title: "Publica acompañado de referentes de tu industria",
    description:
      "Eleva tu marca personal compartiendo portada, narrativa y prestigio editorial junto a especialistas y líderes consolidados.",
    image: "/assets/img/cm-organic-wave.jpg",
    imageAlt: "Grupo de líderes conversando con ejemplares impresos en sesión editorial",
    tags: ["Coautoría", "Prestigio"],
    href: "#colecciones",
  },
  {
    badge: "02 · Inversión Inteligente",
    title: "Menor inversión inicial y calendario ágil",
    description:
      "Divide los costos de producción editorial sin sacrificar corrección de estilo, diseño profesional ni publicación bajo nuestro sello.",
    image: "/assets/img/impact-consulting.jpg",
    imageAlt: "Escritorio editorial minimalista con libro de pasta dura y pluma",
    tags: ["8–12 semanas", "Acompañamiento"],
    href: "#postulacion-coautor",
  },
  {
    badge: "03 · Alcance Colectivo",
    title: "Lanzamiento multiplicado por toda la red",
    description:
      "Cuando cada coautor comparte la obra con su audiencia y clientes, tu capítulo llega a nuevas mesas directivas y escenarios.",
    image: "/assets/img/cm-authority-stage.jpg",
    imageAlt: "Autor en escenario presentando libro frente a audiencia",
    tags: ["Amazon", "Visibilidad"],
    href: "#caso-renuncia",
  },
] as const;

const COAUTHOR_METRICS = [
  { value: 7, suffix: "", label: "Colecciones temáticas activas" },
  { value: 19, suffix: "", label: "Coautores publicados" },
  { value: 12, suffix: " sem.", label: "Ruta referencial estimada" },
  { value: 360, suffix: "°", label: "Edición a lanzamiento" },
];

const COAUTHOR_FAQS: FaqItem[] = [
  {
    q: "¿Necesito haber escrito antes o tener ya redactado mi capítulo?",
    a: "No es requisito previo. Nuestro equipo te entrega la estructura metodológica de tu capítulo, te guía en el enfoque narrativo y realiza la corrección ortotipográfica y de estilo para conservar intacta tu voz profesional.",
  },
  {
    q: "¿Qué incluye exactamente participar como coautor en una colección?",
    a: "Incluye 10 sesiones grupales y 3 sesiones individuales (1 a 1), diseño y corrección editorial integral, registro ISBN oficial, 1 ejemplar físico incluido con acceso a precio de autor mucho más económico para lotes adicionales, publicación en Amazon bajo Mentes Maestras Editorial y materiales de lanzamiento.",
  },
  {
    q: "¿El libro se registra con ISBN, cuántos ejemplares recibo y cuántas palabras o páginas escribo?",
    a: "Sí: cada libro se registra con ISBN oficial. Tu inscripción incluye 1 ejemplar físico impreso y el beneficio de comprar más ejemplares a precio preferencial de autor mucho más barato para tus conferencias, clientes o eventos. La extensión de tu participación depende del número de coautores de cada obra y va desde 2,000 hasta 20,000 palabras, acompañada de 10 sesiones grupales y 3 sesiones 1 a 1.",
  },
  {
    q: "¿Cuánto tiempo toma publicar un libro colaborativo?",
    a: "Manejamos una ruta referencial estimada de 8 a 12 semanas una vez cerrado el grupo de coautores, sujeta a entregas individuales, validaciones y revisiones de plataformas externas. Asimismo, Mentes Maestras Editorial puede ajustar o reenfocar el título o temática colectiva si resulta conveniente para fortalecer la obra sin afectar la estructura acordada (ver /terminos).",
  },
  {
    q: "¿Conservo mis derechos de autor y cómo funciona la comercialización?",
    a: "Conservas el 100% de tus derechos morales sobre tu capítulo conforme a la LFDA. Mentes Maestras Editorial ejerce en exclusiva la comercialización digital y física bajo nuestro sello, con participación proporcional vinculada a las ventas promovidas por cada coautor y tarifas preferenciales para adquirir ejemplares impresos.",
  },
  {
    q: "¿Cómo funcionan los pagos y la política de no reembolso?",
    a: "Una vez formalizada tu inscripción a la colección no existen devoluciones totales ni parciales, ya que desde el inicio se asigna lugar editorial, recursos de edición y agenda de producción del libro colectivo. Consulta el detalle completo en /reembolsos y /terminos.",
  },
  {
    q: "¿Cuándo conviene un libro colaborativo frente al Sello Editorial individual?",
    a: "La coautoría te permite validar tu autoridad escrita en menor tiempo, con menor inversión inicial y respaldo grupal de difusión. Cuando busques desarrollar una obra 100% propia con metodología extensa, el camino ideal es /sello-editorial.",
  },
];

export function SeAutorPage() {
  const { openModal } = useCienMujeresModal();
  const { addItem } = useCart();

  const waMessage =
    "Hola Mentes Maestras Editorial, quiero conocer la disponibilidad e inversión para sumarme como coautor a una colección colaborativa.";

  return (
    <>
      {/* 1. HERO CANVAS CROWD (ESTILO EDITORIAL MINIMALISTA MENTES MAESTRAS) */}
      <CanvasCrowdHero
        characterPose="writing"
        characterTheme="light"
        characterTip="Escribiendo..."
        className="min-h-[760px] sm:min-h-[820px] lg:min-h-[860px]"
      >
        <div className="container mx-auto flex max-w-4xl flex-col items-center px-5 text-center">
          <nav
            className="mb-4 flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-[#43434D]"
            aria-label="Ruta de navegación"
          >
            <Link to="/" className="hover:text-[#0A0A0E]">
              Inicio
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#0A0A0E]">Sé Coautor</span>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/90 px-4 py-1.5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[#0A0A0E] shadow-sm">
            <span
              className="h-2 w-2 rounded-full bg-[#FCF200] ring-1 ring-[#0A0A0E]/20"
              aria-hidden="true"
            />
            Libros Colaborativos · 7 colecciones activas
          </span>

          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#0A0A0E]">
            Publica tu capítulo acompañado de{" "}
            <span className="font-normal italic text-[#43434D]">líderes de tu industria.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#43434D] sm:text-lg">
            Ser parte de un libro colaborativo te permite validar tu marca personal en menos tiempo,
            compartir costos de producción y multiplicar el alcance gracias al impulso conjunto de
            todos los coautores.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <MagneticButton href="#colecciones" variant="primary" size="lg">
              Ver las 7 colecciones ↓
            </MagneticButton>
            <MagneticButton
              href="#postulacion-coautor"
              variant="outline"
              size="lg"
              className="border-[#0A0A0E] bg-white text-[#0A0A0E] shadow-sm hover:bg-[#F3F3F5]"
            >
              Postularme a una coautoría →
            </MagneticButton>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold text-[#43434D] backdrop-blur-sm">
            <Link
              to="/sello-editorial"
              className="font-bold text-[#0A0A0E] underline underline-offset-4 hover:text-[#43434D]"
            >
              ¿Prefieres un libro individual? →
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/100-mujeres"
              className="font-bold text-[#0A0A0E] underline underline-offset-4 hover:text-[#43434D]"
            >
              Ver 100 Mujeres →
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/diagnostico?preset=coautoria"
              className="font-bold text-[#0A0A0E] underline underline-offset-4 hover:text-[#43434D]"
            >
              Diagnóstico en 60 s ↗
            </Link>
          </div>
        </div>
      </CanvasCrowdHero>

      {/* 2. SECCIÓN MINIMALISTA CON TARJETAS CÓNCAVAS */}
      <section
        data-character-pose="magnifying"
        data-character-theme="light"
        data-character-tip="Buscando..."
        className="bg-white py-24 text-[#0A0A0E] sm:py-28"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="mb-2 inline-flex items-center gap-2 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0E]">
                  <span className="h-px w-6 bg-[#0A0A0E]" aria-hidden="true" />
                  Por qué publicar en coautoría
                </span>
                <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold leading-tight">
                  Autoridad literaria compartida, diseñada para acelerar resultados.
                </h2>
                <p className="mt-2.5 text-sm text-[#43434D] sm:text-base">
                  Una puerta de entrada estratégica para posicionar tu nombre en Amazon y eventos
                  con respaldo editorial completo.
                </p>
              </div>

              <MagneticButton to="/diagnostico?preset=coautoria" variant="outline" size="sm">
                Hacer diagnóstico en 60 s →
              </MagneticButton>
            </div>
          </ScrollReveal>

          <div className="grid gap-8 md:grid-cols-3">
            {COAUTHOR_NOTCHED_CARDS.map((card, idx) => (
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

          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-black/10 pt-8 sm:grid-cols-4">
            {COAUTHOR_METRICS.map((st) => (
              <div key={st.label} className="flex flex-col">
                <div className="font-display text-3xl font-extrabold tracking-tight text-[#0A0A0E] sm:text-4xl">
                  <AnimatedCounter value={st.value} suffix={st.suffix} />
                </div>
                <span className="mt-1.5 inline-flex items-center gap-2 text-xs font-medium text-[#43434D] sm:text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FCF200]" aria-hidden="true" />
                  {st.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ALIANZA INSIGNIA: 100 MUJERES CAMBIANDO EL MUNDO (OBSIDIANA Y ORO) */}
      <section
        data-character-pose="idea"
        data-character-theme="dark"
        data-character-tip="Pensando..."
        className="border-t border-white/10 bg-[#070709] py-24 text-white sm:py-28"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#0D0D12] p-7 shadow-2xl sm:p-11">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(212,175,55,0.14),transparent_55%)]"
              />

              <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3.5 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#E5C45E]">
                    Proyecto insignia · En alianza con Chingonas y Poderosas
                  </span>
                  <h2 className="mt-4 font-display text-[clamp(1.85rem,3.3vw,2.65rem)] font-extrabold leading-tight text-white">
                    100 Mujeres Cambiando el Mundo
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                    Una iniciativa creada junto a la comunidad{" "}
                    <strong className="text-white">Chingonas y Poderosas</strong> para proyectar
                    historias reales de fuerza, resiliencia y liderazgo femenino en una obra
                    colectiva de alcance internacional.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                    Con una inversión colaborativa accesible frente a un libro individual, colocas
                    tu nombre junto a mujeres extraordinarias y construyes un activo de marca
                    personal duradero.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <MagneticButton to="/100-mujeres" variant="luxury-gold" size="md">
                      Ver página especial →
                    </MagneticButton>
                    <MagneticButton onClick={openModal} variant="dark-outline" size="md">
                      Postularme ahora →
                    </MagneticButton>
                    <MagneticButton
                      href={MM_DATA.collaborativeBooks[0].pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="dark-outline"
                      size="md"
                    >
                      Ficha PDF ↗
                    </MagneticButton>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center rounded-3xl border border-[#D4AF37]/25 bg-white/[0.03] p-6 sm:p-8">
                  <img
                    src="/assets/img/covers/100-mujeres.webp"
                    alt="Portada oficial de 100 Mujeres Cambiando el Mundo"
                    loading="lazy"
                    className="w-48 rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.75)] ring-1 ring-[#D4AF37]/30 sm:w-56"
                  />
                  <span className="mt-5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#E5C45E]">
                    Convocatoria abierta · Edición insignia
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. LAS 7 COLECCIONES TEMÁTICAS */}
      <section
        id="colecciones"
        data-character-pose="writing"
        data-character-theme="light"
        data-character-tip="Escribiendo..."
        className="border-t border-black/10 bg-[#F7F7F9] py-24 text-[#0A0A0E] sm:py-28"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="mb-2 inline-flex items-center gap-2 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0E]">
                  <span className="h-px w-6 bg-[#0A0A0E]" aria-hidden="true" />
                  7 Colecciones Temáticas
                </span>
                <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold leading-tight">
                  Elige el libro que mejor represente tu experiencia.
                </h2>
                <p className="mt-2.5 text-sm text-[#43434D] sm:text-base">
                  Descarga el PDF informativo de cada colección o postúlate directamente para
                  recibir fechas, disponibilidad y guía de estructura para tu capítulo.
                </p>
              </div>

              <a
                href="#postulacion-coautor"
                className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0A0A0E] underline underline-offset-4 hover:text-[#43434D]"
              >
                Ir al formulario de coautoría ↓
              </a>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MM_DATA.collaborativeBooks.map((item, idx) => {
              const isCienMujeres = item.id === "100-mujeres";
              return (
                <ScrollReveal key={item.id} delay={idx * 0.04}>
                  <article
                    className={cn(
                      "flex h-full flex-col justify-between rounded-3xl border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md",
                      isCienMujeres
                        ? "border-[#D4AF37]/45 hover:border-[#D4AF37]"
                        : "border-black/10 hover:border-black/25",
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs font-bold text-[#6C6C78]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "rounded-full border px-3 py-1 font-mono text-[0.64rem] font-bold uppercase tracking-wider",
                            isCienMujeres
                              ? "border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#8F6510]"
                              : "border-black/10 bg-[#F7F7F9] text-[#0A0A0E]",
                          )}
                        >
                          {item.tag}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#0A0A0E]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#43434D]">
                        {item.summary}
                      </p>
                      <p className="mt-4 text-xs leading-relaxed text-[#6C6C78]">
                        <strong className="text-[#0A0A0E]">Ideal para:</strong> {item.audience}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-black/10 pt-5">
                      {isCienMujeres ? (
                        <>
                          <MagneticButton onClick={openModal} variant="luxury-gold" size="sm">
                            Postularme →
                          </MagneticButton>
                          <MagneticButton to="/100-mujeres" variant="primary" size="sm">
                            Ver landing →
                          </MagneticButton>
                          <a
                            href={item.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-auto font-mono text-[0.72rem] font-bold text-[#0A0A0E] underline underline-offset-4 hover:text-[#43434D]"
                          >
                            Ficha PDF ↗
                          </a>
                        </>
                      ) : (
                        <>
                          <MagneticButton
                            to={`/diagnostico?preset=coautoria&book=${item.id}`}
                            variant="primary"
                            size="sm"
                          >
                            Postularme →
                          </MagneticButton>
                          <MagneticButton
                            href={item.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="outline"
                            size="sm"
                          >
                            Ficha PDF ↗
                          </MagneticButton>
                        </>
                      )}
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CASO REAL PUBLICADO: RENUNCIA, SOMOS RECURSOS HUMANOS */}
      <section
        id="caso-renuncia"
        data-character-pose="reading"
        data-character-theme="dark"
        data-character-tip="Leyendo..."
        className="border-t border-white/10 bg-[#070709] py-24 text-white sm:py-28"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="grid items-center gap-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-10 lg:grid-cols-[230px_1fr]">
              <img
                src="/assets/img/covers/renuncia.webp"
                alt="Portada de Renuncia, Somos Recursos Humanos"
                loading="lazy"
                className="mx-auto w-52 rounded-2xl border border-white/15 shadow-2xl lg:w-full"
              />
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#FCF200]">
                  <span className="h-px w-6 bg-[#FCF200]" aria-hidden="true" />
                  Caso real publicado · Amazon
                </span>
                <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.7rem)] font-extrabold">
                  Renuncia, Somos Recursos Humanos
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                  Diez líderes de Capital Humano de industrias automotriz, manufacturera y
                  consultoría se unieron bajo nuestro sello para publicar una confesión humana y
                  directa sobre gestión de talento.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <MagneticButton to="/renuncia" variant="sheen">
                    Ver página del libro y 10 autores →
                  </MagneticButton>
                  <MagneticButton
                    href={MM_DATA.contact.amazonRenunciaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="dark-outline"
                  >
                    Ver en Amazon ↗
                  </MagneticButton>
                  <MagneticButton to="/diagnostico?preset=coautoria" variant="dark-outline">
                    Evaluar mi coautoría →
                  </MagneticButton>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="mt-14">
            <h3 className="font-display text-xl font-bold text-white">
              Los 10 coautores de Renuncia
            </h3>
            <p className="mt-1 text-sm text-white/65">
              Pasa el cursor por el riel, arrastra un gafete o haz clic para voltearlo y leer su
              biografía y LinkedIn.
            </p>
            <div className="mt-6">
              <CoauthorGallery
                theme="dark"
                autoplay={false}
                bookFilter="renuncia"
                showBookTabs={false}
                caption="Pasa el cursor por el riel, arrastra un gafete o haz clic para voltearlo y ver su biografía y LinkedIn."
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5B. CASO REAL PUBLICADO: ¡FRACASA! PORQUE EL ÉXITO COMIENZA CON UN TROPIEZO */}
      <section
        id="caso-fracasa"
        data-character-pose="reading"
        data-character-theme="dark"
        data-character-tip="Leyendo..."
        className="border-t border-white/10 bg-[#070709] py-24 text-white sm:py-28"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="grid items-center gap-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-10 lg:grid-cols-[230px_1fr]">
              <img
                src="/assets/img/covers/fracasa.webp"
                alt="Portada de ¡Fracasa! Porque el éxito comienza con un tropiezo"
                loading="lazy"
                className="mx-auto w-52 rounded-2xl border border-white/15 shadow-2xl lg:w-full"
              />
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#FCF200]">
                  <span className="h-px w-6 bg-[#FCF200]" aria-hidden="true" />
                  Caso real publicado · Edición 2025 · 291 páginas
                </span>
                <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.7rem)] font-extrabold">
                  ¡Fracasa! Porque el éxito comienza con un tropiezo
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                  Diez mentes maestras comparten tropiezos reales y herramientas aplicables de
                  mentalidad, finanzas, resiliencia, Design Thinking, validación MVP, imagen y
                  marca personal.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <MagneticButton to="/fracasa" variant="sheen">
                    Ver página del libro y 10 autores →
                  </MagneticButton>
                  <MagneticButton onClick={() => addItem("fracasa")} variant="dark-outline">
                    Agregar al pedido ($407 MXN)
                  </MagneticButton>
                  <MagneticButton to="/diagnostico?preset=coautoria" variant="dark-outline">
                    Evaluar mi coautoría →
                  </MagneticButton>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="mt-14">
            <h3 className="font-display text-xl font-bold text-white">
              Los 10 coautores de ¡Fracasa!
            </h3>
            <p className="mt-1 text-sm text-white/65">
              Pasa el cursor por el riel, arrastra un gafete o haz clic para voltearlo y ver su
              capítulo y semblanza.
            </p>
            <div className="mt-6">
              <CoauthorGallery
                theme="dark"
                autoplay={false}
                bookFilter="fracasa"
                showBookTabs={false}
                caption="Pasa el cursor por el riel, arrastra un gafete o haz clic para voltearlo y ver su capítulo y semblanza."
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. FORMULARIO PERFILAMIENTO DIRECTO DE COAUTORÍA */}
      <section
        id="postulacion-coautor"
        data-character-pose="writing"
        data-character-theme="light"
        data-character-tip="Escribiendo..."
        className="border-t border-black/10 bg-white py-24 text-[#0A0A0E] sm:py-28"
      >
        <div className="container mx-auto max-w-4xl px-5">
          <ScrollReveal>
            <div className="mb-8 max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#43434D]">
                <span className="h-px w-6 bg-[#0A0A0E]" aria-hidden="true" />
                Postulación directa
              </span>
              <h2 className="mt-2.5 font-display text-[clamp(1.85rem,3.4vw,2.7rem)] font-extrabold">
                Aparta tu espacio en la próxima edición.
              </h2>
              <p className="mt-2 text-sm text-[#43434D] sm:text-base">
                Indícanos la colección que te interesa o cuéntanos tu especialidad para asignarte
                la mesa editorial adecuada.
              </p>
            </div>
          </ScrollReveal>

          <AuthorProfileForm defaultRoute="Coautoría colaborativa" />
        </div>
      </section>

      {/* 7. PREGUNTAS FRECUENTES DE COAUTORÍA */}
      <FaqSection
        id="preguntas-coautoria"
        eyebrow="Preguntas frecuentes · Coautoría"
        heading="Dudas clave antes de sumar tu capítulo."
        subtitle="Claridad total sobre acompañamiento editorial, tiempos estimados, comercialización y derechos de autor."
        items={COAUTHOR_FAQS}
      />

      {/* 8. CIERRE OSCURO UNIFICADO */}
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
              Próximo paso
            </span>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-tight">
              Tu capítulo puede estar en la <span className="serif-gold">próxima edición</span>.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-white/75">
              Responde el diagnóstico seleccionando tu área temática o solicita disponibilidad
              directamente por WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton to="/diagnostico?preset=coautoria" variant="sheen" size="lg">
                Postularme en el Diagnóstico →
              </MagneticButton>
              <MagneticButton to="/sello-editorial" variant="dark-outline" size="lg">
                ¿Prefieres un libro solo tuyo?
              </MagneticButton>
              <MagneticButton
                href={waLink(waMessage)}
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
