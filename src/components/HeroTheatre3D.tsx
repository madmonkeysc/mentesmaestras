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

const MARQUEE_ITEMS = [
  "Posicionamiento de Marca Personal",
  "Sello Editorial Integral",
  "7 Colecciones Colaborativas",
  "Informe de Lectura y Corrección",
  "Diseño de Portada y Maquetación",
  "Presencia Global en Amazon",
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
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-3xl text-center"
    >
      <div className="mb-2 flex items-center justify-center gap-2.5">
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#FCF200]" aria-hidden="true" />
        <span className="font-condensed text-[0.76rem] font-medium uppercase tracking-[0.24em] text-[#FCF200]">
          Mentes Maestras Editorial
        </span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#FCF200]" aria-hidden="true" />
      </div>

      <h1 className="font-display text-[clamp(2.2rem,4.5vw,3.65rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-white">
        No escribas solo un libro. Construye tu{" "}
        <em className="serif-gold">autoridad</em>.
      </h1>
    </motion.div>
  );

  const libraryCta = (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-3 rounded-2xl border border-white/15 bg-black/60 px-6 py-4 text-center backdrop-blur-md sm:flex-row sm:justify-between sm:text-left"
    >
      <div>
        <p className="m-0 font-display text-base font-bold text-white sm:text-lg">
          ¿Listo para posicionar tu marca con un libro?
        </p>
        <p className="mt-0.5 text-xs text-white/75">
          Descubre tu ruta editorial en 60 segundos o explora nuestras {MM_DATA.catalog.length} obras.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
        <MagneticButton to="/diagnostico" variant="sheen" size="md">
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
        sectionProps={{
          "data-character-pose": "sitting",
          "data-character-theme": "dark",
          "data-character-tip": "Esperando...",
        }}
      />

      {/* Marquee editorial */}
      <div
        className="editorial-marquee border-y border-white/10 bg-[#070709] py-3"
        aria-label="Pilares editoriales de Mentes Maestras"
      >
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              aria-hidden={idx >= MARQUEE_ITEMS.length}
              className="mx-6 inline-flex items-center gap-2.5 font-condensed text-[0.8rem] font-normal uppercase tracking-[0.16em] text-white/75"
            >
              <span className="text-[#FCF200]">✦</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
