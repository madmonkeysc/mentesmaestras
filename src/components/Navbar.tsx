import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { to: "/100-mujeres", label: "100 Mujeres" },
  { to: "/sello-editorial", label: "Sello Editorial" },
  { to: "/se-autor", label: "Sé Coautor" },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/guias", label: "Guías" },
  { to: "/contacto", label: "Contacto" },
];

export function Navbar() {
  const { pathname } = useLocation();
  const { totalCount, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-[#070709] transition-colors duration-300",
        scrolled ? "border-white/10" : "border-transparent"
      )}
    >
      <div className="container mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-2.5 sm:py-3">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          title="Volver al inicio"
          className="flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-90"
          aria-label="Mentes Maestras Editorial - Volver al inicio"
        >
          <img
            src="/assets/img/logo-white.png"
            alt="Logo blanco de Mentes Maestras Editorial"
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "relative whitespace-nowrap px-3.5 py-2 font-sans text-[0.9rem] tracking-[0.01em] transition-colors",
                  active
                    ? "font-semibold text-[#FCF200]"
                    : "font-medium text-white/75 hover:text-[#FCF200]"
                )}
              >
                <span className="relative z-10">{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-active-line"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-3.5 bottom-0.5 h-[1.5px] rounded-full bg-[#FCF200]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Abrir lista de pedido"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#FCF200]/70 hover:bg-white/10"
          >
            <ShoppingBag className="h-4 w-4 text-[#FCF200]" />
            <span className="font-mono">{totalCount}</span>
          </button>

          <Link
            to="/diagnostico"
            className="hidden whitespace-nowrap rounded-full bg-[#FCF200] px-4 py-2 font-sans text-[0.82rem] font-semibold tracking-[0.01em] text-[#070709] shadow-[0_8px_24px_rgba(252,242,0,0.28)] transition-all hover:scale-[1.03] hover:bg-[#FFF85C] sm:inline-flex"
          >
            Diagnóstico 60s →
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#070709] lg:hidden"
            aria-label="Menú móvil"
          >
            <div className="container mx-auto flex flex-col gap-1.5 px-5 py-4">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl px-4 py-2.5 font-sans text-[0.95rem] transition-colors",
                      active
                        ? "bg-white/[0.06] font-semibold text-[#FCF200]"
                        : "font-medium text-white/80 hover:bg-white/5 hover:text-[#FCF200]"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                to="/diagnostico"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-full bg-[#FCF200] px-4 py-2.5 text-center font-sans text-sm font-semibold tracking-[0.01em] text-[#070709] transition-colors hover:bg-[#FFF85C]"
              >
                Diseñar mi ruta de autor →
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
