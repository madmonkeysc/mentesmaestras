import { Link } from "react-router-dom";
import { Check, ShieldCheck, X } from "lucide-react";
import { MM_DATA, type FaqItem } from "@/data/editorialData";
import { useCienMujeresModal } from "@/context/CienMujeresModalContext";
import { waLink } from "@/lib/utils";
import { CienMujeresHero } from "@/components/CienMujeresHero";
import { AUTHOR_BADGE_META } from "@/components/CoauthorGallery";
import { CodigoCienLeadMagnet } from "@/components/CodigoCienLeadMagnet";
import { FaqSection } from "@/components/FaqSection";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const SYSTEM_METRICS = [
  { value: 100, suffix: "", label: "Coautoras seleccionadas" },
  { value: 18, suffix: "", label: "Páginas en Código Cien" },
  { value: 24, suffix: "/7", label: "Embudo QR activo" },
  { value: 360, suffix: "°", label: "Edición a lanzamiento" },
];

const BENEFITS = [
  {
    num: "01 / ASOCIACIÓN",
    title: "Transferencia instantánea de autoridad",
    text: "Publicar tu capítulo junto a 99 mujeres líderes te posiciona por asociación frente a clientes, marcas y organizaciones.",
  },
  {
    num: "02 / EMBUDO QR",
    title: "Tu capítulo convertido en vendedor 24/7",
    text: "Integramos un código QR o enlace estratégico en tu historia para llevar a cada lector directo a tu consultoría, agenda o servicio.",
  },
  {
    num: "03 / OLA ORGÁNICA",
    title: "Visibilidad multiplicada sin quemar anuncios",
    text: "Al lanzar coordinadamente junto a 100 coautoras y Fundación Chingonas y Poderosas, rompemos el alcance orgánico en conjunto.",
  },
  {
    num: "04 / OFICIO EDITORIAL",
    title: "Acompañamiento completo sin bloqueo",
    text: "Definimos el enfoque de tu capítulo y ejecutamos corrección ortotipográfica, estilo, portada y maquetación sin perder tu voz.",
  },
  {
    num: "05 / INVERSIÓN INTELIGENTE",
    title: "Calidad editorial élite en coautoría",
    text: "Mitigas el riesgo financiero de producir sola un libro y compartes la plataforma de una colección insignia cuidadosamente curada.",
  },
  {
    num: "06 / LEGADO Y RETORNO",
    title: "Obra permanente e ingresos por difusión",
    text: "Un activo tangible que no caduca en 24 horas; además, en coautorías puedes generar ingresos proporcionales a lo que tú misma promociones.",
  },
];

const PROFILES = [
  {
    code: "PERFIL 01",
    title: "Empresarias y Fundadoras",
    desc: "Construyes negocios con propósito y quieres respaldar tu propuesta comercial con una obra tangible.",
  },
  {
    code: "PERFIL 02",
    title: "Directivas y Líderes",
    desc: "Lideras equipos y áreas clave dentro de organizaciones, compartiendo aprendizajes reales sin poses.",
  },
  {
    code: "PERFIL 03",
    title: "Mentoras, Coaches y Especialistas",
    desc: "Transformas vidas con tu metodología y buscas mayor autoridad frente a clientes de alto valor.",
  },
  {
    code: "PERFIL 04",
    title: "Agentes de Cambio",
    desc: "Tienes una historia de resiliencia y liderazgo que merece permanecer escrita como legado.",
  },
];

const FIT_YES = [
  "Tienes una historia real de liderazgo, reinvención o método profesional que merece inspirar a miles.",
  "Deseas posicionarte como autora publicada ante clientes premium, instituciones, prensa o congresos.",
  "Buscas acompañamiento editorial serio para estructurar, corregir y publicar con estándar profesional.",
  "Estás dispuesta a impulsar tu propio capítulo como activo estratégico de tu marca personal.",
];

const FIT_NO = [
  "Buscas publicar un texto genérico sin aportar voz auténtica ni aprendizajes reales.",
  "Esperas ventas automáticas sin involucrarte en la aprobación de tu texto ni en su difusión.",
  "Prefieres seguir postergando tu posicionamiento mientras otras voces ocupan tu escenario.",
];

