import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { MM_DATA, type FaqItem } from "@/data/editorialData";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

interface FaqSectionProps {
  id?: string;
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  items?: FaqItem[];
  accent?: "brand" | "gold";
  className?: string;
}

export function FaqSection({
  id = "preguntas-frecuentes",
  eyebrow = "Preguntas frecuentes",
  heading = "Dudas clave antes de publicar tu libro.",
  subtitle = "Respuestas directas sobre tiempos editoriales, coautoría, publicación individual, distribución en Amazon y conservación de tus derechos.",
  items = MM_DATA.faqs,
  accent = "brand",
  className,
}: FaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();
  const gold = accent === "gold";

  return (
    <section
      id={id}
      data-character-pose="thinking"
      data-character-theme="light"
      data-character-tip="Pensando..."
      className={cn("border-t border-black/10 bg-white py-20 text-[#0A0A0E]", className)}
    >
      <div className="container mx-auto max-w-4xl px-5">
        <ScrollReveal>
          <div className="mb-10 max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0E]">
              <span
                className={cn("h-px w-6", gold ? "bg-[#D4AF37]" : "bg-[#0A0A0E]")}
                aria-hidden="true"
              />
              {eyebrow}
            </span>
            <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.7rem)] font-extrabold leading-tight text-[#0A0A0E]">
              {heading}
            </h2>
            {subtitle && (
              <p className="mt-3 text-sm leading-relaxed text-[#43434D] sm:text-base">
                {subtitle}
              </p>
            )}
          </div>
        </ScrollReveal>

        <div className="space-y-3.5">
          {items.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div
                key={item.q}
                className={cn(
                  "overflow-hidden rounded-2xl bg-white transition-all duration-300",
                  gold
                    ? "border border-black/10 hover:border-[#D4AF37]/60 hover:shadow-[0_0_0_1px_rgba(212,175,55,0.35),0_12px_28px_rgba(212,175,55,0.12)]"
                    : "border border-black/10 shadow-sm hover:border-black/25 hover:shadow-md",
                  open &&
                    (gold
                      ? "border-[#D4AF37]/65 shadow-[0_10px_26px_rgba(212,175,55,0.14)]"
                      : "border-black/25 shadow-md"),
                )}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIdx(open ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left sm:px-6"
                >
                  <span className="font-display text-base font-bold text-[#0A0A0E] sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={cn(
                      "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                      gold
                        ? open
                          ? "border-[#D4AF37] bg-gradient-to-br from-[#E5C45E] to-[#B8891E] text-[#070709]"
                          : "border-black/20 bg-[#0A0A0E] text-[#E5C45E]"
                        : open
                          ? "border-[#0A0A0E] bg-[#FCF200] text-[#0A0A0E]"
                          : "border-[#0A0A0E] bg-[#0A0A0E] text-[#FCF200]",
                    )}
                    aria-hidden="true"
                  >
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        open && "rotate-180"
                      )}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-black/10 bg-white px-5 py-4 text-sm leading-relaxed text-[#43434D] sm:px-6 sm:text-base">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
