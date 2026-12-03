import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { MM_DATA } from "@/data/editorialData";
import { useCienMujeresModal } from "@/context/CienMujeresModalContext";
import { cn, waLink } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface PortraitTile {
  src: string;
}

const WOMEN_PORTRAITS: PortraitTile[] = [
  { src: "/assets/img/authors/victoria.jpg" },
  { src: "/assets/img/women/mujer-1.jpg" },
  { src: "/assets/img/authors/francia.jpg" },
  { src: "/assets/img/women/mujer-2.jpg" },
  { src: "/assets/img/authors/xiomara.jpg" },
  { src: "/assets/img/women/mujer-3.jpg" },
  { src: "/assets/img/authors/berenice.jpg" },
  { src: "/assets/img/women/mujer-4.jpg" },
  { src: "/assets/img/authors/rosy.jpg" },
  { src: "/assets/img/women/mujer-5.jpg" },
  { src: "/assets/img/authors/marisol.jpg" },
  { src: "/assets/img/women/mujer-6.jpg" },
  { src: "/assets/img/authors/luisa.jpg" },
];

const DESKTOP_COLS = 18;
const DESKTOP_ROWS = 10;
const DESKTOP_CELL_COUNT = DESKTOP_COLS * DESKTOP_ROWS;

const MOBILE_COLS = 8;
const MOBILE_ROWS = 14;
const MOBILE_CELL_COUNT = MOBILE_COLS * MOBILE_ROWS;

const TOTAL_SLOT_POOL = DESKTOP_CELL_COUNT + MOBILE_CELL_COUNT;

const DESKTOP_PHOTO_SLOTS: number[] = Array.from({ length: DESKTOP_CELL_COUNT }, (_, idx) => {
  const row = Math.floor(idx / DESKTOP_COLS);
  const col = idx % DESKTOP_COLS;
  return (row + col) % 2 === 1 ? idx : -1;
}).filter((idx) => idx >= 0);

const MOBILE_PHOTO_SLOTS: number[] = Array.from({ length: MOBILE_CELL_COUNT }, (_, idx) => {
  const row = Math.floor(idx / MOBILE_COLS);
  const col = idx % MOBILE_COLS;
  return (row + col) % 2 === 1 ? idx : -1;
}).filter((idx) => idx >= 0);

// Permutaciones deterministas con paso coprimo para recorrer el 100% de las casillas de foto
const DESKTOP_SHUFFLED_SLOTS: number[] = Array.from(
  { length: DESKTOP_PHOTO_SLOTS.length },
  (_, i) => DESKTOP_PHOTO_SLOTS[(i * 29) % DESKTOP_PHOTO_SLOTS.length],
);

const MOBILE_SHUFFLED_SLOTS: number[] = Array.from(
  { length: MOBILE_PHOTO_SLOTS.length },
  (_, i) => MOBILE_PHOTO_SLOTS[(i * 17) % MOBILE_PHOTO_SLOTS.length],
);

const PORTRAIT_MASK_STYLE: React.CSSProperties = {
  maskImage: "radial-gradient(circle at 50% 42%, black 34%, transparent 96%)",
  WebkitMaskImage: "radial-gradient(circle at 50% 42%, black 34%, transparent 96%)",
};

const TRAIL_DURATION_MS = 1250;

