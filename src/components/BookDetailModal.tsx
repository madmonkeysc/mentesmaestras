import { MM_DATA, type CatalogBook } from "@/data/editorialData";
import { useCart } from "@/context/CartContext";
import { useCienMujeresModal } from "@/context/CienMujeresModalContext";
import { waLink } from "@/lib/utils";
import { Modal } from "@/components/ui/Modal";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface BookDetailModalProps {
  book: CatalogBook | null;
  onClose: () => void;
}

export function BookDetailModal({ book, onClose }: BookDetailModalProps) {
  const { addItem } = useCart();
  const { openModal: openCienMujeresModal } = useCienMujeresModal();

  return (
    <Modal open={Boolean(book)} onClose={onClose} labelledBy="mm-modal-title">
      {book && (
        <div className="grid gap-6 sm:grid-cols-[190px_1fr]">
          <img
            src={book.cover}
            alt={`Portada de ${book.title}`}
            className="mx-auto w-44 rounded-xl border border-black/15 object-cover shadow-xl sm:w-full"
          />
          <div>
            <span className="font-mono text-xs font-medium text-[#736E66]">
              {book.categoryLabel} · {book.priceLabel}
            </span>
            <h3 id="mm-modal-title" className="mt-1 font-display text-2xl font-medium text-[#161513]">
              {book.title}
            </h3>
            {book.author && (
              <p className="mt-1 font-mono text-xs text-[#736E66]">Autor: {book.author}</p>
            )}
            <p className="mt-3 text-sm leading-relaxed text-[#55514B]">{book.summary}</p>
            <h4 className="mt-4 font-sans text-sm font-medium text-[#161513]">
              Qué incluye y por qué leerlo
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[#55514B]">
              {book.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {book.id === "100-mujeres-cambiando-el-mundo" && (
                <MagneticButton
                  variant="gold"
                  size="sm"
                  onClick={() => {
                    onClose();
                    openCienMujeresModal();
                  }}
                >
                  Postularme como coautora →
                </MagneticButton>
              )}
              {book.internalRoute && (
                <MagneticButton
                  to={book.internalRoute}
                  variant={book.id === "100-mujeres-cambiando-el-mundo" ? "outline" : "gold"}
                  size="sm"
                  onClick={onClose}
                >
                  Ver página especial →
                </MagneticButton>
              )}
              <MagneticButton
                variant="gold"
                size="sm"
                onClick={() => {
                  addItem(book.id);
                  onClose();
                }}
              >
                Agregar a lista de pedido
              </MagneticButton>
              {book.price > 0 && !book.isFree && (
                <MagneticButton
                  href={MM_DATA.contact.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="sm"
                >
                  Comprar en tienda online ↗
                </MagneticButton>
              )}
              <MagneticButton
                href={waLink(
                  book.isFree
                    ? `Hola Mentes Maestras Editorial, quiero recibir el libro gratuito "${book.title}".`
                    : `Hola Mentes Maestras Editorial, me interesa recibir información sobre "${book.title}" (${book.priceLabel}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
              >
                {book.isFree
                  ? "Solicitar gratis por WhatsApp ↗"
                  : book.price === 0
                    ? "Consultar disponibilidad por WhatsApp ↗"
                    : "Pedir por WhatsApp ↗"}
              </MagneticButton>
              {book.externalUrl && (
                <MagneticButton
                  href={book.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="sm"
                >
                  {book.externalLabel ?? "Ver enlace"}
                </MagneticButton>
              )}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
