import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { MM_DATA, type CatalogBook } from "@/data/editorialData";
import { formatMXN, waLink } from "@/lib/utils";

export interface CartItem {
  id: string;
  qty: number;
}

interface CartContextValue {
  items: CartItem[];
  resolvedItems: Array<{ book: CatalogBook; qty: number }>;
  total: number;
  totalCount: number;
  isOpen: boolean;
  checkoutWaUrl: string;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (bookId: string) => void;
  incrementItem: (bookId: string) => void;
  decrementItem: (bookId: string) => void;
  removeItem: (bookId: string) => void;
  clearCart: () => void;
}

const CART_STORAGE_KEY = "mm_cart_v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const resolvedItems = useMemo(() => {
    const catalogList: CatalogBook[] = MM_DATA.catalog;
    const out: Array<{ book: CatalogBook; qty: number }> = [];
    for (const entry of items) {
      const book = catalogList.find((b) => b.id === entry.id);
      if (book) out.push({ book, qty: entry.qty });
    }
    return out;
  }, [items]);

  const totalCount = useMemo(
    () => resolvedItems.reduce((sum, entry) => sum + entry.qty, 0),
    [resolvedItems]
  );

  const total = useMemo(
    () => resolvedItems.reduce((sum, entry) => sum + entry.book.price * entry.qty, 0),
    [resolvedItems]
  );

  const hasUnpriced = useMemo(
    () => resolvedItems.some(({ book }) => book.price <= 0 && !book.isFree),
    [resolvedItems]
  );

  const checkoutWaUrl = useMemo(() => {
    if (!resolvedItems.length) {
      return waLink("Hola Mentes Maestras Editorial, quiero información sobre su catálogo de libros.");
    }
    const lines = resolvedItems.map(
      ({ book, qty }) => `• ${qty}× ${book.title} (${book.priceLabel})`
    );
    const totalStr = hasUnpriced
      ? total > 0
        ? `${formatMXN(total)} + títulos por confirmar`
        : "Por confirmar según lanzamiento / edición"
      : formatMXN(total);
    const msg = `Hola Mentes Maestras Editorial, quiero solicitar información/pedido de catálogo:\n${lines.join("\n")}\nTotal estimado: ${totalStr}`;
    return waLink(msg);
  }, [hasUnpriced, resolvedItems, total]);

  const openDrawer = useCallback(() => setIsOpen(true), []);
  const closeDrawer = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((bookId: string) => {
    const exists = MM_DATA.catalog.some((b) => b.id === bookId);
    if (!exists) return;
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.id === bookId);
      if (idx >= 0) {
        return prev.map((item, i) => (i === idx ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { id: bookId, qty: 1 }];
    });
    setIsOpen(true);
  }, []);

  const incrementItem = useCallback((bookId: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === bookId ? { ...item, qty: item.qty + 1 } : item)),
    );
  }, []);

  const decrementItem = useCallback((bookId: string) => {
    setItems((prev) =>
      prev.flatMap((item) => {
        if (item.id !== bookId) return [item];
        return item.qty > 1 ? [{ ...item, qty: item.qty - 1 }] : [];
      }),
    );
  }, []);

  const removeItem = useCallback((bookId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== bookId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  return (
    <CartContext.Provider
      value={{
        items,
        resolvedItems,
        total,
        totalCount,
        isOpen,
        checkoutWaUrl,
        openDrawer,
        closeDrawer,
        addItem,
        incrementItem,
        decrementItem,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
