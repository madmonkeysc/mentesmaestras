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
        "group flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]",
        isCienMujeres
          ? "border-[#D4AF37]/45 hover:border-[#D4AF37]"
          : "border-black/[0.08] hover:border-black/[0.18]",
      )}
    >
      <button
        type="button"
        onClick={() => onSelect(book)}
        aria-label={`Ver ficha editorial de ${book.title}`}
        className="relative block aspect-[3/4] w-full cursor-pointer overflow-hidden bg-[#171615] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FCF200]"
      >
        <img
          src={book.cover}
          alt={`Portada de ${book.title}`}
          width={600}
          height={800}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <span
          className={cn(
            "pointer-events-none absolute left-3 top-3 z-10 rounded-md border px-2.5 py-0.5 font-mono text-xs font-medium",
            isCienMujeres
              ? "border-[#D4AF37]/50 bg-[#0C0B0A]/90 text-[#E5C45E]"
              : book.isFree
                ? "border-[#FCF200]/45 bg-[#0C0B0A]/90 text-[#FCF200]"
                : "border-white/[0.12] bg-[#0C0B0A]/80 text-[#F3F1EC]",
          )}
        >
          {book.badge || book.categoryLabel}
        </span>
      </button>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <span className="font-mono text-xs text-[#736E66]">
            {book.author ?? book.categoryLabel}
          </span>
          <h3 className="mt-1.5 font-sans text-[17px] font-medium leading-snug text-[#161513]">
            {book.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#55514B]">{book.summary}</p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-black/[0.08] pt-4">
          {book.isFree ? (
            <span className="inline-flex items-center rounded-md bg-[#161513] px-2.5 py-0.5 font-mono text-xs font-medium text-[#FCF200]">
              Gratuito
            </span>
          ) : (
            <strong className="font-mono text-sm font-medium tabular-nums text-[#161513]">
              {book.priceLabel}
            </strong>
          )}

          <div className="flex items-center gap-2">
            {isCienMujeres ? (
              <>
                <button
                  type="button"
                  onClick={openModal}
                  className="rounded-lg bg-[#D4AF37] px-3 py-1.5 text-xs font-medium text-[#0C0B0A] transition-colors duration-150 hover:bg-[#C29B2B]"
                >
                  Postularme →
                </button>
                <Link
                  to="/100-mujeres"
                  className="rounded-lg border border-black/[0.14] px-3 py-1.5 text-xs font-medium text-[#161513] transition-colors duration-150 hover:border-black/[0.24] hover:bg-black/[0.04]"
                >
                  Ver página
                </Link>
              </>
            ) : book.internalRoute ? (
              <>
                <Link
                  to={book.internalRoute}
                  className="rounded-lg bg-[#161513] px-3 py-1.5 text-xs font-medium text-[#FAF8F4] transition-colors duration-150 hover:bg-[#2A2824]"
                >
                  Ver página →
                </Link>
                <button
                  type="button"
                  onClick={() => addItem(book.id)}
                  className="rounded-lg border border-black/[0.14] px-3 py-1.5 text-xs font-medium text-[#161513] transition-colors duration-150 hover:border-black/[0.24] hover:bg-black/[0.04]"
                >
                  + Lista
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onSelect(book)}
                  className="rounded-lg border border-black/[0.14] px-3 py-1.5 text-xs font-medium text-[#161513] transition-colors duration-150 hover:border-black/[0.24] hover:bg-black/[0.04]"
                >
                  {book.isFree ? "Lo quiero gratis" : "Detalles"}
                </button>
                <button
                  type="button"
                  onClick={() => addItem(book.id)}
                  className="rounded-lg bg-[#161513] px-3 py-1.5 text-xs font-medium text-[#FAF8F4] transition-colors duration-150 hover:bg-[#2A2824]"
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
