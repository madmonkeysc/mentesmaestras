import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { AlertTriangle, Award, BookOpen, CheckCircle2, Mic, X, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export type GravityTone = "gold" | "emerald" | "obsidian" | "cobalt" | "amber" | "crimson";

export interface GravityToastItem {
  id: string;
  metricKey?: string;
  title: string;
  subtitle: string;
  tone: GravityTone;
  weight?: number;
}

export interface ToastGravityStackProps {
  items: GravityToastItem[];
  onDismiss?: (id: string) => void;
  onHoverMetric?: (metricKey: string | null) => void;
  onLandedChange?: (landedMetricKeys: string[]) => void;
  emptyLabel?: string;
  className?: string;
}

interface BodyState {
  id: string;
  metricKey?: string;
  width: number;
  height: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  weight: number;
  landed: boolean;
  dragging: boolean;
  dragStartX: number;
  dragDx: number;
  pointerId: number | null;
}

const TONE_STYLES: Record<GravityTone, { border: string; iconColor: string; Icon: typeof Award }> = {
  gold: {
    border: "border-l-[#EAB308]",
    iconColor: "text-[#CA8A04]",
    Icon: Award,
  },
  emerald: {
    border: "border-l-[#10B981]",
    iconColor: "text-[#059669]",
    Icon: CheckCircle2,
  },
  cobalt: {
    border: "border-l-[#2563EB]",
    iconColor: "text-[#2563EB]",
    Icon: Mic,
  },
  obsidian: {
    border: "border-l-[#0A0A0E]",
    iconColor: "text-[#0A0A0E]",
    Icon: BookOpen,
  },
  amber: {
    border: "border-l-[#D97706]",
    iconColor: "text-[#D97706]",
    Icon: AlertTriangle,
  },
  crimson: {
    border: "border-l-[#0A0A0E]",
    iconColor: "text-[#0A0A0E]",
    Icon: XCircle,
  },
};

const STATIC_ANGLES = [-3.5, 2.8, -1.8, 3.2, -2.4, 1.5];

export function ToastGravityStack({
  items,
  onDismiss,
  onHoverMetric,
  onLandedChange,
  emptyLabel = "Todas las señales descartadas · Pulsa Reiniciar o + Soltar señal",
  className,
}: ToastGravityStackProps) {
  const prefersReduced = useReducedMotion();
  const trayRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const bodiesRef = useRef<Map<string, BodyState>>(new Map());
  const sizeRef = useRef<{ w: number; h: number }>({ w: 540, h: 330 });
  const spawnCounterRef = useRef(0);
  const lastLandedSigRef = useRef<string>("");
  const landedCbRef = useRef(onLandedChange);
  landedCbRef.current = onLandedChange;
  const dismissCbRef = useRef(onDismiss);
  dismissCbRef.current = onDismiss;

  const [traySize, setTraySize] = useState<{ w: number; h: number }>({ w: 540, h: 330 });

  useEffect(() => {
    const el = trayRef.current;
    if (!el) return;
    const sync = () => {
      const next = { w: Math.max(280, el.clientWidth), h: Math.max(260, el.clientHeight) };
      sizeRef.current = next;
      setTraySize((prev) => (prev.w === next.w && prev.h === next.h ? prev : next));
    };
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    sync();
    return () => ro.disconnect();
  }, []);

  const cardWidth = Math.min(390, Math.max(248, Math.round(traySize.w * 0.72)));
  const cardHeight = 64;

  // Sync incoming item list with rigid-body registry
  useEffect(() => {
    const map = bodiesRef.current;
    const currentIds = new Set(items.map((it) => it.id));
    const { w } = sizeRef.current;
    const cW = Math.min(390, Math.max(248, Math.round(w * 0.72)));

    let removedAny = false;
    for (const id of Array.from(map.keys())) {
      if (!currentIds.has(id)) {
        map.delete(id);
        removedAny = true;
      }
    }

    if (removedAny) {
      for (const body of map.values()) {
        body.vy = Math.max(body.vy, 35);
      }
    }

    items.forEach((item, orderIdx) => {
      const existing = map.get(item.id);
      if (existing) {
        existing.width = cW;
        existing.height = cardHeight;
        existing.weight = item.weight ?? 1;
        existing.metricKey = item.metricKey;
        return;
      }

      const slot = spawnCounterRef.current++;
      const jitterX = ((slot % 5) - 2) * Math.min(32, w * 0.055);
      const startX = Math.max(12, Math.min(w - cW - 12, (w - cW) / 2 + jitterX));
      const startAngle = (slot % 2 === 0 ? -1 : 1) * (3 + (slot % 3) * 1.8);

      map.set(item.id, {
        id: item.id,
        metricKey: item.metricKey,
        width: cW,
        height: cardHeight,
        x: startX,
        y: -78 - (orderIdx % 4) * 18,
        vx: ((slot % 3) - 1) * 28,
        vy: 60 + (item.weight ?? 1) * 45,
        angle: startAngle,
        vAngle: ((slot % 2 === 0 ? 1 : -1) * 18),
        weight: item.weight ?? 1,
        landed: Boolean(prefersReduced),
        dragging: false,
        dragStartX: 0,
        dragDx: 0,
        pointerId: null,
      });
    });

    if (prefersReduced) {
      const keys = Array.from(new Set(items.map((it) => it.metricKey).filter((k): k is string => Boolean(k))));
      const sig = keys.slice().sort().join("|");
      if (sig !== lastLandedSigRef.current) {
        lastLandedSigRef.current = sig;
        landedCbRef.current?.(keys);
      }
    }
  }, [items, prefersReduced]);

  // Continuous 2D rigid-body physics loop
  useEffect(() => {
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;

      const { w: trayW, h: trayH } = sizeRef.current;
      const bodies = Array.from(bodiesRef.current.values());

      for (const b of bodies) {
        if (b.dragging) continue;
        b.vy += 1550 * b.weight * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.angle += b.vAngle * dt;

        b.vx *= Math.pow(0.88, dt * 60);
        b.vAngle *= Math.pow(0.86, dt * 60);

        const maxX = Math.max(10, trayW - b.width - 10);
        if (b.x < 10) {
          b.x = 10;
          b.vx = Math.abs(b.vx) * 0.35;
        } else if (b.x > maxX) {
          b.x = maxX;
          b.vx = -Math.abs(b.vx) * 0.35;
        }

        const floorY = trayH - b.height - 12;
        if (b.y >= floorY) {
          b.y = floorY;
          if (Math.abs(b.vy) < 42) {
            b.vy = 0;
          } else {
            b.vy = -b.vy * 0.22;
          }
          b.vx *= 0.84;
          b.vAngle *= 0.8;
          b.landed = true;
        }
      }

      // Pairwise pile collisions (multiple solver passes so cards stack without collapsing through each other)
      for (let pass = 0; pass < 3; pass++) {
        for (let i = 0; i < bodies.length; i++) {
          const a = bodies[i];
          if (a.dragging) continue;
          for (let j = i + 1; j < bodies.length; j++) {
            const b = bodies[j];
            if (b.dragging) continue;

            const effH = Math.min(a.height, b.height) * 0.84;
            const effW = Math.min(a.width, b.width) * 0.92;
            const cxA = a.x + a.width / 2;
            const cyA = a.y + a.height / 2;
            const cxB = b.x + b.width / 2;
            const cyB = b.y + b.height / 2;
            const dx = cxA - cxB;
            const dy = cyA - cyB;

            if (Math.abs(dx) < effW && Math.abs(dy) < effH) {
              const overlapY = effH - Math.abs(dy);
              const invA = 1 / a.weight;
              const invB = 1 / b.weight;
              const invSum = invA + invB;
              const sign = dy <= 0 ? -1 : 1; // negative -> a is above b

              a.y += sign * overlapY * (invA / invSum);
              b.y -= sign * overlapY * (invB / invSum);

              // Separate horizontally slightly & tilt into a natural jostling heap
              const nudge = (dx >= 0 ? 1 : -1) * Math.min(2.2, overlapY * 0.16);
              a.vx += nudge * (invA / invSum) * 14;
              b.vx -= nudge * (invB / invSum) * 14;

              const torque = Math.max(-1, Math.min(1, dx / Math.max(1, a.width * 0.5)));
              if (sign < 0) {
                a.vAngle += torque * 18 * dt * 60;
                a.vy = Math.min(a.vy, b.vy * 0.45);
                if (b.landed || b.y >= trayH - b.height - 20) {
                  a.landed = true;
                }
              } else {
                b.vAngle -= torque * 18 * dt * 60;
                b.vy = Math.min(b.vy, a.vy * 0.45);
                if (a.landed || a.y >= trayH - a.height - 20) {
                  b.landed = true;
                }
              }

              // Keep bottom card clamped on floor after push
              const floorA = trayH - a.height - 12;
              const floorB = trayH - b.height - 12;
              if (a.y > floorA) a.y = floorA;
              if (b.y > floorB) b.y = floorB;
            }
          }
        }
      }

      // Apply DOM transforms directly at 60fps
      const landedSet = new Set<string>();
      for (const b of bodies) {
        b.angle = Math.max(-20, Math.min(20, b.angle));
        if (b.landed && b.metricKey) {
          landedSet.add(b.metricKey);
        }

        const el = cardRefs.current.get(b.id);
        if (!el) continue;

        if (b.dragging) {
          const dispX = b.x + b.dragDx;
          const rot = b.angle + b.dragDx * 0.06;
          el.style.transform = `translate3d(${dispX.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
          el.style.opacity = String(Math.max(0.32, 1 - Math.abs(b.dragDx) / 160));
        } else {
          el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.angle.toFixed(2)}deg)`;
          el.style.opacity = "1";
        }
      }

      const landedKeys = Array.from(landedSet);
      const sig = landedKeys.slice().sort().join("|");
      if (sig !== lastLandedSigRef.current) {
        lastLandedSigRef.current = sig;
        landedCbRef.current?.(landedKeys);
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  return (
    <div
      ref={trayRef}
      className={cn(
        "relative h-[320px] w-full overflow-hidden rounded-2xl border-[1.5px] border-[#0A0A0E]/85 bg-white select-none transition-all duration-300 hover:border-[#0A0A0E] hover:shadow-[0_0_20px_rgba(252,242,0,0.28)] sm:h-[340px]",
        className,
      )}
    >
      {/* Subtle tray floor grid & baseline cue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(10,10,14,0.08) 1px, transparent 0)",
          backgroundSize: "18px 18px",
        }}
      />

      {items.length === 0 ? (
        <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
          <p className="font-mono text-xs uppercase tracking-wider text-neutral-400">{emptyLabel}</p>
        </div>
      ) : (
        items.map((item, idx) => {
          const style = TONE_STYLES[item.tone];
          const IconComponent = style.Icon;
          const staticTransform = prefersReduced
            ? {
                left: "50%",
                bottom: `${16 + idx * 54}px`,
                transform: `translateX(-50%) rotate(${STATIC_ANGLES[idx % STATIC_ANGLES.length]}deg)`,
              }
            : undefined;

          return (
            <div
              key={item.id}
              ref={(el) => {
                if (el) cardRefs.current.set(item.id, el);
                else cardRefs.current.delete(item.id);
              }}
              style={{
                width: cardWidth,
                height: cardHeight,
                zIndex: 10 + idx,
                ...(prefersReduced ? staticTransform : { left: 0, top: 0 }),
              }}
              onPointerEnter={() => onHoverMetric?.(item.metricKey ?? null)}
              onPointerLeave={() => onHoverMetric?.(null)}
              onPointerDown={(e) => {
                if (prefersReduced) return;
                if ((e.target as HTMLElement).closest("[data-dismiss]")) return;
                const b = bodiesRef.current.get(item.id);
                if (!b) return;
                b.dragging = true;
                b.pointerId = e.pointerId;
                b.dragStartX = e.clientX;
                b.dragDx = 0;
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                const b = bodiesRef.current.get(item.id);
                if (!b || !b.dragging || b.pointerId !== e.pointerId) return;
                b.dragDx = e.clientX - b.dragStartX;
              }}
              onPointerUp={(e) => {
                const b = bodiesRef.current.get(item.id);
                if (!b || !b.dragging || b.pointerId !== e.pointerId) return;
                const dx = b.dragDx;
                b.dragging = false;
                b.pointerId = null;
                b.dragDx = 0;
                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
                if (Math.abs(dx) > 55) {
                  dismissCbRef.current?.(item.id);
                } else {
                  b.vx = dx * 2;
                  b.vy = -30;
                }
              }}
              onPointerCancel={() => {
                const b = bodiesRef.current.get(item.id);
                if (!b) return;
                b.dragging = false;
                b.pointerId = null;
                b.dragDx = 0;
              }}
              className={cn(
                "absolute flex items-center gap-3 rounded-xl border border-black/10 border-l-[4px] bg-white px-3.5 py-2.5 shadow-[0_8px_22px_rgba(7,7,9,0.08)] touch-pan-y cursor-grab active:cursor-grabbing will-change-transform",
                style.border,
              )}
            >
              <IconComponent className={cn("size-[18px] shrink-0", style.iconColor)} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-[13.5px] font-semibold leading-tight text-[#0A0A0E]">
                  {item.title}
                </p>
                <p className="mt-0.5 truncate font-mono text-[11px] leading-tight text-neutral-500">
                  {item.subtitle}
                </p>
              </div>
              {onDismiss && (
                <button
                  type="button"
                  data-dismiss
                  onClick={(e) => {
                    e.stopPropagation();
                    onDismiss(item.id);
                  }}
                  aria-label={`Descartar ${item.title}`}
                  className="grid size-6 shrink-0 place-items-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-[#0A0A0E]"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
