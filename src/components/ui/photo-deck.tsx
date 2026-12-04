import * as React from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useScroll,
  useSpring,
  useMotionValueEvent,
  animate,
  type PanInfo,
  type MotionValue,
} from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/* ---------- odometer ---------- */

function Reel({ digit, lh }: { digit: number; lh: number }) {
  return (
    <span className="inline-block overflow-hidden align-top" style={{ height: lh }}>
      <motion.span
        className="flex flex-col"
        initial={false}
        animate={{ y: -digit * lh }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        {Array.from({ length: 10 }).map((_, d) => (
          <span key={d} className="block text-center" style={{ height: lh, lineHeight: `${lh}px` }}>
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function Odometer({ value, size = 15, pad = 2 }: { value: number; size?: number; pad?: number }) {
  const lh = Math.round(size * 1.2);
  const chars = String(value).padStart(pad, "0").split("");
  return (
    <span
      className="inline-flex tabular-nums"
      style={{ fontSize: size, height: lh }}
      role="img"
      aria-label={String(value)}
    >
      <span aria-hidden="true" className="inline-flex select-none">
        {chars.map((c, i) => (
          <Reel key={chars.length - i} digit={Number(c)} lh={lh} />
        ))}
      </span>
    </span>
  );
}

/* ---------- shared types ---------- */

export interface DeckPhoto {
  src: string;
  title: string;
  place: string;
  note?: string;
  actions?: React.ReactNode;
}

export interface PhotoDeckProps {
  photos: DeckPhoto[];
  heading?: string;
  theme?: "dark" | "light";
  aspect?: "book" | "photo";
  scrollDriven?: boolean;
  className?: string;
}

const tilt = [-2.5, 3, -4, 2];

/* ---------- scroll-driven deck card ---------- */

interface ScrollDeckCardProps {
  photo: DeckPhoto;
  cardIndex: number;
  total: number;
  progress: MotionValue<number>;
  activeIndex: number;
  dark: boolean;
  onStep: (delta: number) => void;
}

function ScrollDeckCard({
  photo,
  cardIndex,
  total,
  progress,
  activeIndex,
  dark,
  onStep,
}: ScrollDeckCardProps) {
  const rel = useTransform(progress, (v) => cardIndex - v);
  const x = useTransform(rel, [-1, -0.05, 0, 1], [460, 20, 0, 0]);
  const y = useTransform(rel, [-1, 0, 1, 2, 3], [24, 0, -18, -36, -54]);
  const scale = useTransform(rel, [-1, 0, 1, 2, 3], [0.94, 1, 0.955, 0.91, 0.865]);
  const rotate = useTransform(rel, [-1, 0, 1, 2, 3], [15, 0, 3, -4, 2]);
  const opacity = useTransform(rel, [-0.88, -0.45, 0, 2, 3], [0, 1, 1, 1, 0]);

  const isActive = activeIndex === cardIndex;

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const dx = info.offset.x;
    const vx = info.velocity.x;
    if (dx < -60 || (vx < -500 && dx < -25)) {
      onStep(1);
    } else if (dx > 60 || (vx > 500 && dx > 25)) {
      onStep(-1);
    }
  };

  return (
    <motion.div
      className={cn("absolute inset-0", !isActive && "pointer-events-none")}
      style={{
        zIndex: total - cardIndex,
        x,
        y,
        scale,
        rotate,
        opacity,
      }}
    >
      <motion.div
        className={cn(
          "h-full w-full overflow-hidden",
          dark
            ? "rounded-[14px] border-[4px] border-white/15 bg-[#09090D] shadow-[0_24px_54px_rgba(0,0,0,0.65)]"
            : "rounded-[12px] border-[6px] border-white bg-white shadow-xl",
          isActive && "cursor-grab touch-pan-y active:cursor-grabbing",
        )}
        drag={isActive ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.22}
        onDragEnd={isActive ? handleDragEnd : undefined}
      >
        <img
          src={photo.src}
          alt={photo.title}
          draggable={false}
          className="h-full w-full rounded-[8px] object-cover"
        />
      </motion.div>
    </motion.div>
  );
}

/* ---------- scroll-driven sticky deck ---------- */

function ScrollPhotoDeck({
  photos,
  heading = "Obras destacadas",
  theme = "dark",
  aspect = "book",
  className,
}: Omit<PhotoDeckProps, "scrollDriven">) {
  const runwayRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start 84px", "end end"],
  });

  const mappedProgress = useTransform(scrollYProgress, [0.06, 0.92], [0, photos.length - 1]);
  const smoothProgress = useSpring(mappedProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.5,
  });

  useMotionValueEvent(mappedProgress, "change", (latest) => {
    const idx = Math.max(0, Math.min(photos.length - 1, Math.round(latest)));
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  const scrollToIndex = React.useCallback(
    (targetIdx: number) => {
      const el = runwayRef.current;
      if (!el || photos.length <= 1) return;
      const clamped = Math.max(0, Math.min(photos.length - 1, targetIdx));
      const rect = el.getBoundingClientRect();
      const runwayTop = rect.top + window.scrollY;
      const startY = runwayTop - 84;
      const endY = runwayTop + el.offsetHeight - window.innerHeight;
      const rawTarget = 0.06 + (clamped / (photos.length - 1)) * 0.86;
      const destY = startY + rawTarget * Math.max(0, endY - startY);
      window.scrollTo({ top: destY, behavior: "smooth" });
    },
    [photos.length],
  );

  const onStep = React.useCallback(
    (delta: number) => {
      scrollToIndex(activeIndex + delta);
    },
    [activeIndex, scrollToIndex],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToIndex(activeIndex + 1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToIndex(activeIndex - 1);
    }
  };

  const current = photos[activeIndex] ?? photos[0];
  const dark = theme === "dark";

  return (
    <div
      ref={runwayRef}
      className="relative w-full"
      style={{ height: `${photos.length * 95}vh` }}
    >
      <div className="sticky top-[72px] flex min-h-[calc(100svh-72px)] items-center py-4 sm:top-[84px] sm:min-h-[calc(100svh-84px)] sm:py-6">
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={heading}
          onKeyDown={onKeyDown}
          className={cn(
            "grid w-full grid-cols-1 items-center gap-6 overflow-hidden outline-none md:grid-cols-[1fr_1fr] md:gap-10",
            dark
              ? "rounded-2xl border border-white/[0.08] bg-[#171615] p-5 text-[#F3F1EC] focus-visible:ring-2 focus-visible:ring-[#FCF200]/40 sm:p-8 md:px-12 md:py-10"
              : "rounded-2xl border border-black/[0.08] bg-[#F7F5F0] p-5 text-[#161513] focus-visible:ring-2 focus-visible:ring-black/15 sm:p-8 md:px-14 md:py-10",
            className,
          )}
        >
          {/* copy column */}
          <div className="flex h-full flex-col justify-between gap-5 md:gap-8 md:py-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p
                className={cn(
                  dark
                    ? "font-mono text-xs text-[#ABA69D]"
                    : "text-[15px] text-black/55",
                )}
              >
                {heading}
              </p>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Progreso de libros">
                {photos.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-label={`Ir al libro ${idx + 1}: ${item.title}`}
                      onClick={() => scrollToIndex(idx)}
                      className={cn(
                        "h-1.5 rounded-sm transition-[width,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        selected
                          ? dark
                            ? "w-6 bg-[#FCF200]"
                            : "w-6 bg-[#161513]"
                          : dark
                            ? "w-2.5 bg-white/20 hover:bg-white/40"
                            : "w-2.5 bg-black/15 hover:bg-black/35",
                      )}
                    />
                  );
                })}
              </div>
            </div>

            <div className="min-h-[210px] md:min-h-[295px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeIndex}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } }, exit: {} }}
                >
                  <div className="overflow-hidden pb-1">
                    <motion.h3
                      className={cn(
                        dark
                          ? "font-display text-[clamp(24px,3vw,40px)] font-medium leading-[1.06] tracking-[-0.025em] text-[#F3F1EC]"
                          : "font-display text-[clamp(26px,3.2vw,42px)] font-medium leading-[1.06] tracking-[-0.025em] text-[#161513]",
                      )}
                      variants={{
                        hidden: { y: "100%" },
                        show: { y: "0%", transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
                        exit: { y: "-100%", transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] } },
                      }}
                    >
                      {current.title}
                    </motion.h3>
                  </div>
                  <motion.p
                    className={cn(
                      dark
                        ? "mt-2.5 font-mono text-xs text-[#FCF200]"
                        : "mt-3 text-[16px] text-[#55514B]",
                    )}
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
                      exit: { opacity: 0, transition: { duration: 0.16 } },
                    }}
                  >
                    {current.place}
                  </motion.p>
                  {current.note && (
                    <motion.p
                      className={cn(
                        dark
                          ? "mt-3 max-w-[44ch] text-sm leading-relaxed text-[#ABA69D] sm:text-[15px]"
                          : "mt-2.5 max-w-[38ch] text-[15px] leading-relaxed text-[#55514B]",
                      )}
                      variants={{
                        hidden: { opacity: 0, y: 10 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.42, 0, 0, 1] } },
                        exit: { opacity: 0, transition: { duration: 0.16 } },
                      }}
                    >
                      {current.note}
                    </motion.p>
                  )}
                  {current.actions && (
                    <motion.div
                      className="mt-5 flex flex-wrap gap-3"
                      variants={{
                        hidden: { opacity: 0, y: 10 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.42, 0, 0, 1] } },
                        exit: { opacity: 0, transition: { duration: 0.16 } },
                      }}
                    >
                      {current.actions}
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={cn("flex items-center gap-1.5 text-[15px]", dark ? "text-white" : "text-black")}>
                  <Odometer value={activeIndex + 1} />
                  <span className={dark ? "text-white/35" : "text-black/35"}>/</span>
                  <span className={cn("tabular-nums", dark ? "text-white/35" : "text-black/35")}>
                    {String(photos.length).padStart(2, "0")}
                  </span>
                </div>
                {dark && (
                  <span className="hidden text-xs text-white/45 sm:inline">
                    Haz scroll para pasar los libros
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onStep(-1)}
                  disabled={activeIndex === 0}
                  aria-label="Libro anterior"
                  className={cn(
                    "grid size-10 place-items-center rounded-lg transition-colors duration-150 sm:size-11 disabled:pointer-events-none disabled:opacity-30",
                    dark
                      ? "border border-white/[0.12] bg-white/[0.04] text-[#F3F1EC] hover:bg-white/[0.09]"
                      : "border border-black/[0.1] bg-white text-[#161513] hover:bg-black/[0.04]",
                  )}
                >
                  <ArrowLeft className="size-[18px]" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => onStep(1)}
                  disabled={activeIndex === photos.length - 1}
                  aria-label="Siguiente libro"
                  className={cn(
                    "grid size-10 place-items-center rounded-lg transition-colors duration-150 sm:size-11 disabled:pointer-events-none disabled:opacity-35",
                    dark
                      ? "bg-[#FCF200] text-[#0C0B0A] hover:bg-[#EAE000]"
                      : "bg-[#161513] text-[#FAF8F4] hover:bg-[#2A2824]",
                  )}
                >
                  <ArrowRight className="size-[18px]" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>

          {/* stacked scroll deck */}
          <div
            className={cn(
              "relative mx-auto mt-2 w-full select-none md:mt-4",
              aspect === "book"
                ? "aspect-[2/3] max-w-[185px] sm:max-w-[235px] md:max-w-[295px]"
                : "aspect-[4/5] max-w-[210px] sm:max-w-[260px] md:max-w-[330px]",
            )}
          >
            {photos
              .map((photo, cardIndex) => ({ photo, cardIndex }))
              .reverse()
              .map(({ photo, cardIndex }) => (
                <ScrollDeckCard
                  key={photo.src + cardIndex}
                  photo={photo}
                  cardIndex={cardIndex}
                  total={photos.length}
                  progress={smoothProgress}
                  activeIndex={activeIndex}
                  dark={dark}
                  onStep={onStep}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- interactive click/drag deck (default mode) ---------- */

function InteractivePhotoDeck({
  photos,
  heading = "Obras destacadas",
  theme = "dark",
  aspect = "book",
  className,
}: Omit<PhotoDeckProps, "scrollDriven">) {
  const [order, setOrder] = React.useState(() => photos.map((_, i) => i));
  const [index, setIndex] = React.useState(0);
  const [leaving, setLeaving] = React.useState<{ id: number; dir: 1 | -1 } | null>(null);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-14, 0, 14]);
  const busy = React.useRef(false);
  const entering = React.useRef(false);

  const next = React.useCallback(
    (dir: 1 | -1 = 1) => {
      if (busy.current || photos.length <= 1) return;
      busy.current = true;
      const top = order[0];
      setLeaving({ id: top, dir });
      animate(x, dir * 520, { duration: 0.5, ease: [0.42, 0, 1, 1] }).then(() => {
        setOrder((o) => [...o.slice(1), o[0]]);
        setIndex((i) => (i + 1) % photos.length);
        x.set(0);
        setLeaving(null);
        busy.current = false;
      });
    },
    [order, photos.length, x],
  );

  const prev = React.useCallback(() => {
    if (busy.current || photos.length <= 1) return;
    busy.current = true;
    entering.current = true;
    setLeaving({ id: order[order.length - 1], dir: -1 });
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
    setIndex((i) => (i - 1 + photos.length) % photos.length);
  }, [order, photos.length]);

  useIsomorphicLayoutEffect(() => {
    if (!entering.current) return;
    entering.current = false;
    x.set(-520);
    animate(x, 0, { duration: 0.65, ease: [0.16, 1, 0.3, 1] }).then(() => {
      setLeaving(null);
      busy.current = false;
    });
  }, [order, x]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const { x: dx } = info.offset;
    const v = info.velocity.x;
    const flick = Math.abs(v) > 600 && Math.abs(dx) > 40 && Math.sign(v) === Math.sign(dx);
    if (Math.abs(dx) > 120 || flick) next(dx > 0 ? 1 : -1);
    else animate(x, 0, { type: "spring", stiffness: 420, damping: 32 });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next(1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  const current = photos[order[0]];
  const visible = order.slice(0, 4);
  const dark = theme === "dark";

  return (
    <div
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={heading}
      onKeyDown={onKeyDown}
      className={cn(
        "grid w-full grid-cols-1 items-center gap-10 overflow-hidden outline-none md:grid-cols-[1fr_1fr]",
        dark
          ? "rounded-2xl border border-white/[0.08] bg-[#171615] p-6 text-[#F3F1EC] focus-visible:ring-2 focus-visible:ring-[#FCF200]/40 md:px-12 md:py-10"
          : "rounded-2xl border border-black/[0.08] bg-[#F7F5F0] p-6 text-[#161513] focus-visible:ring-2 focus-visible:ring-black/15 md:px-14 md:py-10",
        className,
      )}
    >
      {/* copy column */}
      <div className="flex h-full flex-col justify-between gap-8 md:py-4">
        <p
          className={cn(
            dark
              ? "font-mono text-xs text-[#ABA69D]"
              : "text-[15px] text-[#736E66]",
          )}
        >
          {heading}
        </p>

        <div className={cn(dark ? "min-h-[290px] sm:min-h-[300px]" : "min-h-[230px]")}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={order[0]}
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } }, exit: {} }}
            >
              <div className="overflow-hidden pb-1">
                <motion.h3
                  className={cn(
                    dark
                      ? "font-display text-[clamp(26px,3.1vw,40px)] font-medium leading-[1.06] tracking-[-0.025em] text-[#F3F1EC]"
                      : "font-display text-[clamp(30px,3.3vw,44px)] font-medium leading-[1.06] tracking-[-0.025em] text-[#161513]",
                  )}
                  variants={{
                    hidden: { y: "100%" },
                    show: { y: "0%", transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                    exit: { y: "-100%", transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } },
                  }}
                >
                  {current.title}
                </motion.h3>
              </div>
              <motion.p
                className={cn(
                  dark
                    ? "mt-3 font-mono text-xs text-[#FCF200]"
                    : "mt-4 text-[17px] text-[#55514B]",
                )}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
                  exit: { opacity: 0, transition: { duration: 0.18 } },
                }}
              >
                {current.place}
              </motion.p>
              {current.note && (
                <motion.p
                  className={cn(
                    dark
                      ? "mt-3.5 max-w-[44ch] text-sm leading-relaxed text-[#ABA69D] sm:text-[15px]"
                      : "mt-3 max-w-[38ch] text-[15px] leading-relaxed text-[#55514B]",
                  )}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.42, 0, 0, 1] } },
                    exit: { opacity: 0, transition: { duration: 0.2 } },
                  }}
                >
                  {current.note}
                </motion.p>
              )}
              {current.actions && (
                <motion.div
                  className="mt-6 flex flex-wrap gap-3"
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.42, 0, 0, 1] } },
                    exit: { opacity: 0, transition: { duration: 0.2 } },
                  }}
                >
                  {current.actions}
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className={cn("flex items-center gap-1.5 text-[15px]", dark ? "text-white" : "text-black")}>
              <Odometer value={index + 1} />
              <span className={dark ? "text-white/35" : "text-black/35"}>/</span>
              <span className={cn("tabular-nums", dark ? "text-white/35" : "text-black/35")}>
                {String(photos.length).padStart(2, "0")}
              </span>
            </div>
            {dark && (
              <span className="hidden text-xs text-white/40 sm:inline">
                Arrastra la portada o usa ← →
              </span>
            )}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Libro anterior"
              className={cn(
                "grid size-11 place-items-center rounded-lg transition-colors duration-150",
                dark
                  ? "border border-white/[0.12] bg-white/[0.04] text-[#F3F1EC] hover:bg-white/[0.09]"
                  : "border border-black/[0.1] bg-white text-[#161513] hover:bg-black/[0.04]",
              )}
            >
              <ArrowLeft className="size-[18px]" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => next(1)}
              aria-label="Siguiente libro"
              className={cn(
                "grid size-11 place-items-center rounded-lg transition-colors duration-150",
                dark
                  ? "bg-[#FCF200] text-[#0C0B0A] hover:bg-[#EAE000]"
                  : "bg-[#161513] text-[#FAF8F4] hover:bg-[#2A2824]",
              )}
            >
              <ArrowRight className="size-[18px]" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      {/* deck */}
      <div
        className={cn(
          "relative mx-auto mt-4 w-full select-none md:mt-6",
          aspect === "book" ? "aspect-[2/3] max-w-[300px]" : "aspect-[4/5] max-w-[340px]",
        )}
      >
        {visible
          .slice()
          .reverse()
          .map((id) => {
            const depth = visible.indexOf(id);
            const isTop = depth === 0;
            const p = photos[id];
            return (
              <motion.div
                key={id}
                className={cn("absolute inset-0", !isTop && "pointer-events-none")}
                style={{ zIndex: 10 - depth }}
                initial={false}
                animate={{
                  scale: 1 - depth * 0.045,
                  y: depth * -18,
                  rotate: isTop ? 0 : tilt[depth % tilt.length],
                  opacity: depth > 2 ? 0 : 1,
                }}
                transition={{ duration: 0.7, ease: [0.42, 0, 0, 1] }}
              >
                <motion.div
                  className={cn(
                    "h-full w-full overflow-hidden",
                    dark
                      ? "rounded-2xl border border-white/[0.12] bg-[#0C0B0A] shadow-[0_18px_42px_rgba(0,0,0,0.55)]"
                      : "rounded-xl border border-black/[0.08] bg-white",
                    isTop && "cursor-grab touch-pan-y active:cursor-grabbing",
                  )}
                  style={isTop ? { x, rotate } : undefined}
                  drag={isTop && !leaving ? "x" : false}
                  dragMomentum={false}
                  onDragEnd={isTop ? onDragEnd : undefined}
                >
                  <img
                    src={p.src}
                    alt={p.title}
                    draggable={false}
                    className="h-full w-full rounded-[8px] object-cover"
                  />
                </motion.div>
              </motion.div>
            );
          })}
      </div>
    </div>
  );
}

export function PhotoDeck({ photos, scrollDriven = false, ...rest }: PhotoDeckProps) {
  if (photos.length === 0) return null;
  if (scrollDriven && photos.length > 1) {
    return <ScrollPhotoDeck photos={photos} {...rest} />;
  }
  return <InteractivePhotoDeck photos={photos} {...rest} />;
}

export default PhotoDeck;
