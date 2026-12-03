export interface GuideVisualMeta {
  image: string;
  tags: string[];
}

export const GUIDE_CARD_VISUALS: Record<string, GuideVisualMeta> = {
  "marca-personal-autor": {
    image: "/assets/img/branding-speaker.webp",
    tags: ["Marca Personal", "Autoridad"],
  },
  "como-empezar-a-escribir": {
    image: "/assets/img/hero-editorial.webp",
    tags: ["Escritura", "Primer Borrador"],
  },
  "publicar-con-exito": {
    image: "/assets/img/book-mockup-individual.webp",
    tags: ["Publicación", "10 Pasos"],
  },
};

export function getGuideVisual(id: string, fallbackTag: string): GuideVisualMeta {
  return (
    GUIDE_CARD_VISUALS[id] ?? {
      image: "/assets/img/hero-editorial.webp",
      tags: [fallbackTag],
    }
  );
}
