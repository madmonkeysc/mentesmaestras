import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

interface RouteGroup {
  heading: string;
  items: string[];
}

interface CompareRouteColumn {
  id: "individual" | "coautoria";
  heading: string;
  surfaceClass: string;
  groups: RouteGroup[];
  ctaLabel: string;
  ctaTo: string;
  ctaClass: string;
  secondaryLabel: string;
  secondaryTo: string;
}

const COMPARE_COLUMNS: CompareRouteColumn[] = [
  {
    id: "individual",
    heading: "Elige Sello Editorial si...",
    surfaceClass: "bg-white",
    groups: [
      {
        heading: "Tu propia obra y autoridad",
        items: [
          "Quieres publicar tu libro individual completo bajo el Sello Mentes Maestras",
          "Buscas posicionarte como referente con una metodología 100% tuya",
          "Necesitas acompañamiento editorial integral de principio a lanzamiento",
        ],
      },
      {
        heading: "Proceso editorial en 5 fases",
        items: [
          "Metodología estructurada en 16 semanas estimadas con entregables claros",
          "Uso exclusivo de herramientas como La Taxonomía de Bloom para Escritores",
          "Informe de lectura, corrección profesional, diseño de portada y maquetación",
        ],
      },
      {
        heading: "Distribución y legado",
        items: [
          "Publicación en Amazon y presencia en el catálogo oficial de la editorial",
          "Estrategia alineada a tu marca personal y objetivos de posicionamiento",
        ],
      },
    ],
    ctaLabel: "Conocer el Sello Editorial →",
    ctaTo: "/sello-editorial",
    ctaClass:
      "rounded-full bg-[#0A0A0E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800",
    secondaryLabel: "Evaluar mi proyecto",
    secondaryTo: "/diagnostico?preset=borrador",
  },
  {
    id: "coautoria",
    heading: "Elige Coautoría si...",
    surfaceClass: "bg-[#F7F7F9]",
    groups: [
      {
        heading: "Debut ágil e inversión compartida",
        items: [
          "Prefieres estrenarte como autor escribiendo tu capítulo junto a otros líderes",
          "Buscas una inversión compartida y tiempos de lanzamiento más ágiles",
          "Quieres publicar sin empezar un libro completo desde cero",
        ],
      },
      {
        heading: "7 colecciones estratégicas activas",
        items: [
          "Convocatoria abierta en 100 Mujeres Cambiando el Mundo con Chingonas y Poderosas",
          "Colecciones de Líderes Emprende Chingón, Recursos Humanos, Empleabilidad y Finanzas",
          "Fichas técnicas en PDF descargables para elegir tu colección ideal",
        ],
      },
      {
        heading: "Respaldo comprobado en Amazon",
        items: [
          "Casos reales publicados como Renuncia, Somos Recursos Humanos",
          "Comunidad de coautores con presencia en México, América y España",
        ],
      },
    ],
    ctaLabel: "Explorar las 7 colecciones →",
    ctaTo: "/se-autor",
    ctaClass:
      "rounded-full bg-[#FCF200] px-6 py-3 text-sm font-bold text-[#070709] shadow-sm transition-colors hover:bg-[#FFF85C]",
    secondaryLabel: "Ver 100 Mujeres",
    secondaryTo: "/100-mujeres",
  },
];

export function EditorialRoutesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="caminos"
      data-character-pose="writing"
      data-character-theme="light"
      data-character-tip="Escribiendo..."
      className="border-b border-black/10 bg-white py-20 text-[#0A0A0E] sm:py-24"
    >
      <div className="container mx-auto max-w-[1120px] px-5">
        <div className="mb-10 text-center">
          <p className="font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-[#0A0A0E]">
            Dos caminos de publicación · Compara tu ruta editorial
          </p>
        </div>

        <div className="mx-auto grid max-w-[1120px] grid-cols-1 md:grid-cols-2">
          {COMPARE_COLUMNS.map((col, colIdx) => (
            <motion.div
              key={col.id}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: prefersReduced ? 0 : 0.5,
                delay: prefersReduced ? 0 : colIdx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`flex flex-col justify-between px-6 py-10 sm:px-10 md:px-14 md:py-14 ${col.surfaceClass}`}
            >
              <div>
                <h2 className="mb-12 text-center font-display text-3xl font-medium tracking-[-0.04em] text-[#0A0A0E] sm:text-4xl lg:text-[2.55rem]">
                  {col.heading}
                </h2>

                <div className="space-y-9">
                  {col.groups.map((group) => (
                    <div key={group.heading}>
                      <h3 className="mb-4 text-[15px] font-semibold tracking-[-0.01em] text-[#0A0A0E]">
                        {group.heading}
                      </h3>
                      <ul className="space-y-3.5">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span
                              className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#0A0A0E] text-white"
                              aria-hidden="true"
                            >
                              <Check className="size-3" strokeWidth={2.75} />
                            </span>
                            <span className="text-[15px] leading-relaxed text-neutral-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-black/[0.07] pt-6">
                <Link to={col.ctaTo} className={col.ctaClass}>
                  {col.ctaLabel}
                </Link>
                <Link
                  to={col.secondaryTo}
                  className="text-sm font-medium text-neutral-600 underline-offset-4 transition-colors hover:text-[#0A0A0E] hover:underline"
                >
                  {col.secondaryLabel}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
