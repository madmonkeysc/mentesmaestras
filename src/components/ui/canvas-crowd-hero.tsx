import React from "react";
import { cn } from "@/lib/utils";
import { CrowdCanvas } from "@/components/ui/skiper39";

export interface CanvasCrowdHeroProps {
  children: React.ReactNode;
  className?: string;
  characterPose?: string;
  characterTheme?: "light" | "dark" | "yellow";
  characterTip?: string;
}

export function CanvasCrowdHero({
  children,
  className,
  characterPose = "writing",
  characterTheme = "light",
  characterTip = "Escribiendo...",
}: CanvasCrowdHeroProps) {
  return (
    <section
      data-character-pose={characterPose}
      data-character-theme={characterTheme}
      data-character-tip={characterTip}
      className={cn(
        "relative overflow-hidden border-b border-black/10 bg-white text-[#0A0A0E]",
        className,
      )}
    >
      {/* Multitud animada estilo Skiper39 (Open Peeps Sprite Canvas) en la franja inferior */}
      <CrowdCanvas
        src="/assets/img/open-peeps-sheet.png"
        rows={15}
        cols={7}
        crowdScale={0.82}
        depthSpread={155}
        className="z-[1] h-full"
      />

      {/* Degradado superior protector para que textos y botones jamás se pierdan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-[64%] bg-gradient-to-b from-white via-white/95 to-transparent"
      />

      {/* Contenido superior con halo radial blanco sin bordes por encima de los personajes */}
      <div className="relative z-10 flex w-full flex-col items-center pb-[245px] pt-14 sm:pb-[320px] sm:pt-16 lg:pb-[360px] lg:pt-20">
        <div className="w-full max-w-4xl bg-[radial-gradient(ellipse_90%_85%_at_50%_46%,rgba(255,255,255,0.99)_0%,rgba(255,255,255,0.94)_62%,rgba(255,255,255,0)_100%)] px-2 py-4 sm:px-6 sm:py-5">
          {children}
        </div>
      </div>
    </section>
  );
}
