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
    { key: "obsidian", label: "Obsidiana & Oro", swatchStyle: "#09090c", logo: "/assets/img/logo-white.png" },
    { key: "solar", label: "Amarillo Disruptivo", swatchStyle: "#fcf200", logo: "/assets/img/logo-dark.png" },
    { key: "ivory", label: "Blanco & Lomo Negro", swatchStyle: "#f4f5f7", logo: "/assets/img/logo-dark.png" },
    {
      key: "flame",
      label: "Ámbar Editorial",
      swatchStyle: "linear-gradient(135deg,#0a0a0e,#fcf200)",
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
      data-character-pose="writing"
      data-character-theme="dark"
      data-character-tip="¡Diseña la portada de tu idea!"
      className="editorial-grain relative overflow-hidden bg-[#070709] py-20 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(252,242,0,0.16),transparent_70%)] blur-3xl"
      />

      <div className="container relative z-10 mx-auto max-w-[1200px] px-5">
        <ScrollReveal>
          <div className="mb-12 max-w-3xl">
            <span className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#FCF200]">
              <span className="h-px w-6 bg-[#FCF200]" aria-hidden="true" />
              Experiencia interactiva · Estudio 3D
            </span>
            <h2 className="font-display text-[clamp(1.95rem,3.8vw,3.1rem)] font-extrabold leading-tight">
              Visualiza <span className="serif-gold">tu propio libro</span> antes de escribir la
              primera página.
            </h2>
            <p className="mt-3 text-base text-white/75">
              Escribe tu nombre, el título tentativo de tu obra y elige un acabado editorial. Mueve
              el cursor sobre el ejemplar 3D para sentir cómo luciría tu legado publicado.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <ScrollReveal>
            <div className="rounded-3xl border border-white/15 bg-[#111116]/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="space-y-4">
                <div>
                  <label htmlFor="sim-author" className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-white/70">
                    Tu nombre de autor
                  </label>
                  <input
                    id="sim-author"
                    type="text"
                    maxLength={42}
                    placeholder="Ej. Sofía Martínez"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FCF200] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="sim-title" className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-white/70">
                    Título tentativo de tu libro
                  </label>
                  <input
                    id="sim-title"
                    type="text"
                    maxLength={54}
                    placeholder="Ej. El Método que Transforma Equipos"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FCF200] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="sim-subtitle" className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-white/70">
                    Subtítulo o promesa central
                  </label>
                  <input
                    id="sim-subtitle"
                    type="text"
                    maxLength={84}
                    placeholder="Ej. Guía práctica para convertir experiencia en autoridad"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FCF200] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/70">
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
                          className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${active
                            ? "border-[#FCF200] bg-[#FCF200]/15 text-white shadow-[0_0_20px_rgba(252,242,0,0.18)]"
                            : "border-white/15 bg-white/5 text-white/75 hover:border-white/35 hover:text-white"
                            }`}
                        >
                          <span
                            className="h-4 w-4 shrink-0 rounded-full border border-white/30"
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
                <MagneticButton variant="sheen" onClick={handleToQuiz}>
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
                    <div className="sim-cover-title font-display text-2xl font-extrabold leading-[1.08] tracking-tight break-words">
                      {resolvedTitle}
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed opacity-85 break-words">
                      {resolvedSub}
                    </p>
                  </div>
                  <div className="border-t border-current pt-3 font-mono text-[0.7rem] uppercase tracking-[0.12em] opacity-90">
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
            <span className="mt-3 font-mono text-[0.72rem] text-white/55">
              Vista previa 3D interactiva en vivo
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