export function CienMujeresChessHero() {
  const heroRef = useRef<HTMLElement>(null);
  const lastCellRef = useRef<string | null>(null);
  const litTimersRef = useRef<Map<string, number>>(new Map());

  const { openModal } = useCienMujeresModal();
  const prefersReduced = useReducedMotion();

  // Estado inicial determinista para SSR y cliente sin duplicados contiguos
  const [slotPortraits, setSlotPortraits] = useState<number[]>(() =>
    Array.from({ length: TOTAL_SLOT_POOL }, (_, poolIdx) => {
      const isDesktopPool = poolIdx < DESKTOP_CELL_COUNT;
      const localIdx = isDesktopPool ? poolIdx : poolIdx - DESKTOP_CELL_COUNT;
      const cols = isDesktopPool ? DESKTOP_COLS : MOBILE_COLS;
      return (Math.floor(localIdx / cols) * 5 + (localIdx % cols) * 2) % WOMEN_PORTRAITS.length;
    }),
  );
  const [hiddenSlots, setHiddenSlots] = useState<Record<string, boolean>>({});
  const [litCells, setLitCells] = useState<Record<string, boolean>>({});

  // Ondas escalonadas solapadas que recorren el 100% de los retratos en desktop y móvil
  useEffect(() => {
    if (prefersReduced) return;
    let step = 0;
    const activeTimers = new Set<number>();

    const interval = window.setInterval(() => {
      const batchIndex = step;
      step += 1;

      const desktopBatch = Array.from(
        { length: 15 },
        (_, offset) =>
          DESKTOP_SHUFFLED_SLOTS[(batchIndex * 15 + offset) % DESKTOP_SHUFFLED_SLOTS.length],
      );
      const mobileBatch = Array.from(
        { length: 10 },
        (_, offset) =>
          MOBILE_SHUFFLED_SLOTS[(batchIndex * 10 + offset) % MOBILE_SHUFFLED_SLOTS.length],
      );

      const waveHiddenKeys = [
        ...desktopBatch.map((idx) => `${DESKTOP_COLS}:${idx}`),
        ...mobileBatch.map((idx) => `${MOBILE_COLS}:${idx}`),
      ];
      const wavePoolIndices = [
        ...desktopBatch,
        ...mobileBatch.map((idx) => DESKTOP_CELL_COUNT + idx),
      ];

      setHiddenSlots((prev) => {
        const next = { ...prev };
        waveHiddenKeys.forEach((k) => {
          next[k] = true;
        });
        return next;
      });

      const swapTimer = window.setTimeout(() => {
        activeTimers.delete(swapTimer);
        setSlotPortraits((prev) => {
          const next = [...prev];
          wavePoolIndices.forEach((poolIdx, offset) => {
            next[poolIdx] = (prev[poolIdx] + 4 + (offset % 5)) % WOMEN_PORTRAITS.length;
          });
          return next;
        });
      }, 460);

      const revealTimer = window.setTimeout(() => {
        activeTimers.delete(revealTimer);
        setHiddenSlots((prev) => {
          const next = { ...prev };
          waveHiddenKeys.forEach((k) => {
            delete next[k];
          });
          return next;
        });
      }, 720);

      activeTimers.add(swapTimer);
      activeTimers.add(revealTimer);
    }, 950);

    return () => {
      window.clearInterval(interval);
      activeTimers.forEach((id) => window.clearTimeout(id));
      activeTimers.clear();
    };
  }, [prefersReduced]);

  // Limpiar temporizadores de estela al desmontar
  useEffect(() => {
    const timers = litTimersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, []);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const isDesktop = rect.width >= 768;
    const cols = isDesktop ? DESKTOP_COLS : MOBILE_COLS;
    const rows = isDesktop ? DESKTOP_ROWS : MOBILE_ROWS;

    const col = Math.min(cols - 1, Math.max(0, Math.floor(((e.clientX - rect.left) / rect.width) * cols)));
    const row = Math.min(rows - 1, Math.max(0, Math.floor(((e.clientY - rect.top) / rect.height) * rows)));
    const idx = row * cols + col;
    const cellKey = `${cols}:${idx}`;

    if (lastCellRef.current === cellKey) return;
    lastCellRef.current = cellKey;

    const prevTimer = litTimersRef.current.get(cellKey);
    if (prevTimer !== undefined) {
      window.clearTimeout(prevTimer);
    }

    setLitCells((prev) => (prev[cellKey] ? prev : { ...prev, [cellKey]: true }));

    const timeoutId = window.setTimeout(() => {
      litTimersRef.current.delete(cellKey);
      setLitCells((prev) => {
        if (!prev[cellKey]) return prev;
        const next = { ...prev };
        delete next[cellKey];
        return next;
      });
    }, TRAIL_DURATION_MS);

    litTimersRef.current.set(cellKey, timeoutId);
  };

  const handleHeroPointerLeave = () => {
    lastCellRef.current = null;
  };

  const collectionData = MM_DATA.collaborativeBooks[0];
  const waMessage =
    "Hola Mentes Maestras Editorial, quiero apartar mi lugar y recibir la ficha técnica e inversión de '100 Mujeres Cambiando el Mundo'.";

  const renderChessCells = (cols: number, count: number, poolOffset: number) =>
    Array.from({ length: count }, (_, idx) => {
      const row = Math.floor(idx / cols);
      const col = idx % cols;
      const isPhotoSquare = (row + col) % 2 === 1;
      const cellKey = `${cols}:${idx}`;
      const isLit = Boolean(litCells[cellKey]);

      if (!isPhotoSquare) {
        return (
          <div
            key={cellKey}
            aria-hidden="true"
            className={cn(
              "border transition-all ease-out",
              isLit
                ? "border-[#0A0A0E]/16 bg-[#EFEFF2]/90 duration-150"
                : "border-black/[0.11] bg-white duration-1000",
            )}
          />
        );
      }

      const portrait = WOMEN_PORTRAITS[slotPortraits[poolOffset + idx] % WOMEN_PORTRAITS.length];
      const isAmbientHidden = Boolean(hiddenSlots[cellKey]);
      const showSubtlePortrait = isLit || !isAmbientHidden;

      return (
        <div
          key={cellKey}
          aria-hidden="true"
          className={cn(
            "relative overflow-hidden border bg-[#F2F2F4] transition-all ease-out",
            isLit
              ? "border-[#0A0A0E]/20 ring-1 ring-inset ring-[#D4D4DA] duration-150"
              : "border-black/[0.12] duration-1000",
          )}
        >
          <img
            src={portrait.src}
            alt=""
            style={PORTRAIT_MASK_STYLE}
            className={cn(
              "h-full w-full object-cover object-top mix-blend-multiply grayscale brightness-[1.08] contrast-[0.94] transition-all ease-out",
              isLit ? "duration-150" : "duration-700",
              showSubtlePortrait
                ? isLit
                  ? "scale-[1.03] opacity-[0.53]"
                  : "scale-100 opacity-[0.31]"
                : "scale-90 opacity-0",
            )}
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-white/20" />
        </div>
      );
    });

  return (
    <section
      ref={heroRef}
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      data-character-pose="idea"
      data-character-theme="light"
      data-character-tip="Escribiendo..."
      className="relative overflow-hidden border-b border-black/10 bg-white py-16 text-[#0A0A0E] sm:py-20"
    >
      {/* Cuadrícula tipo ajedrez compacta e interactiva con retratos velados */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:grid"
        style={{
          gridTemplateColumns: `repeat(${DESKTOP_COLS}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${DESKTOP_ROWS}, minmax(0, 1fr))`,
        }}
      >
        {renderChessCells(DESKTOP_COLS, DESKTOP_CELL_COUNT, 0)}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid md:hidden"
        style={{
          gridTemplateColumns: `repeat(${MOBILE_COLS}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${MOBILE_ROWS}, minmax(0, 1fr))`,
        }}
      >
        {renderChessCells(MOBILE_COLS, MOBILE_CELL_COUNT, DESKTOP_CELL_COUNT)}
      </div>

      {/* Capas de degradado envolvente: protegen el texto central y dirigen la vista al libro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_76%_at_50%_50%,rgba(255,255,255,0.99)_0%,rgba(255,255,255,0.95)_48%,rgba(255,255,255,0.72)_74%,rgba(255,255,255,0.18)_100%)] md:bg-[radial-gradient(ellipse_62%_78%_at_50%_50%,rgba(255,255,255,0.99)_0%,rgba(255,255,255,0.95)_46%,rgba(255,255,255,0.68)_72%,rgba(255,255,255,0.12)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/90 via-transparent to-white/90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_54%,rgba(232,232,238,0.45)_0%,transparent_44%)]"
      />

      {/* Composición central vertical: Arriba Gancho -> En medio Libro 3D -> Abajo CTA */}
      <div className="container relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 text-center">
        {/* 1. ARRIBA: GANCHO */}
        <nav
          className="mb-4 flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-[#43434D]"
          aria-label="Ruta de navegación"
        >
          <Link to="/" className="hover:text-[#0A0A0E]">
            Inicio
          </Link>
          <span>/</span>
          <Link to="/se-autor" className="hover:text-[#0A0A0E]">
            Libros Colaborativos
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#0A0A0E]">100 Mujeres Cambiando el Mundo</span>
        </nav>

        <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-white/95 px-4 py-1.5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[#0A0A0E] shadow-sm">
          <span className="h-2 w-2 rounded-full bg-[#D4AF37]" aria-hidden="true" />
          100 Mujeres Cambiando el Mundo · Convocatoria de Élite
        </span>

        <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.2rem,5vw,3.9rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[#0A0A0E]">
          Tu voz trabajando por ti{" "}
          <span className="bg-gradient-to-r from-[#8F6510] via-[#C6972C] to-[#8F6510] bg-clip-text font-normal italic text-transparent">
            en habitaciones a las que aún no has entrado.
          </span>
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#43434D] sm:text-lg">
          En un mundo saturado de contenido efímero, las verdaderas líderes no compiten por likes:
          construyen activos de autoridad. Integra tu capítulo junto a 99 mujeres extraordinarias con
          el respaldo de <strong className="text-[#0A0A0E]">Mentes Maestras Editorial</strong> y{" "}
          <strong className="text-[#0A0A0E]">Fundación Chingonas y Poderosas</strong>.
        </p>

        {/* 2. EN MEDIO: MOCKUP 3D DE 100 MUJERES */}
        <motion.div
          className="relative my-6 flex items-center justify-center sm:my-8"
          whileHover={prefersReduced ? undefined : { y: -6, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
        >
          <img
            src="/assets/img/sello-mm.png"
            alt="Sello oficial de Mentes Maestras Editorial"
            className="pointer-events-none absolute right-2 top-1 z-20 h-14 w-14 object-contain drop-shadow-[0_12px_22px_rgba(7,7,9,0.22)] sm:right-5 sm:top-2 sm:h-[72px] sm:w-[72px]"
          />
          <img
            src="/assets/img/book-mockup-collab.webp"
            alt="Ejemplar 3D de 100 Mujeres Cambiando el Mundo: El método para vivir sin miedo"
            className="h-auto w-[300px] select-none object-contain drop-shadow-[0_24px_34px_rgba(7,7,9,0.20)] sm:w-[370px] md:w-[420px]"
          />
        </motion.div>

        {/* 3. ABAJO: CTA PRINCIPAL Y MICRO-GARANTÍAS */}
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <MagneticButton
            onClick={openModal}
            variant="primary"
            size="lg"
            className="border-[#D4AF37]/60 hover:border-[#D4AF37]"
          >
            Postularme como una de las 100 →
          </MagneticButton>
          <MagneticButton
            href="#codigo-cien"
            variant="outline"
            size="lg"
            className="border-[#0A0A0E]/80 bg-white/90 text-[#0A0A0E] backdrop-blur-sm hover:bg-[#F3F3F5]"
          >
            Descargar guía gratis «Código Cien» ↓
          </MagneticButton>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-semibold text-[#43434D]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0E]" aria-hidden="true" />
            Edición y corrección profesional
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" aria-hidden="true" />
            Embudo QR en tu capítulo
          </span>
          <a
            href={collectionData.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#0A0A0E] underline underline-offset-4 hover:text-[#43434D]"
          >
            Ficha técnica PDF ↗
          </a>
          <a
            href={waLink(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#0A0A0E] underline underline-offset-4 hover:text-[#43434D]"
          >
            WhatsApp ↗
          </a>
        </div>
      </div>
    </section>
  );
}
