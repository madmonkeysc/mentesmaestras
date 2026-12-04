import { useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { MM_DATA } from "@/data/editorialData";
import { useCart } from "@/context/CartContext";
import { formatMXN } from "@/lib/utils";
import { useDialogFocus } from "@/lib/useDialogFocus";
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
  const panelRef = useRef<HTMLElement>(null);

  useDialogFocus(isOpen, panelRef, closeDrawer);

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
          className="fixed inset-0 z-[130] flex justify-end bg-[#0C0B0A]/65 backdrop-blur-sm"
        >
          <motion.aside
            ref={panelRef}
            initial={prefersReduced ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={prefersReduced ? undefined : { x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-black/[0.08] bg-white text-[#161513] shadow-[0_16px_48px_rgba(0,0,0,0.2)]"
          >
            <div className="flex items-center justify-between border-b border-black/[0.08] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 stroke-[1.5] text-[#55514B]" />
                <h2 id="cart-title" className="font-sans text-lg font-medium">
                  Lista de pedido editorial
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Cerrar carrito"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-black/[0.12] bg-white text-[#161513] transition-colors duration-150 hover:bg-[#161513] hover:text-white"
              >
                <X className="h-4 w-4 stroke-[1.5]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {resolvedItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl border border-black/[0.08] bg-[#F7F5F0]">
                    <ShoppingBag className="h-6 w-6 stroke-[1.5] text-[#736E66]" />
                  </div>
                  <p className="font-sans text-base font-medium text-[#161513]">Tu selección está vacía</p>
                  <p className="mt-1 max-w-xs text-sm text-[#55514B]">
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
                      className="flex items-center gap-3.5 rounded-2xl border border-black/[0.08] bg-white p-3.5"
                    >
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="h-16 w-12 shrink-0 rounded-md object-cover shadow-sm"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-sans text-sm font-medium text-[#161513]">
                          {book.title}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs text-[#736E66]">
                          {book.priceLabel}
                        </p>
                        <div className="mt-2 inline-flex items-center rounded-lg border border-black/[0.08] bg-[#F7F5F0] p-0.5">
                          <button
                            type="button"
                            onClick={() => decrementItem(book.id)}
                            aria-label={`Quitar un ejemplar de ${book.title}`}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[#55514B] transition-colors duration-150 hover:bg-white hover:text-[#161513]"
                          >
                            <Minus className="h-3 w-3 stroke-[1.5]" aria-hidden="true" />
                          </button>
                          <span className="min-w-[1.75rem] text-center font-mono text-xs font-medium tabular-nums text-[#161513]">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => incrementItem(book.id)}
                            aria-label={`Agregar un ejemplar de ${book.title}`}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[#55514B] transition-colors duration-150 hover:bg-white hover:text-[#161513]"
                          >
                            <Plus className="h-3 w-3 stroke-[1.5]" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(book.id)}
                        aria-label={`Quitar ${book.title}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] text-[#736E66] transition-colors duration-150 hover:border-black/[0.2] hover:text-[#161513]"
                      >
                        <Trash2 className="h-3.5 w-3.5 stroke-[1.5]" />
                      </button>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-black/[0.08] bg-white px-6 py-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs text-[#736E66]">
                  Total estimado
                </span>
                <strong className="font-mono text-xl font-medium tabular-nums text-[#161513]">
                  {displayTotal}
                </strong>
              </div>
              <div className="flex flex-col gap-2.5">
                <MagneticButton
                  href={checkoutWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="gold"
                  className="w-full"
                >
                  Enviar pedido por WhatsApp →
                </MagneticButton>
                <MagneticButton
                  href={MM_DATA.contact.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  className="w-full"
                >
                  Comprar directo en tienda online ↗
                </MagneticButton>
                {resolvedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="h-9 rounded-lg border border-black/[0.12] px-4 text-xs font-medium text-[#55514B] transition-colors duration-150 hover:border-black/[0.25] hover:text-[#161513]"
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
