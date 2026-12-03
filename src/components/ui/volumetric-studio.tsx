import React, { useEffect, useId, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const METAL_NOISE =
  'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%221.5%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E")';

const GRAIN_NOISE =
  'url("data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22g%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23g)%22/%3E%3C/svg%3E")';

type RoomProps = {
  backWall?: {
    tl: [number, number];
    tr: [number, number];
    br: [number, number];
    bl: [number, number];
  };
  lightsOn?: boolean;
  intensity?: number;
  lightColor?: string;
  spots?: number[];
  vignette?: number;
  isFlickering?: boolean;
  className?: string;
};

function Room({
  backWall = {
    tl: [22, 10],
    tr: [78, 10],
    br: [78, 70],
    bl: [22, 70],
  },
  lightsOn = true,
  intensity = 1,
  lightColor = "245,247,252",
  spots = [35, 50, 65],
  vignette = 0.55,
  isFlickering = false,
  className = "",
}: RoomProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const { tl, tr, br, bl } = backWall;

  const poly = useMemo(
    () => (pts: readonly (readonly [number, number])[]) =>
      `polygon(${pts.map(([x, y]) => `${x}% ${y}%`).join(", ")})`,
    [],
  );

  const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
  const baseGradId = `${uid}-baseGrad`;
  const vGradId = `${uid}-vGrad`;

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden bg-black", className)}
    >
      {/* Pared trasera */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: poly([tl, tr, br, bl]),
          background: "linear-gradient(to bottom, rgba(20,20,22,1) 0%, rgba(8,8,10,1) 100%)",
        }}
      />

      {/* Techo */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: poly([[0, 0], [100, 0], tr, tl]),
          background: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 100%)",
        }}
      />

      {/* Pared izquierda */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: poly([[0, 0], tl, bl, [0, 100]]),
          background:
            "linear-gradient(to right, rgba(8,8,10,1) 0%, rgba(18,18,20,1) 70%, rgba(26,26,28,1) 100%)",
        }}
      />

      {/* Pared derecha */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: poly([[100, 0], tr, br, [100, 100]]),
          background:
            "linear-gradient(to left, rgba(8,8,10,1) 0%, rgba(18,18,20,1) 70%, rgba(26,26,28,1) 100%)",
        }}
      />

      {/* Piso */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: poly([[0, 100], [100, 100], br, bl]),
          background: "linear-gradient(to top, rgba(15,15,17,1) 0%, rgba(6,6,8,1) 100%)",
        }}
      />

      {/* Líneas arquitectónicas de perspectiva */}
      <svg className="absolute inset-0 h-full w-full" style={{ zIndex: 10 }}>
        <defs>
          <linearGradient id={baseGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="20%" stopColor="white" stopOpacity="0.45" />
            <stop offset="80%" stopColor="white" stopOpacity="0.45" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={vGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="50%" stopColor="white" stopOpacity="0.18" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line
          x1={`${bl[0]}%`}
          y1={`${bl[1]}%`}
          x2={`${br[0]}%`}
          y2={`${br[1]}%`}
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="5"
          style={{ filter: "blur(3px)" }}
        />
        <line
          x1={`${bl[0]}%`}
          y1={`${bl[1]}%`}
          x2={`${br[0]}%`}
          y2={`${br[1]}%`}
          stroke={`url(#${baseGradId})`}
          strokeWidth="1"
        />
        <line
          x1={`${tl[0]}%`}
          y1={`${tl[1]}%`}
          x2={`${bl[0]}%`}
          y2={`${bl[1]}%`}
          stroke={`url(#${vGradId})`}
          strokeWidth="1"
        />
        <line
          x1={`${tr[0]}%`}
          y1={`${tr[1]}%`}
          x2={`${br[0]}%`}
          y2={`${br[1]}%`}
          stroke={`url(#${vGradId})`}
          strokeWidth="1"
        />
      </svg>

      {/* Rebotes de luz en paredes y suelo */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 15,
          opacity: lightsOn ? intensity : 0,
          transition: isFlickering ? "none" : `opacity 700ms ${EASE}`,
          mixBlendMode: "screen",
          willChange: "opacity",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            clipPath: poly([tl, tr, br, bl]),
            background: spots
              .map(
                (x) =>
                  `radial-gradient(ellipse 26% 44% at ${x}% 68%, rgba(${lightColor},0.16) 0%, transparent 72%)`,
              )
              .join(", "),
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            clipPath: poly([[0, 0], tl, bl, [0, 100]]),
            background: `radial-gradient(ellipse 40% 50% at 15% 75%, rgba(${lightColor},0.08) 0%, transparent 60%)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            clipPath: poly([[100, 0], tr, br, [100, 100]]),
            background: `radial-gradient(ellipse 40% 50% at 85% 75%, rgba(${lightColor},0.08) 0%, transparent 60%)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            clipPath: poly([[0, 100], [100, 100], br, bl]),
            background: spots
              .map(
                (x) =>
                  `radial-gradient(ellipse 35% 32% at ${x}% 80%, rgba(${lightColor},0.08) 0%, transparent 62%)`,
              )
              .join(", "),
          }}
        />
      </div>

      {/* Haces volumétricos cónicos GPU multicapa (SSR-safe sin Three.js) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ zIndex: 16, mixBlendMode: "screen" }}
      >
        {spots.map((pos, i) => (
          <motion.div
            key={pos}
            initial={false}
            animate={{ opacity: lightsOn ? intensity : 0 }}
            transition={
              isFlickering
                ? { duration: 0 }
                : { delay: i * 0.08, duration: 0.75, ease: "easeInOut" }
            }
            className="pointer-events-none absolute flex h-[84vh] w-[320px] -translate-x-1/2 justify-center sm:w-[440px]"
            style={{
              left: `${pos}%`,
              top: "calc(3% + 76px)",
              mixBlendMode: "screen",
              willChange: "opacity",
            }}
          >
            {/* Dispersión atmosférica externa */}
            <div
              className="absolute inset-x-0 top-0 h-full blur-2xl"
              style={{
                clipPath: "polygon(44% 0%, 56% 0%, 96% 100%, 4% 100%)",
                background: `linear-gradient(to bottom, rgba(${lightColor},0.22) 0%, rgba(${lightColor},0.09) 44%, rgba(${lightColor},0.03) 76%, transparent 100%)`,
              }}
            />
            {/* Núcleo cónico central del reflector */}
            <div
              className="absolute inset-x-[10%] top-0 h-[92%] blur-md"
              style={{
                clipPath: "polygon(46% 0%, 54% 0%, 84% 100%, 16% 100%)",
                background: `linear-gradient(to bottom, rgba(${lightColor},0.34) 0%, rgba(${lightColor},0.14) 38%, rgba(${lightColor},0.03) 78%, transparent 100%)`,
              }}
            />
            {/* Resplandor concentrado en la boca de la luminaria */}
            <div
              className="absolute top-0 h-20 w-24 -translate-y-2 rounded-full blur-xl"
              style={{
                background: `radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(${lightColor},0.18) 55%, transparent 100%)`,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* 3 Luminarias metálicas en 3D sobre riel superior */}
      <div className="pointer-events-none absolute inset-0" style={{ zIndex: 31 }}>
        {spots.map((pos) => (
          <div
            key={pos}
            className="absolute flex flex-col items-center"
            style={{ left: `${pos}%`, top: "3%", transform: "translate(-50%, -4px)" }}
          >
            {/* Soporte metálico con tornillos */}
            <div
              className="relative h-[34px] w-[14px] overflow-hidden rounded-sm border border-zinc-900 shadow-[0_5px_10px_rgba(0,0,0,0.9),inset_0_0_4px_rgba(255,255,255,0.5)]"
              style={{
                background:
                  "linear-gradient(to right, #666 0%, #ffffff 40%, #999 60%, #333 100%)",
              }}
            >
              <div className="absolute left-1/2 top-[4px] h-[6px] w-[6px] -translate-x-1/2 rounded-full bg-zinc-900 shadow-[inset_0_1px_1px_rgba(0,0,0,1)]" />
              <div className="absolute bottom-[4px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rounded-full bg-zinc-900 shadow-[inset_0_1px_1px_rgba(0,0,0,1)]" />
            </div>

            {/* Cuello y rótula */}
            <div className="relative h-[18px] w-[8px] border-x border-black bg-gradient-to-r from-zinc-900 via-zinc-600 to-zinc-950">
              <div
                className="absolute bottom-[-8px] left-1/2 h-[18px] w-[18px] -translate-x-1/2 rounded-full border border-zinc-900 shadow-[0_4px_8px_rgba(0,0,0,1),inset_0_1px_2px_rgba(255,255,255,0.3)]"
                style={{ background: "radial-gradient(circle at top left, #777, #111)" }}
              />
            </div>

            {/* Cabezal del foco con disipadores y viseras */}
            <div className="relative mt-[6px] flex h-[64px] w-[54px] justify-center [perspective:600px]">
              <div
                className="absolute inset-0 flex flex-col justify-evenly overflow-hidden rounded-b-2xl rounded-t-sm border border-black shadow-[0_20px_30px_rgba(0,0,0,0.9)]"
                style={{
                  background:
                    "linear-gradient(to right, #111 0%, #3a3a3a 30%, #555 50%, #2a2a2a 80%, #000 100%)",
                }}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.35] mix-blend-overlay"
                  style={{ backgroundImage: METAL_NOISE }}
                />
                <div className="z-10 h-[2px] w-full bg-black/90 shadow-[0_1px_0_rgba(255,255,255,0.15)]" />
                <div className="z-10 h-[2px] w-full bg-black/90 shadow-[0_1px_0_rgba(255,255,255,0.15)]" />
                <div className="z-10 h-[2px] w-full bg-black/90 shadow-[0_1px_0_rgba(255,255,255,0.15)]" />
                <div className="z-10 h-[2px] w-full bg-black/90 shadow-[0_1px_0_rgba(255,255,255,0.15)]" />
              </div>

              {/* Lente emisora */}
              <div
                className="absolute bottom-[-6px] z-10 flex h-[18px] w-[58px] items-center justify-center overflow-hidden rounded-[50%] border-2 border-zinc-900 shadow-[0_10px_15px_rgba(0,0,0,1)]"
                style={{ background: "radial-gradient(ellipse at center, #222, #000)" }}
              >
                <div
                  className="h-[10px] w-[34px] rounded-[50%] transition-all duration-700"
                  style={{
                    background: lightsOn ? "#ffffff" : "#111",
                    boxShadow: lightsOn
                      ? "0 0 20px 8px rgba(255,255,255,0.9), inset 0 0 8px #fff"
                      : "inset 0 2px 5px rgba(0,0,0,0.9), inset 0 -1px 1px rgba(255,255,255,0.05)",
                  }}
                />
              </div>

              {/* Viseras / barn doors */}
              <div
                className="absolute bottom-[-18px] z-20 flex h-[20px] w-[46px] origin-top justify-center border border-black shadow-[0_15px_15px_rgba(0,0,0,0.8)]"
                style={{
                  transform: "rotateX(-45deg)",
                  background: "linear-gradient(to bottom, #222, #050505)",
                }}
              >
                <div className="h-full w-[80%] bg-white/[0.03]" />
              </div>
              <div
                className="absolute bottom-[6px] z-0 h-[20px] w-[46px] origin-bottom border border-black"
                style={{
                  transform: "rotateX(45deg)",
                  background: "linear-gradient(to top, #111, #000)",
                }}
              />
              <div
                className="absolute bottom-[-6px] left-[-6px] z-10 h-[22px] w-[14px] origin-right border border-black bg-zinc-900 shadow-[5px_0_10px_rgba(0,0,0,0.5)]"
                style={{ transform: "rotateY(-55deg) skewY(15deg)" }}
              />
              <div
                className="absolute bottom-[-6px] right-[-6px] z-10 h-[22px] w-[14px] origin-left border border-black bg-zinc-900 shadow-[-5px_0_10px_rgba(0,0,0,0.5)]"
                style={{ transform: "rotateY(55deg) skewY(-15deg)" }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Sombra del riel en techo */}
      <div
        className="pointer-events-none absolute h-[80px] w-full bg-gradient-to-b from-black/60 to-transparent blur-xl"
        style={{ zIndex: 29, top: "4%", left: 0 }}
      />

      {/* Barra metálica superior recortada al techo */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 30,
          clipPath: poly([[0, 0], [100, 0], tr, tl]),
        }}
      >
        <div
          className="absolute h-[26px] w-full"
          style={{
            top: "3%",
            left: "0%",
            background:
              "linear-gradient(to bottom, #111 0%, #3a3a3a 30%, #555 50%, #2a2a2a 80%, #000 100%)",
            boxShadow:
              "inset 0 1px 1px rgba(255,255,255,0.15), inset 0 -1px 2px rgba(0,0,0,0.9), 0 10px 20px -5px rgba(0,0,0,0.8)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35] mix-blend-overlay"
            style={{ backgroundImage: METAL_NOISE }}
          />
        </div>
      </div>

      {/* Viñeta */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 20,
          background: `radial-gradient(ellipse 90% 80% at 50% 45%, transparent 55%, rgba(0,0,0,${vignette}) 100%)`,
        }}
      />

      {/* Grano sutil de película */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 25,
          opacity: 0.04,
          mixBlendMode: "screen",
          backgroundImage: GRAIN_NOISE,
          backgroundSize: "256px 256px",
        }}
      />
    </div>
  );
}

export interface VolumetricStudioProps {
  id?: string;
  className?: string;
  children?: React.ReactNode;
  lightColor?: string;
  characterPose?: string;
  characterTheme?: string;
  characterTip?: string;
}

export function VolumetricStudio({
  id,
  className,
  children,
  lightColor = "245,247,252",
  characterPose = "writing",
  characterTheme = "dark",
  characterTip = "Escribiendo...",
}: VolumetricStudioProps) {
  const prefersReduced = useReducedMotion();
  const [lightsOn, setLightsOn] = useState(true);
  const [isFlickering, setIsFlickering] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setIsFlickering(false);
      setLightsOn(true);
      return;
    }

    let mounted = true;
    const timers: number[] = [];

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const timerId = window.setTimeout(resolve, ms);
        timers.push(timerId);
      });

    const runFlicker = async () => {
      setIsFlickering(true);
      setLightsOn(false);
      await wait(450);
      if (!mounted) return;
      setLightsOn(true);
      await wait(90);
      if (!mounted) return;
      setLightsOn(false);
      await wait(240);
      if (!mounted) return;
      setLightsOn(true);
      await wait(50);
      if (!mounted) return;
      setLightsOn(false);
      await wait(160);
      if (!mounted) return;
      setLightsOn(true);
      await wait(40);
      if (!mounted) return;
      setLightsOn(false);
      await wait(280);
      if (!mounted) return;
      setIsFlickering(false);
      setLightsOn(true);
    };

    runFlicker();

    return () => {
      mounted = false;
      timers.forEach((timerId) => window.clearTimeout(timerId));
    };
  }, [prefersReduced]);

  return (
    <section
      id={id}
      data-character-pose={characterPose}
      data-character-theme={characterTheme}
      data-character-tip={characterTip}
      className={cn(
        "relative w-full overflow-hidden bg-black font-sans text-white",
        className,
      )}
    >
      <Room
        lightsOn={lightsOn}
        intensity={1}
        lightColor={lightColor}
        spots={[35, 50, 65]}
        isFlickering={isFlickering}
      />

      <div className="relative z-10 w-full">{children}</div>

      <button
        type="button"
        onClick={() => {
          setIsFlickering(false);
          setLightsOn((prev) => !prev);
        }}
        aria-pressed={lightsOn}
        aria-label={lightsOn ? "Apagar luces del estudio" : "Encender luces del estudio"}
        className="pointer-events-auto absolute bottom-5 right-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-3 py-1.5 font-mono text-[11px] font-semibold text-white/75 backdrop-blur-md transition-colors hover:border-[#FCF200]/55 hover:text-white"
      >
        <Sun
          className={cn("h-3.5 w-3.5", lightsOn ? "text-[#FCF200]" : "text-white/40")}
          aria-hidden="true"
        />
        <span>{lightsOn ? "Luces ON" : "Luces OFF"}</span>
      </button>
    </section>
  );
}