const STACK_DELIVERABLES = [
  "Tu capítulo oficial integrado en «100 Mujeres Cambiando el Mundo: El método para vivir sin miedo».",
  "Acompañamiento completo mediante 10 sesiones grupales y 3 sesiones individuales (1 a 1).",
  "Registro ISBN oficial, 1 ejemplar físico incluido y precio preferencial de autor mucho más económico para lotes adicionales.",
  "Integración de código QR o enlace corto estratégico dentro de tu capítulo hacia tu agenda o oferta profesional.",
  "Corrección ortotipográfica y de estilo, portada profesional y diagramación interior bajo Mentes Maestras Editorial.",
  "Publicación, comercialización bajo el sello y ola de lanzamiento colectiva junto a Fundación Chingonas y Poderosas.",
];

const BONUSES = [
  {
    badge: "BONO 01",
    title: "Sistema «Código Cien» + Prompts de IA para LinkedIn",
    desc: "Guía completa con fórmulas para tu titular, «Acerca de» con IA, banner de autoridad y contenido en 15 minutos.",
  },
  {
    badge: "BONO 02",
    title: "Kit gráfico oficial de autoridad como Coautora",
    desc: "Piezas visuales limpias para anunciar tu lanzamiento en LinkedIn, Instagram y dossier de conferencias.",
  },
  {
    badge: "BONO 03",
    title: "Red de networking · Fundación Chingonas y Poderosas",
    desc: "Vínculo directo con empresarias, directivas y mentoras comprometidas para generar alianzas y visibilidad mutua.",
  },
];

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Postulación y valoración",
    desc: "Completa tu registro en línea, descarga «Código Cien» o la ficha PDF y confirma tu cupo.",
  },
  {
    step: "02",
    title: "Arquitectura y embudo QR",
    desc: "Definimos el enfoque de tu capítulo y el destino estratégico del enlace o QR para tus lectores.",
  },
  {
    step: "03",
    title: "Escritura guiada y estilo",
    desc: "Redactas con acompañamiento práctico mientras nuestro equipo pule ortotipografía y fluidez.",
  },
  {
    step: "04",
    title: "Edición final y ola de lanzamiento",
    desc: "Maquetamos la obra completa y activamos la difusión conjunta entre las 100 coautoras.",
  },
];

const PUBLISHED_WOMEN_IDS = new Set([
  "victoria-carrillo",
  "francia-medina",
  "xiomara-cardoso",
  "berenice-garcia",
  "rosy-toscano",
  "marisol-aguirre",
  "luisa-felix",
  "alma-herrera",
  "denisse-bray",
  "sandra-labra",
  "anabel-martinez",
  "melisa-esposito",
  "angelica-carosilva",
]);

const CIEN_MUJERES_FAQS: FaqItem[] = [
  {
    q: "¿Necesito haber escrito antes o tener experiencia literaria?",
    a: "No. La mayoría de nuestras coautoras son empresarias, directivas, coaches y especialistas publicando por primera vez. Te guiamos en la estructura de tu capítulo y nuestro equipo realiza la corrección de estilo.",
  },
  {
    q: "¿Puedo incluir un código QR o enlace hacia mi negocio dentro de mi capítulo?",
    a: "Sí. Como parte de la estrategia descrita en «Código Cien», tu capítulo puede incorporar un enlace corto o código QR editorial para conectar a tus lectores con tu consultoría, imán de prospectos o sitio oficial.",
  },
  {
    q: "¿Qué incluye exactamente mi participación en 100 Mujeres Cambiando el Mundo?",
    a: "Incluye 10 sesiones grupales y 3 sesiones individuales (1 a 1), arquitectura de capítulo, corrección de estilo, registro ISBN oficial, 1 ejemplar físico de autor y precio preferencial mucho más económico para más copias, los 3 bonos de convocatoria (incluido «Código Cien») y lanzamiento colectivo en alianza con Chingonas y Poderosas.",
  },
  {
    q: "¿El libro se registra con ISBN, cuántos ejemplares recibo y cuál es la extensión del texto?",
    a: "Sí, la obra cuenta con registro ISBN oficial. Recibes 1 ejemplar físico incluido y acceso a precio preferencial de autor mucho más económico para tus ejemplares adicionales. Además, cuentas con 10 sesiones grupales y 3 sesiones individuales (1 a 1); la extensión en palabras y páginas depende del número de autoras en la edición (entre 2,000 y 20,000 palabras según cada proyecto).",
  },
  {
    q: "¿Cuánto tiempo toma la publicación y qué certeza hay de su realización?",
    a: "Los plazos comunicados son estimados porque dependen del ritmo de entrega del grupo y del número de coautoras integradas. Tienes plena certeza de que los libros contratados se realizan y publican; en caso necesario para viabilidad comercial, la Editorial puede ajustar el enfoque colectivo sin dañar la estructura ni identidad de tu capítulo.",
  },
  {
    q: "¿Quién comercializa el libro y cómo se generan ingresos por ventas?",
    a: "Mentes Maestras Editorial es la única entidad con derecho de comercialización en línea y en físico. Tú eres la primera promotora de tu capítulo para tu marca personal, y en libros colaborativos puedes generar ingresos por ventas proporcionalmente a lo que tú misma promociones (además de adquirir ejemplares a tarifa preferencial de coautora).",
  },
  {
    q: "¿Cómo funcionan los apartados y la política de no reembolso?",
    a: "Desde tu primera charla y de forma permanente en nuestra web se especifica que no existe posibilidad de reembolso total ni parcial una vez confirmado tu lugar, debido a la reserva exclusiva de espacio y habilitación inmediata de metodología. Consulta cada detalle en /reembolsos y /terminos.",
  },
  {
    q: "¿Cómo aparto mi lugar o descargo antes «Código Cien»?",
    a: "Si quieres revisar la estrategia completa primero, descárgala gratis en la sección #codigo-cien arriba. Si ya estás lista, haz clic en «Postularme como una de las 100» y agenda tu valoración por WhatsApp.",
  },
];

