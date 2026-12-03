import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ShieldCheck, X } from "lucide-react";
import { MM_DATA, type FaqItem } from "@/data/editorialData";
import { waLink } from "@/lib/utils";
import { AuthorProfileForm } from "@/components/AuthorProfileForm";
import { FaqSection } from "@/components/FaqSection";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { VolumetricStudio } from "@/components/ui/volumetric-studio";

const SELLO_NOTCHED_CARDS = [
  {
    badge: "01 · Oficio Editorial",
    title: "Informe de lectura y corrección de estilo",
    description:
      "Evaluamos estructura, ritmo y claridad narrativa y ejecutamos corrección ortotipográfica profesional sin diluir tu voz.",
    image: "/assets/img/sello-craft.webp",
    imageAlt: "Libro abierto de papel algodón con encuadernación artesanal en lino negro",
    tags: ["Corrección", "Estructura"],
    href: "#metodo-fases",
  },
  {
    badge: "02 · Objeto Editorial",
    title: "Diseño de portada y maquetación profesional",
    description:
      "Transformamos tu manuscrito en un libro competitivo en librerías físicas y Amazon, con tipografía limpia y portada estratégica.",
    image: "/assets/img/book-mockup-individual.webp",
    imageAlt: "Libro individual de pasta dura con acabados editoriales del sello Mentes Maestras",
    tags: ["Portada", "Maquetación"],
    href: "#metodo-fases",
  },
  {
    badge: "03 · Posicionamiento",
    title: "Estrategia de lanzamiento y autoridad",
    description:
      "Convertimos la salida de tu obra en una plataforma para conferencias, consultoría premium, medios y entrevistas.",
    image: "/assets/img/impact-stage.jpg",
    imageAlt: "Autor conferencista sosteniendo su libro bajo iluminación escénica",
    tags: ["Amazon", "Lanzamiento"],
    href: "#perfil-autor-sello",
  },
] as const;

const SELLO_METRICS = [
  { value: 5, suffix: "", label: "Fases acompañadas" },
  { value: 16, suffix: "", label: "Semanas estimadas de ruta" },
  { value: 100, suffix: "%", label: "Derechos morales del autor" },
  { value: 360, suffix: "°", label: "Edición a lanzamiento" },
];

const DIY_FRICTION = [
  "Años bloqueado frente a la hoja en blanco sin un índice que conecte con tu marca personal.",
  "Errores ortotipográficos o maquetación amateur que restan credibilidad frente a clientes corporativos.",
  "Portadas genéricas que no compiten en Amazon ni despiertan interés en organizadores de eventos.",
  "Cargar sola con decisiones técnicas, plataformas de impresión y un lanzamiento silencioso.",
];

const SELLO_ADVANTAGES = [
  "Arquitectura de marca personal y mapa por capítulos antes de redactar la primera cuartilla.",
  "Informe de lectura, corrección profesional y maquetación limpia lista para digital e impresión.",
  "Diseño de portada pensado para destacar tanto en Amazon como sobre una mesa directiva.",
  "Acompañamiento paso a paso en 5 fases claras con certeza firme de que tu obra se materializa.",
];

