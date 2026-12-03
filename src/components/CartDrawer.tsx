import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatMXN } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function CartDrawer() {
  const {
    resolvedItems,
    total,
    isOpen,
    checkoutWaUrl,
    closeDrawer,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
  } = useCart();

  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeDrawer]);

  const hasUnpriced = resolvedItems.some(({ book }) => book.price <= 0 && !book.isFree);
  const displayTotal = hasUnpriced
    ? total > 0
      ? `${formatMXN(total)} + por confirmar`
      : "Por confirmar"
    : formatMXN(total);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeDrawer}
          className="fixed inset-0 z-[130] flex justify-end bg-[#070709]/65 backdrop-blur-sm"
        >
          <motion.aside
            initial={prefersReduced ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={prefersReduced ? undefined : { x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-black/10 bg-white text-[#0A0A0E] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#0A0A0E]" />
                <h2 id="cart-title" className="font-display text-xl font-bold">
                  Lista de pedido editorial
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Cerrar carrito"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-[#0A0A0E] transition-colors hover:bg-[#0A0A0E] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {resolvedItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-black/10 bg-white">
                    <ShoppingBag className="h-6 w-6 text-[#6C6C78]" />
                  </div>
                  <p className="font-display text-lg font-bold">Tu selección está vacía</p>
                  <p className="mt-1 max-w-xs text-sm text-[#43434D]">
                    Agrega títulos del catálogo para preparar tu pedido editorial directo por WhatsApp.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {resolvedItems.map(({ book, qty }) => (
                    <motion.li
                      key={book.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 24 }}
                      className="flex items-center gap-3.5 rounded-2xl border border-black/10 bg-white p-3.5 shadow-sm"
                    >
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="h-16 w-12 shrink-0 rounded-md object-cover shadow"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-sans text-sm font-bold text-[#0A0A0E]">
                          {book.title}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs text-[#6C6C78]">
                          {book.priceLabel}
                        </p>
                        <div className="mt-2 inline-flex items-center rounded-full border border-black/10 bg-[#F7F7F9] p-0.5">
                          <button
                            type="button"
                            onClick={() => decrementItem(book.id)}
                            aria-label={`Quitar un ejemplar de ${book.title}`}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#43434D] transition-colors hover:bg-white hover:text-[#0A0A0E]"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="min-w-[1.75rem] text-center font-mono text-xs font-bold text-[#0A0A0E]">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => incrementItem(book.id)}
                            aria-label={`Agregar un ejemplar de ${book.title}`}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#43434D] transition-colors hover:bg-white hover:text-[#0A0A0E]"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(book.id)}
                        aria-label={`Quitar ${book.title}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/10 text-[#6C6C78] transition-colors hover:border-black/25 hover:text-[#0A0A0E]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-black/10 bg-white px-6 py-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[#6C6C78]">
                  Total estimado
                </span>
                <strong className="font-display text-2xl font-extrabold text-[#0A0A0E]">
                  {displayTotal}
                </strong>
              </div>
              <div className="flex flex-col gap-2.5">
                <MagneticButton
                  href={checkoutWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="sheen"
                  className="w-full"
                >
                  Enviar pedido por WhatsApp →
                </MagneticButton>
                {resolvedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="rounded-full border border-black/15 px-4 py-2 text-xs font-semibold text-[#43434D] transition-colors hover:border-black/40 hover:text-[#0A0A0E]"
                  >
                    Vaciar lista
                  </button>
                )}
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