export function CienMujeresPage() {
  const { openModal } = useCienMujeresModal();

  const collectionData = MM_DATA.collaborativeBooks[0];
  const waMessage =
    "Hola Mentes Maestras Editorial, quiero postularme e informarme sobre el próximo libro colaborativo '100 Mujeres Cambiando el Mundo'.";
  const publishedWomen = MM_DATA.coauthors.filter((c) => PUBLISHED_WOMEN_IDS.has(c.id));

  return (
    <>
      {/* 1. HERO MURO DE AUTORIDAD DUOTONO CON COAUTORAS Y CUPOS ABIERTOS */}
      <CienMujeresHero />

      {/* 2. LEAD MAGNET REAL: CÓDIGO CIEN (PDF DESCARGABLE) */}
      <CodigoCienLeadMagnet />

      {/* 3. SISTEMA DE AUTORIDAD (MINIMALISMO NOTCHED CON ACENTO DORADO) */}
      <section className="bg-white py-24 text-[#161513] sm:py-28">
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-medium text-[#8C6514]">
                  <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                  Por qué publicar en 100 Mujeres
                </span>
                <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.02em]">
                  El sistema que convierte tu historia en autoridad permanente
                </h2>
                <p className="mt-2.5 text-sm text-[#55514B] sm:text-base">
                  Olvídate del «Lobo Solitario» o de competir por likes efímeros: súmate a una
                  edición colectiva curada con embudo impreso y lanzamiento coordinado.
                </p>
              </div>

              <MagneticButton
                onClick={openModal}
                variant="outline"
                size="sm"
                className="border-[#D4AF37]/70 text-[#161513] hover:bg-[#D4AF37]/10"
              >
                Apartar mi capítulo →
              </MagneticButton>
            </div>
          </ScrollReveal>

          <div className="grid gap-8 md:grid-cols-3">
            <ScrollReveal delay={0}>
              <NotchedProjectCard
                accent="gold"
                surfaceColor="#ffffff"
                theme="light"
                badge="01 · Autoridad"
                title="Autoridad por asociación en escenarios y medios"
                description="Pasa de competir en el feed a compartir portada con 99 mujeres líderes, elevando tu credibilidad ante clientes, prensa y congresos."
                image="/assets/img/cm-authority-stage.webp"
                imageAlt="Mujer conferencista sosteniendo su libro en escenario minimalista"
                tags={["Autoridad", "Escenarios"]}
                onClick={openModal}
              />
            </ScrollReveal>

            <ScrollReveal delay={0.06}>
              <NotchedProjectCard
                accent="gold"
                surfaceColor="#ffffff"
                theme="light"
                badge="02 · Embudo QR"
                title="Tu capítulo convertido en vendedor 24/7"
                description="Integramos un código QR o enlace estratégico en tu historia para llevar a cada lector directo a tu consultoría o agenda."
                image="/assets/img/cm-qr-funnel.webp"
                imageAlt="Libro abierto con teléfono y pluma sobre escritorio arquitectónico"
                tags={["Código Cien", "Alto Valor"]}
                href="#codigo-cien"
              />
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <NotchedProjectCard
                accent="gold"
                surfaceColor="#ffffff"
                theme="light"
                badge="03 · Ola Orgánica"
                title="Lanzamiento colectivo que rompe el algoritmo"
                description="Cuando 100 autoras impulsan la misma obra en sintonía, multiplicas alcance orgánico sin quemar presupuesto en solitario."
                image="/assets/img/cm-organic-wave.webp"
                imageAlt="Tres mujeres empresarias conversando alrededor de una mesa con libros"
                tags={["Amazon", "100 Voces"]}
                href="#oferta-irresistible"
              />
            </ScrollReveal>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-black/[0.08] pt-8 sm:grid-cols-4">
            {SYSTEM_METRICS.map((st) => (
              <div key={st.label} className="flex flex-col border-l border-[#D4AF37]/45 pl-4">
                <div className="font-display text-3xl font-medium tabular-nums tracking-tight text-[#161513] sm:text-4xl">
                  <AnimatedCounter value={st.value} suffix={st.suffix} />
                </div>
                <span className="mt-1.5 text-xs font-medium text-[#55514B] sm:text-sm">
                  {st.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LOS 6 BENEFICIOS ESTRATÉGICOS (OBSIDIANA + DORADO) */}
      <section className="border-t border-white/[0.08] bg-[#0C0B0A] py-24 text-white sm:py-28">
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#E5C45E]">
                  <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                  Arquitectura de valor editorial
                </span>
                <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.02em]">
                  6 razones estratégicas para ocupar un capítulo en esta edición
                </h2>
              </div>
              <MagneticButton onClick={openModal} variant="dark-outline" size="sm">
                Reservar mi valoración →
              </MagneticButton>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((item, idx) => (
              <ScrollReveal key={item.num} delay={idx * 0.04}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#171615] p-7 transition-colors duration-200 hover:border-[#D4AF37]/45">
                  <div>
                    <span className="font-mono text-xs font-medium tabular-nums text-[#E5C45E]">
                      {item.num}
                    </span>
                    <h3 className="mt-3 font-sans text-xl font-medium leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#C8C3B9]">{item.text}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CURADURÍA DE COAUTORAS: PERFILES + FILTRO SÍ / NO */}
      <section className="border-t border-black/[0.08] bg-[#F7F5F0] py-24 text-[#161513] sm:py-28">
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mb-12 max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#8C6514]">
                <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                Curaduría de élite
              </span>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.02em]">
                ¿Eres una de las 100 Mujeres?
              </h2>
              <p className="mt-3 text-base text-[#55514B]">{collectionData.audience}</p>
            </div>
          </ScrollReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILES.map((p, idx) => (
              <ScrollReveal key={p.code} delay={idx * 0.04}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-7 transition-colors hover:border-black/20">
                  <div>
                    <span className="font-mono text-xs font-medium tabular-nums text-[#8C6514]">
                      {p.code}
                    </span>
                    <h3 className="mt-2.5 font-sans text-lg font-medium text-[#161513]">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#55514B]">{p.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#D4AF37]/45 bg-[#0C0B0A] p-7 text-white sm:p-8">
              <span className="inline-flex items-center rounded-md border border-[#D4AF37]/45 bg-[#171615] px-2.5 py-0.5 font-mono text-xs font-medium text-[#E5C45E]">
                Esta convocatoria sí es para ti si…
              </span>
              <ul className="mt-5 space-y-3 text-sm text-[#EDEAE2]">
                {FIT_YES.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C45E]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-white p-7 text-[#161513] sm:p-8">
              <span className="inline-flex items-center rounded-md border border-black/[0.12] bg-[#F7F5F0] px-2.5 py-0.5 font-mono text-xs font-medium text-[#55514B]">
                No es para ti si…
              </span>
              <ul className="mt-5 space-y-3 text-sm text-[#55514B]">
                {FIT_NO.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-[#161513]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LA OFERTA IRRESISTIBLE + 3 BONOS + SELLO DE CERTEZA */}
      <section id="oferta-irresistible" className="bg-[#0C0B0A] py-24 text-white sm:py-28">
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-md border border-[#D4AF37]/45 bg-[#171615] px-2.5 py-1 font-mono text-xs font-medium text-[#E5C45E]">
                Edición integral · Llave en mano
              </span>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.02em]">
                Todo lo que integra tu lugar dentro de{" "}
                <span className="text-[#E5C45E]">100 Mujeres Cambiando el Mundo</span>
              </h2>
              <p className="mt-3.5 text-sm text-[#C8C3B9] sm:text-base">
                Producción editorial de principio a fin, embudo QR integrado y tres bonos exclusivos
                de esta edición.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid items-start gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            {/* Stack Principal */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#171615] p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
                <div>
                  <span className="font-mono text-xs font-medium text-[#E5C45E]">
                    Stack editorial principal
                  </span>
                  <h3 className="mt-1 font-sans text-2xl font-medium text-white">
                    6 entregables incluidos en tu coautoría
                  </h3>
                </div>
                <span className="rounded-md border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-2.5 py-1 font-mono text-xs font-medium tabular-nums text-[#E5C45E]">
                  100 cupos
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {STACK_DELIVERABLES.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 rounded-xl border border-white/[0.08] bg-[#0C0B0A] p-4"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#D4AF37] font-mono text-xs font-medium tabular-nums text-[#0C0B0A]">
                      0{idx + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-[#EDEAE2] sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3 Bonos + Garantía de Certeza + CTAs */}
            <div className="rounded-2xl border border-[#D4AF37]/45 bg-[#171615] p-7 sm:p-9">
              <span className="font-mono text-xs font-medium text-[#E5C45E]">
                Bonos exclusivos de convocatoria
              </span>
              <div className="mt-5 space-y-4">
                {BONUSES.map((bonus) => (
                  <div
                    key={bonus.badge}
                    className="rounded-xl border border-white/[0.08] bg-[#0C0B0A] p-4"
                  >
                    <span className="inline-block rounded-md bg-[#D4AF37] px-2 py-0.5 font-mono text-xs font-medium text-[#0C0B0A]">
                      {bonus.badge}
                    </span>
                    <h4 className="mt-2 font-sans text-base font-medium text-white">
                      {bonus.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#C8C3B9] sm:text-sm">
                      {bonus.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-[#D4AF37]/30 bg-[#0C0B0A] p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#E5C45E]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div className="text-xs leading-relaxed text-[#C8C3B9]">
                    <strong className="block font-medium text-white">
                      Certeza de publicación y transparencia editorial
                    </strong>
                    Los libros contratados se producen y publican hasta concretar la obra. Consulta
                    nuestros{" "}
                    <Link to="/terminos" className="text-[#E5C45E] underline underline-offset-2">
                      Términos y Condiciones
                    </Link>{" "}
                    y{" "}
                    <Link to="/reembolsos" className="text-[#E5C45E] underline underline-offset-2">
                      Política de No Reembolso
                    </Link>{" "}
                    (informados desde la primera charla).
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <MagneticButton onClick={openModal} variant="luxury-gold" size="lg" className="w-full">
                  Postularme y apartar mi lugar →
                </MagneticButton>
                <MagneticButton
                  href={collectionData.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="dark-outline"
                  size="md"
                  className="w-full"
                >
                  Descargar ficha técnica e inversión PDF ↗
                </MagneticButton>
              </div>

              <p className="mt-4 text-center text-xs text-[#9C968D]">
                ¿Prefieres resolver dudas antes?{" "}
                <a
                  href={waLink(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#E5C45E] underline underline-offset-4"
                >
                  Escríbenos por WhatsApp ↗
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TU RUTA COMO COAUTORA EN 4 PASOS (LÍNEA EDITORIAL DORADA) */}
      <section className="bg-white py-24 text-[#161513] sm:py-28">
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mb-12 max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#8C6514]">
                <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                Proceso guiado de principio a fin
              </span>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.7rem)] font-medium leading-[1.08] tracking-[-0.02em]">
                De tu postulación al lanzamiento en 4 etapas claras
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((st, idx) => (
              <ScrollReveal key={st.step} delay={idx * 0.04}>
                <div className="flex h-full flex-col border-t-2 border-[#D4AF37] pt-5">
                  <span className="font-mono text-xs font-medium tabular-nums text-[#8C6514]">
                    Etapa {st.step}
                  </span>
                  <h3 className="mt-2 font-sans text-lg font-medium text-[#161513]">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#55514B]">{st.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PRUEBA SOCIAL REAL: 13 COAUTORAS PUBLICADAS + OBRAS HERMANAS */}
      <section className="border-t border-white/[0.08] bg-[#0C0B0A] py-24 text-white sm:py-28">
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#E5C45E]">
                  <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                  13 autoras reales publicadas en Renuncia y ¡Fracasa!
                </span>
                <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.02em]">
                  Mujeres líderes que ya confiaron en Mentes Maestras Editorial
                </h2>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <MagneticButton to="/se-autor#caso-renuncia" variant="dark-outline" size="sm">
                  Ver caso Renuncia →
                </MagneticButton>
                <MagneticButton to="/fracasa" variant="dark-outline" size="sm">
                  Ver ¡Fracasa! →
                </MagneticButton>
              </div>
            </div>
          </ScrollReveal>

          <div className="mb-12 grid gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {publishedWomen.map((woman) => (
              <div
                key={woman.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#171615] transition-colors hover:border-[#D4AF37]/45"
              >
                <div className="aspect-square overflow-hidden bg-white">
                  <img
                    src={woman.photo}
                    alt={woman.name}
                    loading="lazy"
                    style={
                      AUTHOR_BADGE_META[woman.id]?.imageTransform
                        ? { transform: AUTHOR_BADGE_META[woman.id].imageTransform }
                        : undefined
                    }
                    className="h-full w-full object-cover object-top grayscale"
                  />
                </div>
                <div className="p-3.5">
                  <h3 className="font-sans text-sm font-medium leading-snug text-white">
                    {woman.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-snug text-[#C8C3B9]">
                    {woman.role.replace(/^Coautora · /, "")}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid items-center gap-10 rounded-2xl border border-white/[0.08] bg-[#171615] p-7 sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="font-mono text-xs font-medium text-[#E5C45E]">
                Respaldo real del sello
              </span>
              <h3 className="mt-2.5 font-sans text-[clamp(1.5rem,2.6vw,2rem)] font-medium leading-snug text-white">
                Obras colaborativas publicadas que avalan nuestro método
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C8C3B9] sm:text-base">
                Libros como <strong className="font-medium text-white">Renuncia, Somos Recursos Humanos</strong>{" "}
                (escrito por 10 especialistas y disponible en Amazon) y{" "}
                <strong className="font-medium text-white">¡Fracasa!</strong> demuestran la solidez editorial y
                comercial detrás de cada colección colaborativa de Mentes Maestras.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <MagneticButton onClick={openModal} variant="luxury-gold" size="sm">
                  Postularme como coautora →
                </MagneticButton>
                <MagneticButton to="/catalogo" variant="dark-outline" size="sm">
                  Ir al catálogo completo
                </MagneticButton>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="/assets/img/covers/renuncia.webp"
                alt="Portada de Renuncia, Somos Recursos Humanos"
                loading="lazy"
                className="w-full rounded-xl border border-white/[0.1] object-cover"
              />
              <img
                src="/assets/img/covers/fracasa.webp"
                alt="Portada de ¡Fracasa! Porque el éxito comienza con un tropiezo"
                loading="lazy"
                className="w-full rounded-xl border border-white/[0.1] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 9. PREGUNTAS FRECUENTES DE LA CONVOCATORIA (ACENTO DORADO) */}
      <FaqSection
        id="preguntas-100-mujeres"
        accent="gold"
        eyebrow="Resuelve tus dudas"
        heading="Preguntas frecuentes de futuras coautoras"
        subtitle="Claridad total sobre tiempos, escritura acompañada, código QR en tu capítulo, comercialización exclusiva e inversión."
        items={CIEN_MUJERES_FAQS}
      />

      {/* 10. CIERRE FINAL DE ÉLITE */}
      <section className="border-t border-white/[0.08] bg-[#0C0B0A] py-24 text-white sm:py-28">
        <div className="container mx-auto max-w-3xl px-5 text-center">
          <ScrollReveal>
            <span className="inline-flex items-center rounded-md border border-[#D4AF37]/45 bg-[#171615] px-2.5 py-1 font-mono text-xs font-medium text-[#E5C45E]">
              ¿Eres una de las 100?
            </span>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.3rem)] font-medium leading-[1.08] tracking-[-0.02em]">
              Deja de perseguir al algoritmo.{" "}
              <span className="text-[#E5C45E]">
                Deja que tu legado trabaje por ti 24/7
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-[#C8C3B9]">
              Postúlate hoy para formar parte de esta edición junto a Fundación Chingonas y
              Poderosas, o descarga primero la guía gratuita «Código Cien».
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton onClick={openModal} variant="luxury-gold" size="lg">
                Postularme ahora →
              </MagneticButton>
              <MagneticButton href="#codigo-cien" variant="dark-outline" size="lg">
                Descargar «Código Cien» gratis ↑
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
