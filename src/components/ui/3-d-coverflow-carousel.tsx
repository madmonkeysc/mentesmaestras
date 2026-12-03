import React, { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export interface CarouselItem {
  id?: string;
  tag?: string;
  priceLabel?: string;
  author?: string;
  isFree?: boolean;
  titleLine1: string;
  titleLine2?: string;
  desc?: string;
  img: string;
  ctaText?: string;
  ctaUrl?: string;
}

export interface CoverFlowCarouselProps {
  items?: CarouselItem[];
  sectionLabel?: string;
  autoplay?: boolean;
  autoplayDelay?: number;
  scrollControl?: boolean;
  headerContent?: React.ReactNode;
  footerContent?: React.ReactNode;
  id?: string;
  sectionProps?: React.HTMLAttributes<HTMLElement> & {
    [key: `data-${string}`]: string | undefined;
  };
  className?: string;
  embedded?: boolean;
  onCtaClick?: (item: CarouselItem) => void;
  onActiveChange?: (item: CarouselItem, index: number, isManual: boolean) => void;
}

const DEFAULT_BOOK_ITEMS: CarouselItem[] = [
  {
    id: "100-mujeres-cambiando-el-mundo",
    tag: "Próximo lanzamiento",
    priceLabel: "Próximo lanzamiento",
    author: "100 Coautoras · Mentes Maestras",
    titleLine1: "100 Mujeres Cambiando el Mundo",
    titleLine2: "El método para vivir sin miedo",
    desc: "Obra colaborativa insignia en alianza con Chingonas y Poderosas.",
    img: "/assets/img/covers/100-mujeres.webp",
    ctaText: "Conocer 100 Mujeres",
    ctaUrl: "/100-mujeres",
  },
  {
    id: "fracasa",
    tag: "Destacado",
    priceLabel: "$407 MXN",
    author: "10 Coautores · Mentes Maestras",
    titleLine1: "¡Fracasa!",
    titleLine2: "Porque el éxito comienza con un tropiezo",
    desc: "Convierte los tropiezos en criterio estratégico y autoridad real.",
    img: "/assets/img/covers/fracasa.webp",
    ctaText: "Ver libro y 10 autores",
    ctaUrl: "/fracasa",
  },
  {
    id: "renuncia",
    tag: "Amazon",
    priceLabel: "$297 MXN",
    author: "10 Coautores · Mentes Maestras",
    titleLine1: "Renuncia",
    titleLine2: "Somos Recursos Humanos",
    desc: "Escrito por 10 especialistas en gestión del talento.",
    img: "/assets/img/covers/renuncia.webp",
    ctaText: "Ver libro y 10 autores",
    ctaUrl: "/renuncia",
  },
  {
    id: "el-ultimo-fracaso",
    tag: "Obra destacada",
    priceLabel: "Consultar edición",
    author: "Humberto Carosilva",
    titleLine1: "El Último Fracaso",
    titleLine2: "50 prompts para emprender tu imperio",
    desc: "Fracasos, secretos y hacks aplicados por Humberto Carosilva.",
    img: "/assets/img/covers/el-ultimo-fracaso.webp",
    ctaText: "Quiero este libro",
    ctaUrl: "/catalogo#el-ultimo-fracaso",
  },
];

export function CoverFlowCarousel({
  items = DEFAULT_BOOK_ITEMS,
  sectionLabel,
  autoplay = true,
  autoplayDelay = 4200,
  scrollControl = true,
  headerContent,
  footerContent,
  id,
  sectionProps,
  className = "",
  embedded = false,
  onCtaClick,
  onActiveChange,
}: CoverFlowCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isCompact, setIsCompact] = useState(false);

  const rootRef = useRef<HTMLElement>(null);
  const touchStartX = useRef(0);
  const lastWheelAt = useRef(0);
  const lastScrollY = useRef(0);
  const scrollAccum = useRef(0);
  const isManualRef = useRef(false);
  const mountedRef = useRef(false);

  const prefersReduced = useReducedMotion();
  const total = items.length;

  useEffect(() => {
    const checkSize = () => setIsCompact(window.innerWidth < 640);
    checkSize();
    window.addEventListener("resize", checkSize, { passive: true });
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  const stepBy = useCallback(
    (delta: number, isManual: boolean) => {
      if (total <= 1) return;
      isManualRef.current = isManual;
      setCurrentIndex((prev) => (((prev + delta) % total) + total) % total);
    },
    [total]
  );

  const selectIndex = useCallback(
    (nextIdx: number, isManual: boolean) => {
      if (total <= 0) return;
      isManualRef.current = isManual;
      setCurrentIndex(((nextIdx % total) + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    if (onActiveChange && items[currentIndex]) {
      onActiveChange(items[currentIndex], currentIndex, isManualRef.current);
    }
  }, [currentIndex, items, onActiveChange]);

  // Autoplay
  useEffect(() => {
    if (!autoplay || isHovered || prefersReduced || total <= 1) return;
    const interval = window.setInterval(() => {
      stepBy(1, false);
    }, autoplayDelay);
    return () => window.clearInterval(interval);
  }, [autoplay, autoplayDelay, isHovered, prefersReduced, stepBy, total]);

  // Avance suave con scroll vertical mientras el hero esté visible
  useEffect(() => {
    if (!scrollControl || embedded || prefersReduced || total <= 1) return;
    lastScrollY.current = window.scrollY;
    scrollAccum.current = 0;

    const onScroll = () => {
      const currentY = window.scrollY;
      const dy = currentY - lastScrollY.current;
      lastScrollY.current = currentY;

      const el = rootRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.bottom > 80 && rect.top < window.innerHeight;
      if (!inView) {
        scrollAccum.current = 0;
        return;
      }

      scrollAccum.current += dy;
      const threshold = 110;
      if (scrollAccum.current >= threshold) {
        scrollAccum.current -= threshold;
        stepBy(1, false);
      } else if (scrollAccum.current <= -threshold) {
        scrollAccum.current += threshold;
        stepBy(-1, false);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [embedded, prefersReduced, scrollControl, stepBy, total]);

  // Teclado ArrowLeft / ArrowRight fuera de inputs
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowLeft") stepBy(-1, true);
      if (e.key === "ArrowRight") stepBy(1, true);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [stepBy]);

  const handleWheel = (e: React.WheelEvent) => {
    if (!scrollControl || prefersReduced || total <= 1) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 22) {
      const now = Date.now();
      if (now - lastWheelAt.current < 420) return;
      lastWheelAt.current = now;
      stepBy(e.deltaX > 0 ? 1 : -1, true);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) {
      stepBy(diff < 0 ? 1 : -1, true);
    }
  };

  if (!items || items.length === 0) return null;

  const activeItem = items[currentIndex] ?? items[0];
  const step1X = isCompact ? 185 : 290;
  const step2X = isCompact ? 335 : 515;
  const transitionStyle = prefersReduced
    ? "opacity 150ms ease"
    : "all 760ms cubic-bezier(0.25, 1, 0.5, 1)";

  const stageMarkup = (
    <div
      className={`relative z-10 flex w-full flex-col items-center select-none ${
        embedded ? "" : "mx-auto max-w-6xl px-4"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {headerContent && <div className="mb-4 w-full">{headerContent}</div>}

      {sectionLabel && (
        <div className="mb-4 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-[#FCF200]/60"
          />
          <h3 className="m-0 font-mono text-xs font-medium text-[#FCF200]">
            {sectionLabel}
          </h3>
          <span
            aria-hidden="true"
            className="h-px w-8 bg-[#FCF200]/60"
          />
        </div>
      )}

      {/* 3D Coverflow Stage: portadas limpias 2:3 con degradado negro inferior en el libro activo */}
      <div
        className="relative flex h-[400px] w-full items-center justify-center sm:h-[468px] lg:h-[510px]"
        style={{ perspective: "1400px" }}
      >
        {items.map((item, idx) => {
          const offset = (idx - currentIndex + total) % total;

          let transform = "translateX(0px) scale(0.4) rotateY(0deg)";
          let opacity = 0;
          let zIndex = 0;
          let filter = "brightness(0.35) blur(2px)";
          let isCenter = false;

          if (offset === 0) {
            isCenter = true;
            transform = "translateX(0px) scale(1) rotateY(0deg)";
            opacity = 1;
            zIndex = 30;
            filter = "brightness(1)";
          } else if (offset === 1) {
            transform = `translateX(${step1X}px) scale(0.82) rotateY(-24deg)`;
            opacity = 0.74;
            zIndex = 20;
            filter = "brightness(0.75)";
          } else if (offset === 2) {
            transform = `translateX(${step2X}px) scale(0.66) rotateY(-38deg)`;
            opacity = 0.44;
            zIndex = 10;
            filter = "brightness(0.55) blur(1px)";
          } else if (offset === total - 1) {
            transform = `translateX(-${step1X}px) scale(0.82) rotateY(24deg)`;
            opacity = 0.74;
            zIndex = 20;
            filter = "brightness(0.75)";
          } else if (offset === total - 2) {
            transform = `translateX(-${step2X}px) scale(0.66) rotateY(38deg)`;
            opacity = 0.44;
            zIndex = 10;
            filter = "brightness(0.55) blur(1px)";
          }

          return (
            <div
              key={item.id ?? `${item.titleLine1}-${idx}`}
              onClick={() => {
                if (!isCenter) {
                  selectIndex(idx, true);
                } else if (onCtaClick) {
                  onCtaClick(item);
                }
              }}
              role={!isCenter ? "button" : undefined}
              tabIndex={!isCenter ? 0 : -1}
              aria-label={!isCenter ? `Enfocar ${item.titleLine1}` : undefined}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  if (!isCenter) selectIndex(idx, true);
                  else onCtaClick?.(item);
                }
              }}
              className="h-[372px] w-[248px] sm:h-[438px] sm:w-[292px] lg:h-[480px] lg:w-[320px]"
              style={{
                position: "absolute",
                borderRadius: "16px",
                overflow: "hidden",
                backgroundColor: "#171615",
                border: isCenter
                  ? "1px solid rgba(252, 242, 0, 0.45)"
                  : "1px solid rgba(243, 241, 236, 0.12)",
                transform,
                opacity,
                zIndex,
                filter,
                transformOrigin: "center center",
                transition: transitionStyle,
                boxShadow: isCenter
                  ? "0 24px 56px rgba(0,0,0,0.75)"
                  : "0 12px 28px rgba(0,0,0,0.45)",
                cursor: "pointer",
              }}
            >
              <img
                src={item.img}
                alt={`Portada de ${item.titleLine1}`}
                className="h-full w-full object-cover"
              />

              {/* Degradado negro inferior: aparece solo en el libro enfocado al centro */}
              <div
                aria-hidden={!isCenter}
                className="absolute inset-x-0 bottom-0 z-20 flex flex-col justify-end px-5 pb-5 pt-24 text-left"
                style={{
                  background:
                    "linear-gradient(to top, rgba(12,11,10,0.98) 0%, rgba(12,11,10,0.88) 44%, rgba(12,11,10,0.4) 76%, transparent 100%)",
                  opacity: isCenter ? 1 : 0,
                  transform: isCenter ? "translateY(0)" : "translateY(14px)",
                  pointerEvents: isCenter ? "auto" : "none",
                  transition: prefersReduced
                    ? "opacity 150ms ease"
                    : "opacity 420ms ease, transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <p className="m-0 font-display text-[1.42rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#F3F1EC] sm:text-[1.65rem]">
                  {item.titleLine1}
                </p>

                {item.author && (
                  <p className="mb-0 mt-1 font-mono text-xs text-[#ABA69D]">
                    {item.author}
                    {item.isFree && (
                      <span className="ml-2 font-medium text-[#FCF200]">· Gratuito</span>
                    )}
                  </p>
                )}

                <div className="mt-3.5 flex items-center">
                  <button
                    type="button"
                    tabIndex={isCenter ? 0 : -1}
                    onClick={(e) => {
                      e.stopPropagation();
                      onCtaClick?.(item);
                    }}
                    className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#FCF200] px-3.5 text-xs font-medium text-[#0C0B0A] transition-colors duration-150 hover:bg-[#EAE000]"
                  >
                    <span>
                      {item.ctaText || (item.isFree ? "Lo quiero gratis" : "Quiero este libro")}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        <button
          type="button"
          onClick={() => stepBy(-1, true)}
          aria-label="Libro anterior"
          className="absolute left-1 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg border border-white/[0.14] bg-[#141311]/90 text-[#F3F1EC] transition-colors duration-150 hover:border-white/[0.3] hover:text-[#FCF200] sm:left-4 sm:h-11 sm:w-11"
        >
          <ChevronLeft className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => stepBy(1, true)}
          aria-label="Siguiente libro"
          className="absolute right-1 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg border border-white/[0.14] bg-[#141311]/90 text-[#F3F1EC] transition-colors duration-150 hover:border-white/[0.3] hover:text-[#FCF200] sm:right-4 sm:h-11 sm:w-11"
        >
          <ChevronRight className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="z-30 mt-6 flex flex-wrap items-center justify-center gap-2">
        {items.map((item, idx) => {
          const active = idx === currentIndex;
          return (
            <button
              key={item.id ?? idx}
              type="button"
              onClick={() => selectIndex(idx, true)}
              aria-label={`Ir al libro ${idx + 1}: ${item.titleLine1}`}
              style={{
                height: "6px",
                width: active ? "24px" : "6px",
                borderRadius: "4px",
                backgroundColor: active ? "#FCF200" : "rgba(243,241,236,0.28)",
                border: "none",
                cursor: "pointer",
                transition: prefersReduced
                  ? "none"
                  : "width 240ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms ease",
              }}
            />
          );
        })}
      </div>

      {footerContent && <div className="mt-6 w-full">{footerContent}</div>}
    </div>
  );

  if (embedded) {
    return <div className={`relative w-full ${className}`}>{stageMarkup}</div>;
  }

  return (
    <section
      id={id}
      ref={rootRef}
      {...sectionProps}
      className={`relative flex min-h-[calc(100vh-64px)] w-full items-center justify-center overflow-hidden bg-[#0C0B0A] py-8 text-[#F3F1EC] sm:py-10 ${className}`}
    >
      {/* Full-bleed Ambient Cover Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src={activeItem.img}
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-110 object-cover transition-opacity duration-700"
          style={{ filter: "brightness(0.2) blur(32px)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, rgba(12,11,10,0.42) 0%, rgba(12,11,10,0.96) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, #0C0B0A 0%, rgba(12,11,10,0.75) 10%, transparent 24%)",
          }}
        />
      </div>
      {stageMarkup}
    </section>
  );
}

export const Component = CoverFlowCarousel;
export default CoverFlowCarousel;
