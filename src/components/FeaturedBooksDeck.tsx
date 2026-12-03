import { useMemo } from "react";
import { MM_DATA, type CatalogBook } from "@/data/editorialData";
import { useCienMujeresModal } from "@/context/CienMujeresModalContext";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PhotoDeck, type DeckPhoto } from "@/components/ui/photo-deck";

interface FeaturedBooksDeckProps {
  onSelectBook?: (book: CatalogBook) => void;
}

export function FeaturedBooksDeck({ onSelectBook }: FeaturedBooksDeckProps) {
  const { openModal } = useCienMujeresModal();

  const deckBooks = useMemo<DeckPhoto[]>(() => {
    const openBook = (id: string) => {
      const book = MM_DATA.catalog.find((item) => item.id === id);
      if (book && onSelectBook) onSelectBook(book);
    };

    return [
      {
        src: "/assets/img/covers/100-mujeres.webp",
        title: "100 Mujeres Cambiando el Mundo",
        place: "Próximo lanzamiento · Convocatoria abierta para escritoras",
        note: "El método para vivir sin miedo. Obra colaborativa insignia en alianza con Chingonas y Poderosas diseñada para reunir 100 historias reales de liderazgo y transformación.",
        actions: (
          <>
            <MagneticButton onClick={openModal} variant="gold">
              Únete como escritora →
            </MagneticButton>
            <MagneticButton to="/100-mujeres" variant="dark-outline">
              Ver detalles de la obra →
            </MagneticButton>
          </>
        ),
      },
      {
        src: "/assets/img/covers/renuncia.webp",
        title: "Renuncia, Somos Recursos Humanos",
        place: "Caso real publicado · Disponible en Amazon · $297 MXN",
        note: "Diez especialistas y líderes de Capital Humano de industrias automotriz, manufacturera y consultoría se reunieron en este libro colaborativo para revelar aciertos, errores reales y una visión humana detrás de Recursos Humanos.",
        actions: (
          <>
            <MagneticButton
              href={MM_DATA.contact.amazonRenunciaUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="gold"
            >
              Ver obra en Amazon ↗
            </MagneticButton>
            <MagneticButton to="/renuncia" variant="dark-outline">
              Ver libro y los 10 autores →
            </MagneticButton>
          </>
        ),
      },
      {
        src: "/assets/img/covers/fracasa.webp",
        title: "¡Fracasa! Porque el éxito comienza con un tropiezo",
        place: "Libro publicado · 10 Coautores · $407 MXN",
        note: "¿Qué pasaría si el tropiezo no fuera el final, sino el inicio? Una invitación honesta a convertir los errores en aprendizaje estratégico y autoridad real.",
        actions: (
          <>
            {onSelectBook ? (
              <MagneticButton variant="gold" onClick={() => openBook("fracasa")}>
                Quiero este libro →
              </MagneticButton>
            ) : (
              <MagneticButton to="/fracasa" variant="gold">
                Quiero este libro →
              </MagneticButton>
            )}
            <MagneticButton to="/fracasa" variant="dark-outline">
              Ver libro y los 10 autores →
            </MagneticButton>
          </>
        ),
      },
      {
        src: "/assets/img/covers/el-ultimo-fracaso.webp",
        title: "El Último Fracaso",
        place: "Obra destacada · Humberto Carosilva",
        note: "Fracasos, secretos, hacks y lo mejor: 50 prompts para emprender tu imperio. Fracasar ya no es opción bajo el Sello Editorial Mentes Maestras.",
        actions: (
          <>
            {onSelectBook ? (
              <MagneticButton variant="gold" onClick={() => openBook("el-ultimo-fracaso")}>
                Solicitar ejemplar →
              </MagneticButton>
            ) : (
              <MagneticButton to="/catalogo" variant="gold">
                Solicitar ejemplar →
              </MagneticButton>
            )}
            <MagneticButton to="/catalogo" variant="dark-outline">
              Explorar catálogo
            </MagneticButton>
          </>
        ),
      },
    ];
  }, [onSelectBook, openModal]);

  return (
    <PhotoDeck
      photos={deckBooks}
      heading="Obras insignia del sello · Haz scroll para recorrerlos"
      theme="dark"
      aspect="book"
      scrollDriven
    />
  );
}