const SELLO_FAQS: FaqItem[] = [
  {
    q: "¿Puedo iniciar en el Sello Editorial si solo tengo la idea de mi libro?",
    a: "Sí. Si aún no redactas tu manuscrito, iniciamos en la Fase 01 diseñando el lector ideal, tu promesa diferenciadora y el índice maestro por capítulos para que escribas con método sin estancamientos.",
  },
  {
    q: "¿Cuánto tiempo toma publicar un libro individual bajo el Sello Editorial?",
    a: "Nuestro calendario referencial estimado es de 3 a 5 meses (alrededor de 16 semanas entre las 5 fases), sujeto al punto en que se encuentra tu manuscrito, la agilidad en tus entregas/aprobaciones y tiempos de plataformas externas, con la certeza de que tu libro se producirá y publicará.",
  },
  {
    q: "¿Qué entregan exactamente al concluir las 5 fases?",
    a: "Recibes 10 sesiones grupales y 3 sesiones individuales (1 a 1), informe de lectura, corrección ortotipográfica y de estilo, diseño de portada, maquetación interior, registro ISBN oficial, 1 ejemplar físico incluido con acceso a precio preferencial de autor mucho más económico para más copias, publicación en Amazon y hoja de ruta de lanzamiento.",
  },
  {
    q: "¿Cuenta con registro ISBN, cuántos ejemplares incluye y cuál es la extensión en palabras?",
    a: "Sí, cada libro publicado se registra con ISBN oficial e incluye 1 ejemplar físico de autor, además de precio preferencial de autor mucho más económico para adquirir lotes adicionales. El acompañamiento contempla 10 sesiones grupales y 3 sesiones individuales (1 a 1), y la extensión total se adapta desde 2,000 hasta 20,000 palabras según la estructura de autores y profundidad del proyecto.",
  },
  {
    q: "¿Conservo mis derechos de autor y quién comercializa la obra?",
    a: "Conservas el 100% de tus derechos morales como autor conforme a la LFDA. Mentes Maestras Editorial ejerce en exclusiva la comercialización en línea y en formato físico bajo nuestro sello, y tú puedes adquirir lotes impresos a tarifa preferencial de autor para tus conferencias o clientes.",
  },
  {
    q: "¿Cómo funcionan los pagos y la política de no reembolso?",
    a: "Desde la primera sesión informativa y en nuestra web se especifica que no existe posibilidad de reembolso total ni parcial una vez confirmado tu programa, ya que desde el día uno se asigna equipo editorial y acceso metodológico. Consulta todos los detalles en /reembolsos y /terminos.",
  },
  {
    q: "¿Cuál es la diferencia frente a participar en un libro colaborativo?",
    a: "En el Sello Editorial desarrollas un volumen completo 100% propio en torno a tu metodología y voz. Si prefieres validar antes tu presencia escrita con un capítulo de alto impacto y menor inversión inicial, puedes revisar las 7 colecciones activas en /se-autor.",
  },
];

