import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { MM_DATA, type CatalogBook } from "@/data/editorialData";
import { HERO_COVERFLOW_BOOKS } from "@/data/heroBooks";
import { useCienMujeresModal } from "@/context/CienMujeresModalContext";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CoverFlowCarousel, type CarouselItem } from "@/components/ui/3-d-coverflow-carousel";

interface HeroTheatre3DProps {
  onSelectBook?: (book: CatalogBook) => void;
}

const EDITORIAL_PILLARS = [
  "Posicionamiento de marca personal",
  "Sello Editorial Integral",
  "7 colecciones colaborativas",
  "Informe de lectura y corrección",
  "Diseño de portada y maquetación",
  "Distribución global en Amazon",
];

export function HeroTheatre3D({ onSelectBook }: HeroTheatre3DProps) {
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();
  const { openModal } = useCienMujeresModal();

  const handleBookCta = useCallback(
    (item: CarouselItem) => {
      if (!item.id) return;
      const book = MM_DATA.catalog.find((b) => b.id === item.id);
      if (!book) return;
      if (book.id === "100-mujeres-cambiando-el-mundo") {
        openModal();
        return;
      }
      if (book.internalRoute) {
        navigate(book.internalRoute);
        return;
      }
      if (onSelectBook) {
        onSelectBook(book);
      }
    },
    [navigate, onSelectBook, openModal]
  );

  const headerHook = (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-3xl text-center"
    >
      <p className="mb-3 font-mono text-xs text-[#ABA69D]">
        Mentes Maestras Editorial · México y Latinoamérica
      </p>

      <h1 className="font-display text-[clamp(2.4rem,4.8vw,4rem)] font-medium leading-[1.05] tracking-[-0.025em] text-[#F3F1EC]">
        No escribas solo un libro. Construye tu{" "}
        <span className="text-[#FCF200]">autoridad</span>
      </h1>
    </motion.div>
  );

  const libraryCta = (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-5 text-center sm:flex-row sm:text-left"
    >
      <p className="text-sm text-[#ABA69D]">
        Descubre tu ruta editorial en 60 segundos o explora nuestras {MM_DATA.catalog.length} obras
      </p>
      <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
        <MagneticButton to="/diagnostico" variant="gold" size="md">
          Diseñar mi ruta en 60s →
        </MagneticButton>
        <MagneticButton to="/catalogo" variant="dark-outline" size="md">
          Explorar catálogo
        </MagneticButton>
      </div>
    </motion.div>
  );

  return (
    <div id="hero-wrapper" className="relative">
      <CoverFlowCarousel
        id="hero-cinema"
        items={HERO_COVERFLOW_BOOKS}
        autoplay
        autoplayDelay={4200}
        scrollControl
        headerContent={headerHook}
        footerContent={libraryCta}
        onCtaClick={handleBookCta}
      />

      {/* Colofón estático de pilares editoriales */}
      <div
        className="border-y border-white/[0.08] bg-[#0C0B0A] px-5 py-4"
        aria-label="Pilares editoriales de Mentes Maestras"
      >
        <div className="container mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center font-mono text-xs text-[#ABA69D]">
          {EDITORIAL_PILLARS.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-6">
              {idx > 0 && (
                <span className="hidden text-white/25 sm:inline" aria-hidden="true">
                  /
                </span>
              )}
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
