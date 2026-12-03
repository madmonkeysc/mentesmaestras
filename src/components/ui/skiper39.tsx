import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface CrowdCanvasProps {
  src: string;
  rows?: number;
  cols?: number;
  crowdScale?: number;
  depthSpread?: number;
  className?: string;
}

interface Stage {
  width: number;
  height: number;
}

interface Peep {
  image: HTMLImageElement;
  rect: [number, number, number, number];
  width: number;
  height: number;
  x: number;
  y: number;
  anchorY: number;
  scaleX: 1 | -1;
  startX: number;
  endX: number;
  startY: number;
  elapsed: number;
  timeScale: number;
  setRect: (rect: [number, number, number, number], scale: number) => void;
  render: (ctx: CanvasRenderingContext2D) => void;
}

const DEFAULT_SPRITE_SRC = "/assets/img/open-peeps-sheet.png";
const X_DURATION = 10;
const Y_DURATION = 0.25;

function randomRange(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function removeFromArray<T>(array: T[], index: number): T {
  return array.splice(index, 1)[0];
}

function removeRandomFromArray<T>(array: T[]): T {
  const idx = Math.floor(Math.random() * array.length);
  return removeFromArray(array, idx);
}

function removeItemFromArray<T>(array: T[], item: T) {
  const idx = array.indexOf(item);
  if (idx !== -1) {
    removeFromArray(array, idx);
  }
}

export const CrowdCanvas = ({
  src,
  rows = 15,
  cols = 7,
  crowdScale = 1,
  depthSpread = 250,
  className,
}: CrowdCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    let resizeObserver: ResizeObserver | null = null;
    let lastTime = performance.now();

    const img = document.createElement("img");
    const stage: Stage = { width: 0, height: 0 };
    const allPeeps: Peep[] = [];
    const availablePeeps: Peep[] = [];
    const crowd: Peep[] = [];

    const getCharScale = (stageWidth: number) => {
      const base = stageWidth < 640 ? 0.62 : stageWidth < 1024 ? 0.82 : 1;
      return base * crowdScale;
    };

    const createPeep = (
      image: HTMLImageElement,
      rect: [number, number, number, number],
    ): Peep => {
      const peep: Peep = {
        image,
        rect,
        width: rect[2],
        height: rect[3],
        x: 0,
        y: 0,
        anchorY: 0,
        scaleX: 1,
        startX: 0,
        endX: 0,
        startY: 0,
        elapsed: 0,
        timeScale: 1,
        setRect: (nextRect, scale) => {
          peep.rect = nextRect;
          peep.width = nextRect[2] * scale;
          peep.height = nextRect[3] * scale;
        },
        render: (context) => {
          context.save();
          context.translate(peep.x, peep.y);
          context.scale(peep.scaleX, 1);
          context.drawImage(
            peep.image,
            peep.rect[0],
            peep.rect[1],
            peep.rect[2],
            peep.rect[3],
            0,
            0,
            peep.width,
            peep.height,
          );
          context.restore();
        },
      };

      return peep;
    };

    const resetPeep = (peep: Peep, charScale: number) => {
      const direction: 1 | -1 = Math.random() > 0.5 ? 1 : -1;
      const r = Math.random();
      // Exact GSAP power2.in(r) = r * r
      const offsetY = (100 - depthSpread * (r * r)) * charScale;
      const startY = stage.height - peep.height + offsetY;
      let startX: number;
      let endX: number;

      if (direction === 1) {
        startX = -peep.width;
        endX = stage.width;
        peep.scaleX = 1;
      } else {
        startX = stage.width + peep.width;
        endX = 0;
        peep.scaleX = -1;
      }

      peep.startX = startX;
      peep.endX = endX;
      peep.startY = startY;
      peep.x = startX;
      peep.y = startY;
      peep.anchorY = startY;
      peep.elapsed = 0;
      peep.timeScale = randomRange(0.5, 1.5);
    };

    const applyWalkAtElapsed = (peep: Peep, charScale: number) => {
      const progress = Math.min(1, Math.max(0, peep.elapsed / X_DURATION));
      peep.x = peep.startX + (peep.endX - peep.startX) * progress;

      // Exact GSAP repeat/yoyo bounce with power1.out over yDuration (0.25s)
      const cycle = peep.elapsed / Y_DURATION;
      const phase = cycle % 2;
      const t = phase <= 1 ? phase : 2 - phase;
      const easeOut = 1 - (1 - t) * (1 - t);
      peep.y = peep.startY - 10 * charScale * easeOut;
    };

    const addPeepToCrowd = (charScale: number, initialProgress?: number) => {
      const peep = removeRandomFromArray(availablePeeps);
      resetPeep(peep, charScale);
      if (initialProgress !== undefined) {
        peep.elapsed = initialProgress * X_DURATION;
        applyWalkAtElapsed(peep, charScale);
      }
      crowd.push(peep);
      crowd.sort((a, b) => a.anchorY - b.anchorY);
      return peep;
    };

    const removePeepFromCrowd = (peep: Peep) => {
      removeItemFromArray(crowd, peep);
      availablePeeps.push(peep);
    };

    const createPeeps = () => {
      const { naturalWidth, naturalHeight } = img;
      if (!naturalWidth || !naturalHeight) return;
      const total = rows * cols;
      const rectWidth = naturalWidth / rows;
      const rectHeight = naturalHeight / cols;

      allPeeps.length = 0;
      for (let i = 0; i < total; i++) {
        allPeeps.push(
          createPeep(img, [
            (i % rows) * rectWidth,
            ((i / rows) | 0) * rectHeight,
            rectWidth,
            rectHeight,
          ]),
        );
      }
    };

    const renderFrame = (dpr: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);
      for (const peep of crowd) {
        peep.render(ctx);
      }
      ctx.restore();
    };

    const initCrowd = (charScale: number) => {
      while (availablePeeps.length) {
        addPeepToCrowd(charScale, Math.random());
      }
    };

    const resize = () => {
      if (!allPeeps.length) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      stage.width = canvas.clientWidth;
      stage.height = canvas.clientHeight;
      if (!stage.width || !stage.height) return;

      canvas.width = Math.round(stage.width * dpr);
      canvas.height = Math.round(stage.height * dpr);

      const charScale = getCharScale(stage.width);
      for (const peep of allPeeps) {
        peep.setRect(peep.rect, charScale);
      }

      crowd.length = 0;
      availablePeeps.length = 0;
      availablePeeps.push(...allPeeps);
      initCrowd(charScale);
      renderFrame(dpr);
    };

    const tick = (now: number) => {
      if (cancelled) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (stage.width > 0 && stage.height > 0 && crowd.length > 0) {
        const charScale = getCharScale(stage.width);
        const completed: Peep[] = [];

        for (const peep of crowd) {
          peep.elapsed += dt * peep.timeScale;
          if (peep.elapsed >= X_DURATION) {
            completed.push(peep);
          } else {
            applyWalkAtElapsed(peep, charScale);
          }
        }

        if (completed.length > 0) {
          for (const peep of completed) {
            removePeepFromCrowd(peep);
            addPeepToCrowd(charScale, 0);
          }
        }

        renderFrame(Math.min(window.devicePixelRatio || 1, 2));
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const init = () => {
      if (cancelled) return;
      createPeeps();
      resize();
      if (!prefersReduced) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    img.onload = init;
    img.src = src;

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => resize());
      resizeObserver.observe(canvas);
    }

    const handleResize = () => resize();
    window.addEventListener("resize", handleResize);

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      img.onload = null;
    };
  }, [src, rows, cols, crowdScale, depthSpread, prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute bottom-0 left-0 h-[85%] w-full sm:h-[90%]",
        className,
      )}
    />
  );
};

export const Skiper39 = () => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-white text-black">
      <div className="top-20 absolute left-1/2 grid -translate-x-1/2 content-start justify-items-center gap-6 text-center text-black">
        <span className="relative max-w-[12ch] text-xs uppercase leading-tight opacity-40 after:absolute after:left-1/2 after:top-full after:h-16 after:w-px after:bg-gradient-to-b after:from-white after:to-black after:content-['']">
          Crowd Canvas
        </span>
      </div>
      <div className="absolute bottom-0 h-full w-full">
        <CrowdCanvas src={DEFAULT_SPRITE_SRC} rows={15} cols={7} />
      </div>
    </div>
  );
};

export default Skiper39;
