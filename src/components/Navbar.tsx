import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { MM_DATA } from "@/data/editorialData";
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

const STORE_NAV_LINK = {
  href: MM_DATA.contact.storeUrl,
  label: "Tienda ↗",
};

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
        "sticky top-0 z-50 border-b bg-[#0C0B0A] transition-colors duration-200",
        scrolled ? "border-white/[0.08]" : "border-transparent"
      )}
    >
      <div className="container mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          title="Volver al inicio"
          className="flex shrink-0 items-center gap-2.5 transition-opacity duration-150 hover:opacity-90"
          aria-label="Mentes Maestras Editorial - Volver al inicio"
        >
          <img
            src="/assets/img/logo-white.png"
            alt="Logo blanco de Mentes Maestras Editorial"
            className="h-11 w-auto object-contain sm:h-12"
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
                  "relative whitespace-nowrap px-3.5 py-2 font-sans text-sm transition-colors duration-150",
                  active
                    ? "font-medium text-[#F3F1EC]"
                    : "font-normal text-[#ABA69D] hover:text-[#F3F1EC]"
                )}
              >
                <span className="relative z-10">{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-active-line"
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-3.5 bottom-0.5 h-[1.5px] bg-[#FCF200]"
                  />
                )}
              </Link>
            );
          })}
          <a
            href={STORE_NAV_LINK.href}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap px-3.5 py-2 font-sans text-sm font-medium text-[#FCF200] transition-colors duration-150 hover:text-white"
          >
            {STORE_NAV_LINK.label}
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Abrir lista de pedido"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.04] px-3 text-xs font-medium text-[#F3F1EC] transition-colors duration-150 hover:border-white/[0.24] hover:bg-white/[0.08]"
          >
            <ShoppingBag className="h-4 w-4 stroke-[1.5] text-[#ABA69D]" />
            <span className="font-mono tabular-nums">{totalCount}</span>
          </button>

          <Link
            to="/diagnostico"
            className="hidden h-9 items-center whitespace-nowrap rounded-lg bg-[#F3F1EC] px-4 font-sans text-[13px] font-medium text-[#0C0B0A] transition-colors duration-150 hover:bg-[#FCF200] sm:inline-flex"
          >
            Diagnóstico 60s →
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.04] text-[#F3F1EC] transition-colors duration-150 hover:bg-white/[0.08] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4 stroke-[1.5]" /> : <Menu className="h-4 w-4 stroke-[1.5]" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#0C0B0A] lg:hidden"
            aria-label="Menú móvil"
          >
            <div className="container mx-auto flex flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-lg px-3.5 py-2.5 font-sans text-sm transition-colors duration-150",
                      active
                        ? "bg-white/[0.06] font-medium text-[#F3F1EC]"
                        : "font-normal text-[#ABA69D] hover:bg-white/[0.04] hover:text-[#F3F1EC]"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={STORE_NAV_LINK.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3.5 py-2.5 font-sans text-sm font-medium text-[#FCF200] transition-colors duration-150 hover:bg-white/[0.04] hover:text-white"
              >
                Tienda en línea ↗
              </a>
              <Link
                to="/diagnostico"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex h-10 items-center justify-center rounded-lg bg-[#FCF200] px-4 font-sans text-sm font-medium text-[#0C0B0A] transition-colors duration-150 hover:bg-[#EAE000]"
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
