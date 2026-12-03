import { MM_DATA } from "@/data/editorialData";
import type { CarouselItem } from "@/components/ui/3-d-coverflow-carousel";

interface HeroBookMeta {
  id: string;
  titleLine1: string;
  titleLine2: string;
  tag: string;
  ctaText?: string;
}

// Orden pensado para que el abanico inicial del Hero muestre juntos los 4 títulos clave:
// Centro: 100 Mujeres | Izq: El Último Fracaso | Der 1: ¡Fracasa! | Der 2: Renuncia
const HERO_BOOK_LIST: HeroBookMeta[] = [
  {
    id: "100-mujeres-cambiando-el-mundo",
    titleLine1: "100 Mujeres Cambiando el Mundo",
    titleLine2: "El método para vivir sin miedo · Próximo lanzamiento",
    tag: "PRÓXIMO LANZAMIENTO",
    ctaText: "Únete como escritora",
  },
  {
    id: "fracasa",
    titleLine1: "¡Fracasa!",
    titleLine2: "Porque el éxito comienza con un tropiezo",
    tag: "DESTACADO",
    ctaText: "Ver libro y 10 autores",
  },
  {
    id: "renuncia",
    titleLine1: "Renuncia",
    titleLine2: "Somos Recursos Humanos · 10 coautores",
    tag: "AMAZON",
    ctaText: "Ver libro y 10 autores",
  },
  {
    id: "codigo-cien",
    titleLine1: "Código Cien",
    titleLine2: "Un vendedor 24/7 con libro colaborativo",
    tag: "PRÓXIMAMENTE",
  },
  {
    id: "despues-del-fracaso",
    titleLine1: "Después del Fracaso",
    titleLine2: "Emprendí 20 negocios con IA · Humberto Carosilva",
    tag: "PRÓXIMAMENTE",
  },
  {
    id: "el-libro-negro-del-trading",
    titleLine1: "El Libro Negro del Trading",
    titleLine2: "Aprende a ganar donde otros pierden · Humberto Carosilva",
    tag: "GUÍA COMPLETA",
  },
  {
    id: "revolucion-mental",
    titleLine1: "Revolución Mental",
    titleLine2: "PNL, neurociencia y física cuántica · Nadia Gómez-Fuentes",
    tag: "PRÓXIMAMENTE",
  },
  {
    id: "hackea-tu-cuerpo",
    titleLine1: "Hackea tu Cuerpo",
    titleLine2: "Método Metamorfosis · Bleidy Yuray",
    tag: "PRÓXIMAMENTE",
  },
  {
    id: "es-hora-de-empezar",
    titleLine1: "Es Hora de Empezar",
    titleLine2: "Construye tu mejor versión · Humberto Carosilva",
    tag: "PRÓXIMAMENTE",
  },
  {
    id: "prompt-and-play",
    titleLine1: "Prompt & Play",
    titleLine2: "Anuncios de cine con un comando · Humberto Carosilva",
    tag: "PRÓXIMAMENTE",
  },
  {
    id: "amigas-por-siempre",
    titleLine1: "Amigas por Siempre",
    titleLine2: "Del Mundo de Bumsy",
    tag: "MENTES MAESTRAS KIDS",
  },
  {
    id: "diario-bumsy-azul",
    titleLine1: "Mi Diario de Aventuras · Azul",
    titleLine2: "Colección Mentes Maestras Kids",
    tag: "MENTES MAESTRAS KIDS",
  },
  {
    id: "diario-bumsy-rosa",
    titleLine1: "Mi Diario de Aventuras · Rosa",
    titleLine2: "Colección Mentes Maestras Kids",
    tag: "MENTES MAESTRAS KIDS",
  },
  {
    id: "el-ultimo-fracaso",
    titleLine1: "El Último Fracaso",
    titleLine2: "50 prompts para emprender tu imperio · Humberto Carosilva",
    tag: "OBRA DESTACADA",
  },
];

export const HERO_COVERFLOW_BOOKS: CarouselItem[] = HERO_BOOK_LIST.reduce<CarouselItem[]>(
  (acc, meta) => {
    const book = MM_DATA.catalog.find((b) => b.id === meta.id);
    if (!book) return acc;
    acc.push({
      id: book.id,
      tag: meta.tag,
      priceLabel: book.priceLabel,
      author: book.author ?? "Mentes Maestras Editorial",
      isFree: Boolean(book.isFree),
      titleLine1: meta.titleLine1,
      titleLine2: meta.titleLine2,
      desc: book.summary,
      img: book.cover,
      ctaText: meta.ctaText ?? (book.isFree ? "Lo quiero gratis" : "Quiero este libro"),
      ctaUrl: book.internalRoute ?? `/catalogo#${book.id}`,
    });
    return acc;
  },
  []
);
