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
  heading = "Dudas clave antes de publicar tu libro",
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
      className={cn("border-t border-black/[0.08] bg-white py-20 text-[#161513]", className)}
    >
      <div className="container mx-auto max-w-4xl px-5">
        <ScrollReveal>
          <div className="mb-10 max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs font-medium text-[#736E66]">
              <span
                className={cn("h-px w-5", gold ? "bg-[#D4AF37]" : "bg-[#161513]/25")}
                aria-hidden="true"
              />
              {eyebrow}
            </span>
            <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.7rem)] font-medium leading-[1.08] text-[#161513]">
              {heading}
            </h2>
            {subtitle && (
              <p className="mt-3 text-sm leading-relaxed text-[#55514B] sm:text-base">
                {subtitle}
              </p>
            )}
          </div>
        </ScrollReveal>

        <div className="space-y-3">
          {items.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div
                key={item.q}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-white transition-colors duration-150",
                  gold
                    ? open
                      ? "border-[#D4AF37]/60"
                      : "border-black/[0.08] hover:border-[#D4AF37]/40"
                    : open
                      ? "border-black/[0.2]"
                      : "border-black/[0.08] hover:border-black/[0.18]",
                )}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIdx(open ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left sm:px-6"
                >
                  <span className="font-sans text-base font-medium text-[#161513] sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={cn(
                      "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150",
                      gold
                        ? open
                          ? "border-[#D4AF37] bg-[#D4AF37] text-[#0C0B0A]"
                          : "border-black/[0.12] bg-[#161513] text-[#E5C45E]"
                        : open
                          ? "border-[#FCF200] bg-[#FCF200] text-[#0C0B0A]"
                          : "border-[#161513] bg-[#161513] text-[#FCF200]",
                    )}
                    aria-hidden="true"
                  >
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 stroke-[1.5] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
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
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-black/[0.08] bg-white px-5 py-4 text-sm leading-relaxed text-[#55514B] sm:px-6 sm:text-base">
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
