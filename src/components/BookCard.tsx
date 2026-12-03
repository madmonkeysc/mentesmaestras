import { Link } from "react-router-dom";
import type { CatalogBook } from "@/data/editorialData";
import { useCart } from "@/context/CartContext";
import { useCienMujeresModal } from "@/context/CienMujeresModalContext";
import { cn } from "@/lib/utils";

interface BookCardProps {
  book: CatalogBook;
  onSelect: (book: CatalogBook) => void;
}

export function BookCard({ book, onSelect }: BookCardProps) {
  const { addItem } = useCart();
  const { openModal } = useCienMujeresModal();
  const isCienMujeres = book.id === "100-mujeres-cambiando-el-mundo";

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-[26px] border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(7,7,9,0.09)]",
        isCienMujeres
          ? "border-[#D4AF37]/45 hover:border-[#D4AF37]"
          : "border-black/10 hover:border-black/25",
      )}
    >
      <div
        onClick={() => onSelect(book)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(book);
          }
        }}
        className="relative aspect-[3/4] cursor-pointer overflow-hidden bg-[#111116]"
      >
        <img
          src={book.cover}
          alt={`Portada de ${book.title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <span
          className={cn(
            "pointer-events-none absolute left-3.5 top-3.5 z-10 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] backdrop-blur-md",
            isCienMujeres
              ? "border-[#D4AF37]/50 bg-[#070709]/80 text-[#E5C45E]"
              : book.isFree
                ? "border-[#FCF200]/45 bg-[#070709]/85 text-[#FCF200]"
                : "border-white/15 bg-[#070709]/70 text-white/95",
          )}
        >
          {book.badge || book.categoryLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#6C6C78]">
            {book.author ?? book.categoryLabel}
          </span>
          <h3 className="mt-1.5 font-display text-[1.12rem] font-bold leading-snug tracking-tight text-[#0A0A0E]">
            {book.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#43434D]">{book.summary}</p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-black/10 pt-4">
          {book.isFree ? (
            <span className="inline-flex items-center rounded-full bg-[#0A0A0E] px-3 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#FCF200]">
              Gratuito
            </span>
          ) : (
            <strong className="font-display text-base font-bold text-[#0A0A0E]">
              {book.priceLabel}
            </strong>
          )}

          <div className="flex items-center gap-2">
            {isCienMujeres ? (
              <>
                <button
                  type="button"
                  onClick={openModal}
                  className="rounded-full bg-gradient-to-r from-[#C6972C] via-[#E5C45E] to-[#B8891E] px-3.5 py-1.5 text-xs font-bold text-[#070709] shadow-sm transition-all hover:brightness-105"
                >
                  Postularme →
                </button>
                <Link
                  to="/100-mujeres"
                  className="rounded-full border border-black/20 px-3 py-1.5 text-xs font-bold text-[#0A0A0E] transition-colors hover:border-[#0A0A0E] hover:bg-black/5"
                >
                  Ver página
                </Link>
              </>
            ) : book.internalRoute ? (
              <>
                <Link
                  to={book.internalRoute}
                  className="rounded-full bg-[#0A0A0E] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#191922]"
                >
                  Ver página →
                </Link>
                <button
                  type="button"
                  onClick={() => addItem(book.id)}
                  className="rounded-full border border-black/20 px-3 py-1.5 text-xs font-bold text-[#0A0A0E] transition-colors hover:border-[#0A0A0E] hover:bg-black/5"
                >
                  + Lista
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onSelect(book)}
                  className="rounded-full border border-black/20 px-3.5 py-1.5 text-xs font-bold text-[#0A0A0E] transition-colors hover:border-[#0A0A0E] hover:bg-black/5"
                >
                  {book.isFree ? "Lo quiero gratis" : "Detalles"}
                </button>
                <button
                  type="button"
                  onClick={() => addItem(book.id)}
                  className="rounded-full bg-[#0A0A0E] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#191922]"
                >
                  + Lista
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