export function SelloEditorialPage() {
  const [activePhaseId, setActivePhaseId] = useState(MM_DATA.selloPhases[0].id);
  const prefersReduced = useReducedMotion();

  const currentPhase =
    MM_DATA.selloPhases.find((p) => p.id === activePhaseId) ?? MM_DATA.selloPhases[0];
  const waMessage =
    "Hola Mentes Maestras Editorial, quiero evaluar mi proyecto para publicar mi libro individual bajo el Sello Editorial.";

  return (
    <>
      {/* 1. HERO ESTUDIO VOLUMÉTRICO ADAPTADO A MENTES MAESTRAS */}
      <VolumetricStudio
        className="flex min-h-[680px] items-center border-b border-white/[0.08] py-24 sm:min-h-[760px] sm:py-28"
      >
        <div className="container mx-auto flex max-w-4xl flex-col items-center px-5 pt-10 text-center sm:pt-14">
          <nav
            className="pointer-events-auto mb-5 flex items-center justify-center gap-2 font-mono text-xs text-[#ABA69D]"
            aria-label="Ruta de navegación"
          >
            <Link to="/" className="hover:text-[#FCF200]">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#F3F1EC]">Sello Editorial</span>
          </nav>

          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#FCF200]">
            <span className="h-px w-5 bg-[#FCF200]" aria-hidden="true" />
            Sello Editorial Integral · Publica tu libro propio
          </span>

          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.35rem,5.2vw,4.15rem)] font-medium leading-[1.04] tracking-[-0.025em] text-[#F3F1EC]">
            Tu libro propio, con rigor de sello editorial
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#ABA69D] sm:text-lg">
            Trabajamos de forma integral desde el primer boceto e índice hasta la corrección,
            diseño, distribución en Amazon y lanzamiento estratégico para posicionar tu marca
            personal.
          </p>

          <div className="pointer-events-auto mt-8 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton href="#perfil-autor-sello" variant="gold" size="lg">
              Evaluar mi proyecto editorial →
            </MagneticButton>
            <MagneticButton href="#metodo-fases" variant="dark-outline" size="lg">
              Explorar las 5 fases ↓
            </MagneticButton>
          </div>

          <div className="pointer-events-auto mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-xs text-[#ABA69D]">
            <span>5 fases acompañadas</span>
            <span>·</span>
            <span>Corrección y diseño profesional</span>
            <span>·</span>
            <span>Derechos morales 100% tuyos</span>
            <span>·</span>
            <Link
              to="/diagnostico?preset=borrador"
              className="font-medium text-[#FCF200] underline underline-offset-4 hover:text-[#F3F1EC]"
            >
              Diagnóstico en 60 s ↗
            </Link>
          </div>
        </div>
      </VolumetricStudio>

      {/* 2. SECCIÓN MINIMALISTA CON TARJETAS CÓNCAVAS */}
      <section className="bg-white py-20 text-[#161513] sm:py-24">
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="mb-2 inline-flex items-center gap-2.5 font-mono text-xs font-medium text-[#736E66]">
                  <span className="h-px w-5 bg-[#161513]/25" aria-hidden="true" />
                  Estándar del Sello Editorial
                </span>
                <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-medium leading-[1.08]">
                  Criterios de excelencia desde el manuscrito hasta el escenario
                </h2>
                <p className="mt-2.5 text-sm text-[#55514B] sm:text-base">
                  Cada volumen publicado bajo Mentes Maestras Editorial integra oficio literario,
                  acabado cuidado y estrategia comercial.
                </p>
              </div>

              <MagneticButton to="/diagnostico?preset=borrador" variant="outline" size="sm">
                Hacer diagnóstico en 60 s →
              </MagneticButton>
            </div>
          </ScrollReveal>

          <div className="grid gap-8 md:grid-cols-3">
            {SELLO_NOTCHED_CARDS.map((card, idx) => (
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

          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-black/[0.08] pt-8 sm:grid-cols-4">
            {SELLO_METRICS.map((st) => (
              <div key={st.label} className="flex flex-col border-l border-black/[0.08] pl-4">
                <div className="font-mono text-3xl font-medium tabular-nums tracking-[-0.02em] text-[#161513] sm:text-4xl">
                  <AnimatedCounter value={st.value} suffix={st.suffix} />
                </div>
                <span className="mt-1.5 text-xs text-[#55514B] sm:text-sm">
                  {st.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EL MÉTODO INTEGRAL EN 5 FASES INTERACTIVO */}
      <section
        id="metodo-fases"
        className="border-t border-white/[0.08] bg-[#0C0B0A] py-20 text-[#F3F1EC] sm:py-24"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[#FCF200]">
                  <span className="h-px w-5 bg-[#FCF200]" aria-hidden="true" />
                  Proceso paso a paso
                </span>
                <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium">
                  ¿Qué incluye publicar bajo el Sello Mentes Maestras?
                </h2>
                <p className="mt-2.5 text-sm text-[#ABA69D] sm:text-base">
                  Selecciona cada fase para conocer la duración estimada y los entregables
                  concretos de nuestro equipo editorial.
                </p>
              </div>
              <img
                src="/assets/img/sello-mm.png"
                alt="Emblema oficial del Sello Mentes Maestras Editorial"
                className="h-16 w-16 shrink-0 object-contain"
              />
            </div>
          </ScrollReveal>

          <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="space-y-2.5" role="tablist" aria-label="Fases del proceso editorial">
              {MM_DATA.selloPhases.map((phase) => {
                const active = phase.id === currentPhase.id;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActivePhaseId(phase.id)}
                    className={`w-full rounded-xl border p-5 text-left transition-colors duration-150 ${
                      active
                        ? "border-[#FCF200]/65 bg-[#171615] text-[#F3F1EC]"
                        : "border-white/[0.08] bg-[#141311] text-[#ABA69D] hover:border-white/[0.2]"
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-medium ${
                        active ? "text-[#FCF200]" : "text-[#7D7870]"
                      }`}
                    >
                      Fase {phase.code} · {phase.duration}
                    </span>
                    <strong className="mt-1 block font-sans text-base font-medium text-[#F3F1EC]">
                      {phase.title}
                    </strong>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#171615] p-7 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPhase.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="inline-block rounded-md border border-[#FCF200]/40 bg-[#FCF200]/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#FCF200]">
                    Fase {currentPhase.code} · {currentPhase.duration}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-medium text-[#F3F1EC]">
                    {currentPhase.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#ABA69D] sm:text-base">
                    {currentPhase.summary}
                  </p>
                  <h4 className="mt-7 font-mono text-xs text-[#7D7870]">
                    Entregables concretos
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#F3F1EC]">
                    {currentPhase.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#0C0B0A] p-3.5"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.5] text-[#FCF200]" aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 border-t border-white/[0.08] pt-5">
                    <MagneticButton href="#perfil-autor-sello" variant="gold" size="sm">
                      Solicitar valoración de esta ruta →
                    </MagneticButton>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 4. AUTOPUBLICACIÓN IMPROVISADA VS. SELLO EDITORIAL INTEGRAL */}
      <section className="bg-white py-20 text-[#161513] sm:py-24">
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mb-12 max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#736E66]">
                <span className="h-px w-5 bg-[#161513]/25" aria-hidden="true" />
                Comparativa de ejecución
              </span>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium">
                La diferencia entre subir un archivo y publicar una obra con respaldo
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-black/[0.08] bg-[#F7F5F0] p-7 sm:p-9">
              <span className="inline-flex items-center rounded-md border border-black/[0.1] bg-white px-2.5 py-0.5 font-mono text-xs text-[#55514B]">
                Autopublicación improvisada
              </span>
              <h3 className="mt-4 font-sans text-xl font-medium text-[#161513]">
                Sin dirección editorial ni posicionamiento
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#55514B]">
                {DIY_FRICTION.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <X className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.5] text-[#736E66]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0C0B0A] p-7 text-[#F3F1EC] sm:p-9">
              <div>
                <span className="inline-flex items-center gap-2 rounded-md border border-white/[0.12] bg-white/[0.05] px-2.5 py-0.5 font-mono text-xs text-[#FCF200]">
                  Sello Editorial Integral
                </span>
                <h3 className="mt-4 font-sans text-xl font-medium text-[#F3F1EC]">
                  Libro diseñado para impulsar tu autoridad y marca personal
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-[#ABA69D]">
                  {SELLO_ADVANTAGES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.5] text-[#FCF200]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#171615] p-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.5] text-[#FCF200]"
                      aria-hidden="true"
                    />
                    <p className="text-xs leading-relaxed text-[#ABA69D]">
                      Tu obra se edita y publica con total certeza operativa. Revisa los alcances
                      en{" "}
                      <Link to="/terminos" className="text-[#FCF200] underline underline-offset-2">
                        Términos y Condiciones
                      </Link>{" "}
                      y{" "}
                      <Link
                        to="/reembolsos"
                        className="text-[#FCF200] underline underline-offset-2"
                      >
                        Política de No Reembolso
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <MagneticButton href="#perfil-autor-sello" variant="gold" size="md" className="w-full">
                  Evaluar mi manuscrito o idea →
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CURADURÍA DE AUTORES: 3 PUNTOS DE PARTIDA */}
      <section className="border-t border-black/[0.08] bg-[#F7F5F0] py-20 text-[#161513] sm:py-24">
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mb-12 max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#736E66]">
                <span className="h-px w-5 bg-[#161513]/25" aria-hidden="true" />
                ¿A quién ayudamos?
              </span>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-medium">
                Tres puntos de partida, un acompañamiento a tu medida
              </h2>
              <p className="mt-2.5 text-base text-[#55514B]">
                No importa si estás frente a la hoja en blanco o si ya terminaste tu borrador;
                ajustamos la ruta a tu momento real.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-3">
            <ScrollReveal>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-7">
                <div>
                  <span className="font-mono text-xs text-[#736E66]">
                    Perfil 01
                  </span>
                  <h3 className="mt-2.5 font-sans text-xl font-medium text-[#161513]">
                    Nuevos Escritores y Expertos
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#55514B]">
                    Tienes años de experiencia práctica en tu industria, pero necesitas método para
                    ordenar capítulos y sostener el ritmo hasta el borrador final.
                  </p>
                </div>
                <MagneticButton
                  to="/diagnostico?preset=idea"
                  variant="primary"
                  size="sm"
                  className="mt-7 w-full"
                >
                  Empezar desde cero →
                </MagneticButton>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.06}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0C0B0A] p-7 text-[#F3F1EC]">
                <div>
                  <span className="font-mono text-xs text-[#FCF200]">
                    Perfil 02
                  </span>
                  <h3 className="mt-2.5 font-sans text-xl font-medium text-[#F3F1EC]">
                    Autores con Trayectoria
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#ABA69D]">
                    Ya cuentas con un manuscrito terminado o títulos anteriores y buscas informe de
                    lectura, corrección experta, mejor portada y estrategia comercial.
                  </p>
                </div>
                <MagneticButton
                  to="/diagnostico?preset=borrador"
                  variant="gold"
                  size="sm"
                  className="mt-7 w-full"
                >
                  Pulir mi manuscrito →
                </MagneticButton>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-7">
                <div>
                  <span className="font-mono text-xs text-[#736E66]">
                    Perfil 03
                  </span>
                  <h3 className="mt-2.5 font-sans text-xl font-medium text-[#161513]">
                    Autores Independientes
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#55514B]">
                    Quieres mantener control de tu proyecto sin caer en errores técnicos de
                    autopublicación, apoyándote en un equipo editorial profesional.
                  </p>
                </div>
                <MagneticButton
                  to="/diagnostico"
                  variant="primary"
                  size="sm"
                  className="mt-7 w-full"
                >
                  Cotizar mi edición →
                </MagneticButton>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. FORMULARIO PERFILAMIENTO AUTOR PROPIO */}
      <section
        id="perfil-autor-sello"
        className="border-t border-black/[0.08] bg-white py-20 text-[#161513] sm:py-24"
      >
        <div className="container mx-auto max-w-4xl px-5">
          <ScrollReveal>
            <div className="mb-8 max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#736E66]">
                <span className="h-px w-5 bg-[#161513]/25" aria-hidden="true" />
                Evaluación sin compromiso
              </span>
              <h2 className="mt-2.5 font-display text-[clamp(1.85rem,3.4vw,2.7rem)] font-medium">
                Cuéntanos tu idea o etapa actual de manuscrito
              </h2>
              <p className="mt-2 text-sm text-[#55514B] sm:text-base">
                Perfilamos tu proyecto en segundos y te enviamos la orientación adecuada para
                publicar tu libro individual.
              </p>
            </div>
          </ScrollReveal>

          <AuthorProfileForm defaultRoute="Libro individual (Sello Editorial)" />
        </div>
      </section>

      {/* 7. PREGUNTAS FRECUENTES ESPECÍFICAS DEL SELLO EDITORIAL */}
      <FaqSection
        id="preguntas-sello-editorial"
        eyebrow="Dudas sobre publicación individual"
        heading="Preguntas frecuentes del Sello Editorial"
        subtitle="Todo lo que necesitas saber sobre tiempos estimados, acompañamiento desde cero, derechos morales, comercialización y entregables."
        items={SELLO_FAQS}
      />

      {/* 8. CIERRE OSCURO UNIFICADO */}
      <section className="border-t border-white/[0.08] bg-[#0C0B0A] py-20 text-[#F3F1EC] sm:py-24">
        <div className="container mx-auto max-w-3xl px-5 text-center">
          <ScrollReveal>
            <span className="font-mono text-xs text-[#ABA69D]">
              Siguiente paso editorial
            </span>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.06]">
              ¿Listo para dar respaldo editorial a <span className="text-[#FCF200]">tu obra</span>?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-[#ABA69D]">
              Completa el diagnóstico de 60 segundos, agenda por WhatsApp para revisar tu manuscrito
              o explora nuestras colecciones colaborativas.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <MagneticButton to="/diagnostico?preset=borrador" variant="gold" size="lg">
                Hacer Diagnóstico de Autor →
              </MagneticButton>
              <MagneticButton to="/se-autor" variant="dark-outline" size="lg">
                Explorar coautorías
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
