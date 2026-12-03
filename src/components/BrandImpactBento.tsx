import { MM_DATA } from "@/data/editorialData";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const IMPACT_CARDS = [
  {
    badge: "01 · Autoridad",
    title: "Autoridad en escenarios y medios",
    description:
      "Pasa de competir en el feed a ser figura citada en congresos, pódcasts, prensa especializada y mesas directivas.",
    image: "/assets/img/impact-stage.jpg",
    imageAlt: "Autor conferencista sosteniendo su libro bajo iluminación escénica minimalista",
    tags: ["Autoridad", "Escenarios"],
    to: "/sello-editorial",
  },
  {
    badge: "02 · Confianza",
    title: "Filtro previo que eleva tus honorarios",
    description:
      "Tus prospectos comprenden tu metodología antes de llamarte, dejando atrás las negociaciones basadas solo en precio.",
    image: "/assets/img/impact-consulting.jpg",
    imageAlt: "Escritorio minimalista con libro de pasta dura y pluma fuente",
    tags: ["Marca Personal", "Alto Valor"],
    href: "#diagnostico",
  },
  {
    badge: "03 · Permanencia",
    title: "Legado permanente fuera del algoritmo",
    description:
      "Mientras una publicación caduca en horas, tu libro permanece indexado, tangible y disponible en Amazon bajo nuestro sello.",
    image: "/assets/img/sello-craft.webp",
    imageAlt: "Encuadernación artesanal de libro pasta dura del sello Mentes Maestras",
    tags: ["Amazon", "Legado"],
    to: "/se-autor",
  },
] as const;

const STATS = [
  { value: 19, suffix: "", label: "Coautores publicados" },
  { value: MM_DATA.collaborativeBooks.length, suffix: "", label: "Colecciones activas" },
  { value: MM_DATA.catalog.length, suffix: "", label: "Obras en catálogo" },
  { value: 360, suffix: "°", label: "Edición a lanzamiento" },
];

export function BrandImpactBento() {
  return (
    <section
      id="marca-personal"
      data-character-pose="magnifying"
      data-character-theme="light"
      data-character-tip="Buscando..."
      className="bg-white py-20 text-[#0A0A0E] sm:py-24"
    >
      <div className="container mx-auto max-w-[1200px] px-5">
        <ScrollReveal>
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="mb-2 inline-flex items-center gap-2 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0E]">
                <span className="h-px w-6 bg-[#0A0A0E]" aria-hidden="true" />
                Por qué publicar con estrategia
              </span>
              <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold leading-tight">
                Un libro es el activo que separa a un profesional del ruido digital.
              </h2>
              <p className="mt-2.5 text-sm text-[#43434D] sm:text-base">
                Deja atrás las publicaciones efímeras y convierte tu trayectoria en una obra
                citable frente a clientes, medios y escenarios.
              </p>
            </div>

            <MagneticButton href="#simulador-libro" variant="outline" size="sm">
              Visualizar mi propio libro →
            </MagneticButton>
          </div>
        </ScrollReveal>

        <div className="grid gap-8 md:grid-cols-3">
          {IMPACT_CARDS.map((card, idx) => (
            <ScrollReveal key={card.badge} delay={idx * 0.06}>
              <NotchedProjectCard
                to={"to" in card ? card.to : undefined}
                href={"href" in card ? card.href : undefined}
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
          {STATS.map((st) => (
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
  );
}
