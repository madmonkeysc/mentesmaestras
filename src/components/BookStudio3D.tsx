import React, { useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { useQuiz } from "@/context/QuizContext";
import { waLink } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type SimEdition = "obsidian" | "solar" | "ivory" | "flame";

const SIM_EDITIONS: Array<{
  key: SimEdition;
  label: string;
  swatchStyle: string;
  logo: string;
}> = [
    { key: "obsidian", label: "Obsidiana & Oro", swatchStyle: "#0c0b0a", logo: "/assets/img/logo-white.png" },
    { key: "solar", label: "Amarillo Disruptivo", swatchStyle: "#fcf200", logo: "/assets/img/logo-dark.png" },
    { key: "ivory", label: "Blanco & Lomo Negro", swatchStyle: "#f7f5f0", logo: "/assets/img/logo-dark.png" },
    {
      key: "flame",
      label: "Ámbar Editorial",
      swatchStyle: "linear-gradient(135deg,#0c0b0a,#fcf200)",
      logo: "/assets/img/logo-dark.png",
    },
  ];

export function BookStudio3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { prefillFromSimulator } = useQuiz();

  const [author, setAuthor] = useState("Tu Nombre Aquí");
  const [title, setTitle] = useState("Liderazgo con Propósito Real");
  const [subtitle, setSubtitle] = useState(
    "De especialista silencioso a figura referente en tu industria"
  );
  const [edition, setEdition] = useState<SimEdition>("obsidian");

  const rotateX = useSpring(6, { stiffness: 170, damping: 20 });
  const rotateY = useSpring(-20, { stiffness: 170, damping: 20 });

  const resolvedAuthor = author.trim() || "Tu Nombre Aquí";
  const resolvedTitle = title.trim() || "Liderazgo con Propósito Real";
  const resolvedSub =
    subtitle.trim() || "De especialista silencioso a figura referente en tu industria";

  const activeMeta = useMemo(
    () => SIM_EDITIONS.find((e) => e.key === edition) ?? SIM_EDITIONS[0],
    [edition]
  );

  const waHref = useMemo(() => {
    const msg = `Hola Mentes Maestras Editorial, diseñé la maqueta de mi libro en el Estudio 3D:\n• Autor: ${resolvedAuthor}\n• Título tentativo: ${resolvedTitle}\n• Subtítulo: ${resolvedSub}\n• Acabado elegido: ${activeMeta.label}\n¿Me orientan sobre cómo hacerlo realidad?`;
    return waLink(msg);
  }, [resolvedAuthor, resolvedTitle, resolvedSub, activeMeta.label]);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(8 - ny * 18);
    rotateY.set(-22 + nx * 28);
  };

  const handleStageLeave = () => {
    rotateX.set(6);
    rotateY.set(-20);
  };

  const handleToQuiz = () => {
    prefillFromSimulator({
      author: resolvedAuthor,
      title: resolvedTitle,
      subtitle: resolvedSub,
      editionLabel: activeMeta.label,
    });
    document.getElementById("diagnostico")?.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="simulador-libro"
      className="relative overflow-hidden bg-[#0C0B0A] py-20 text-[#F3F1EC]"
    >
      <div className="container relative z-10 mx-auto max-w-[1200px] px-5">
        <ScrollReveal>
          <div className="mb-12 max-w-3xl">
            <span className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs text-[#ABA69D]">
              <span className="h-px w-5 bg-white/25" aria-hidden="true" />
              Experiencia interactiva · Estudio 3D
            </span>
            <h2 className="font-display text-[clamp(1.95rem,3.8vw,3.1rem)] font-medium leading-[1.08]">
              Visualiza <span className="text-[#FCF200]">tu propio libro</span> antes de escribir la
              primera página
            </h2>
            <p className="mt-3 text-base text-[#ABA69D]">
              Escribe tu nombre, el título tentativo de tu obra y elige un acabado editorial. Mueve
              el cursor sobre el ejemplar 3D para sentir cómo luciría tu legado publicado.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <ScrollReveal>
            <div className="rounded-2xl border border-white/[0.08] bg-[#171615] p-6 sm:p-8">
              <div className="space-y-4">
                <div>
                  <label htmlFor="sim-author" className="mb-1.5 block font-mono text-xs text-[#ABA69D]">
                    Tu nombre de autor
                  </label>
                  <input
                    id="sim-author"
                    type="text"
                    maxLength={42}
                    placeholder="Ej. Sofía Martínez"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#0C0B0A] px-3.5 text-sm text-[#F3F1EC] placeholder:text-[#9C968D] focus:border-[#FCF200] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="sim-title" className="mb-1.5 block font-mono text-xs text-[#ABA69D]">
                    Título tentativo de tu libro
                  </label>
                  <input
                    id="sim-title"
                    type="text"
                    maxLength={54}
                    placeholder="Ej. El Método que Transforma Equipos"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#0C0B0A] px-3.5 text-sm text-[#F3F1EC] placeholder:text-[#9C968D] focus:border-[#FCF200] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="sim-subtitle" className="mb-1.5 block font-mono text-xs text-[#ABA69D]">
                    Subtítulo o promesa central
                  </label>
                  <input
                    id="sim-subtitle"
                    type="text"
                    maxLength={84}
                    placeholder="Ej. Guía práctica para convertir experiencia en autoridad"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#0C0B0A] px-3.5 text-sm text-[#F3F1EC] placeholder:text-[#9C968D] focus:border-[#FCF200] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="mb-2 block font-mono text-xs text-[#ABA69D]">
                    Elige la edición del Sello Editorial
                  </span>
                  <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Estilo de edición del libro 3D">
                    {SIM_EDITIONS.map((item) => {
                      const active = edition === item.key;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setEdition(item.key)}
                          className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors duration-150 ${active
                            ? "border-[#FCF200] bg-white/[0.08] text-[#F3F1EC]"
                            : "border-white/[0.08] bg-[#0C0B0A] text-[#ABA69D] hover:border-white/[0.2] hover:text-[#F3F1EC]"
                            }`}
                        >
                          <span
                            className="h-4 w-4 shrink-0 rounded border border-white/25"
                            style={{ background: item.swatchStyle }}
                          />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <MagneticButton variant="gold" onClick={handleToQuiz}>
                  Hacer realidad este libro →
                </MagneticButton>
                <MagneticButton
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="dark-outline"
                >
                  Cotizar este título por WhatsApp ↗
                </MagneticButton>
              </div>
            </div>
          </ScrollReveal>

          {/* Vista previa 3D interactiva */}
          <div
            ref={stageRef}
            onMouseMove={handleStageMove}
            onMouseLeave={handleStageLeave}
            className="theatre-stage-3d flex flex-col items-center justify-center py-6"
          >
            <motion.div
              className={`book-3d sim-book edition-${edition}`}
              style={prefersReduced ? { rotateX: 6, rotateY: -20 } : { rotateX, rotateY }}
            >
              <div className="book-3d-front">
                <div className="flex h-full w-full flex-col justify-between p-6">
                  <div className="flex items-center justify-between gap-2">
                    <img
                      src={activeMeta.logo}
                      alt="Logotipo de Mentes Maestras Editorial en portada simulada"
                      className="h-5 w-auto object-contain"
                    />
                    <img
                      src="/assets/img/sello-mm.png"
                      alt="Sello rojo de Mentes Maestras Editorial"
                      className="h-9 w-9 object-contain"
                    />
                  </div>
                  <div className="my-auto">
                    <div className="sim-cover-title font-display text-2xl font-medium leading-[1.08] tracking-tight break-words">
                      {resolvedTitle}
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed opacity-85 break-words">
                      {resolvedSub}
                    </p>
                  </div>
                  <div className="border-t border-current pt-3 font-mono text-xs opacity-90">
                    {resolvedAuthor}
                  </div>
                </div>
                <div className="book-3d-gloss" aria-hidden="true" />
              </div>
              <div className="book-3d-spine">
                <span>MENTES MAESTRAS · {resolvedTitle.slice(0, 26).toUpperCase()}</span>
              </div>
              <div className="book-3d-pages" aria-hidden="true" />
            </motion.div>
            <div className="book-3d-shadow" aria-hidden="true" />
            <span className="mt-3 font-mono text-xs text-[#9C968D]">
              Vista previa 3D interactiva en vivo
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
