import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 10,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.94) {
      return;
    }

    el.style.opacity = "0";
    el.style.transform = `translate3d(0, ${y}px, 0)`;
    el.style.willChange = "opacity, transform";

    let doneTimer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          el.style.transition = `opacity 420ms ${EASE} ${delay}s, transform 420ms ${EASE} ${delay}s`;
          el.style.opacity = "1";
          el.style.transform = "translate3d(0, 0, 0)";
          doneTimer = window.setTimeout(
            () => {
              el.style.willChange = "auto";
            },
            460 + Math.round(delay * 1000),
          );
          observer.unobserve(el);
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (doneTimer !== undefined) window.clearTimeout(doneTimer);
      el.style.willChange = "auto";
    };
  }, [delay, y]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
