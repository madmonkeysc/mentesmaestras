import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ShoppingBag } from "lucide-react";
import { MM_DATA, type CatalogBook } from "@/data/editorialData";
import { useCart } from "@/context/CartContext";
import { cn, waLink } from "@/lib/utils";
import { BookCard } from "@/components/BookCard";
import { BookDetailModal } from "@/components/BookDetailModal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type FilterCategory = "todos" | CatalogBook["category"];
type SortOption = "featured" | "price-asc" | "price-desc";

const FILTER_DEFS: Array<{ key: FilterCategory; label: string }> = [
  { key: "todos", label: "Todos" },
  { key: "libros", label: "Libros publicados" },
  { key: "proximos", label: "Próximos lanzamientos" },
  { key: "negocios", label: "Negocios y marca" },
  { key: "trading", label: "Trading" },
  { key: "kids", label: "Mentes Maestras Kids" },
  { key: "gratuitos", label: "Libros gratuitos" },
];

const CATALOG_ROUTES_SHOWCASE = [
  {
    badge: "01 · Convocatoria Insignia",
    accent: "gold" as const,
    title: "100 Mujeres Cambiando el Mundo",
    description:
      "Obra colectiva de liderazgo femenino en alianza con Chingonas y Poderosas. Convocatoria abierta para coautoras.",
    image: "/assets/img/cm-authority-stage.jpg",
    imageAlt: "Líder presentando libro en escenario con estética editorial de alto nivel",
    tags: ["Coautoría", "Edición Dorada"],
    to: "/100-mujeres",
  },
  {
    badge: "02 · Caso Publicado",
    accent: "brand" as const,
    title: "Renuncia, Somos Recursos Humanos",
    description:
      "Conoce la obra publicada en Amazon y descubre los perfiles completos de sus 10 coautores especialistas en talento.",
    image: "/assets/img/cm-organic-wave.jpg",
    imageAlt: "Grupo de especialistas conversando en sesión editorial de Mentes Maestras",
    tags: ["10 Coautores", "Amazon"],
    to: "/renuncia",
  },
  {
    badge: "03 · Libro Propio",
    accent: "brand" as const,
    title: "Publica tu próximo título bajo nuestro sello",
    description:
      "De la estructura del índice hasta la maquetación, portada estratégica y lanzamiento de tu obra individual en 5 fases.",
    image: "/assets/img/sello-craft.webp",
    imageAlt: "Libro abierto de papel algodón con encuadernación artesanal en lino negro",
    tags: ["Sello Editorial", "5 Fases"],
    to: "/sello-editorial",
  },
] as const;

export function CatalogoPage() {
  const { hash } = useLocation();
  const { totalCount, openDrawer } = useCart();
  const [filter, setFilter] = useState<FilterCategory>("todos");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");
  const [selectedBook, setSelectedBook] = useState<CatalogBook | null>(null);

  const heroMetrics = useMemo(
    () => [
      { value: MM_DATA.catalog.length, label: "Obras en catálogo" },
      {
        value: MM_DATA.catalog.filter((b) => b.category === "libros").length,
        label: "Libros publicados",
      },
      {
        value: MM_DATA.catalog.filter((b) => b.category === "proximos").length,
        label: "Próximos lanzamientos",
      },
      {
        value: MM_DATA.catalog.filter((b) => b.category === "gratuitos").length,
        label: "Libros gratuitos",
      },
    ],
    [],
  );

  const filtersWithCounts = useMemo(
    () =>
      FILTER_DEFS.map((f) => ({
        ...f,
        count:
          f.key === "todos"
            ? MM_DATA.catalog.length
            : MM_DATA.catalog.filter((b) => b.category === f.key).length,
      })),
    [],
  );

  useEffect(() => {
    const hashId = hash.replace(/^#/, "");
    if (!hashId) return;
    const match = MM_DATA.catalog.find((b) => b.id === hashId);
    if (match) setSelectedBook(match);
  }, [hash]);

  const filteredBooks = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = MM_DATA.catalog.filter((b) => {
      const catMatch = filter === "todos" || b.category === filter;
      const textMatch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.summary.toLowerCase().includes(q) ||
        b.categoryLabel.toLowerCase().includes(q) ||
        Boolean(b.author && b.author.toLowerCase().includes(q));
      return catMatch && textMatch;
    });

    if (sort === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [filter, search, sort]);

  const hasActiveFilters = filter !== "todos" || search.trim().length > 0;
  const waMessage =
    "Hola Mentes Maestras Editorial, quiero recibir orientación para adquirir obras de su catálogo o cotizar un pedido especial.";

  return (
    <>
      {/* 1. HERO BIBLIOTECA EDITORIAL */}
      <section
        data-character-pose="reading"
        data-character-theme="dark"
        data-character-tip="Leyendo..."
        className="editorial-grain relative overflow-hidden border-b border-white/10 bg-[#070709] py-20 text-white sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(252,242,0,0.14),transparent_68%)] blur-3xl"
        />

        <div className="container relative z-10 mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <nav
                  className="mb-4 flex items-center gap-2 font-mono text-xs text-white/60"
                  aria-label="Ruta de navegación"
                >
                  <Link to="/" className="hover:text-[#FCF200]">
                    Inicio
                  </Link>
                  <span>/</span>
                  <span className="text-white">Catálogo</span>
                </nav>

                <span className="inline-flex items-center gap-2 rounded-full border border-[#FCF200]/30 bg-white/5 px-3.5 py-1.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#FCF200]">
                  <span className="h-2 w-2 rounded-full bg-[#FCF200]" aria-hidden="true" />
                  Biblioteca Mentes Maestras · {MM_DATA.catalog.length} obras activas
                </span>

                <h1 className="mt-5 font-display text-[clamp(2.15rem,4.4vw,3.65rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
                  Obras publicadas, guías estratégicas y{" "}
                  <span className="serif-gold">próximos lanzamientos</span>.
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75">
                  Explora por categoría o busca tu título ideal. Arma tu lista de pedido en un clic
                  para recibir confirmación y envío directo por WhatsApp (precios en MXN).
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <MagneticButton href="#biblioteca" variant="sheen" size="md">
                  Explorar biblioteca ↓
                </MagneticButton>
                <MagneticButton onClick={openDrawer} variant="dark-outline" size="md">
                  <ShoppingBag className="h-4 w-4 text-[#FCF200]" />
                  <span>Mi lista ({totalCount})</span>
                </MagneticButton>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
              {heroMetrics.map((metric) => (
                <div key={metric.label} className="flex flex-col">
                  <div className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    <AnimatedCounter value={metric.value} />
                  </div>
                  <span className="mt-1.5 inline-flex items-center gap-2 text-xs font-medium text-white/70 sm:text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FCF200]" aria-hidden="true" />
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. BIBLIOTECA FILTRABLE */}
      <section
        id="biblioteca"
        data-character-pose="magnifying"
        data-character-theme="light"
        data-character-tip="Buscando..."
        className="bg-[#F7F7F9] py-20 text-[#0A0A0E] sm:py-24"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          {/* Toolbar arquitectónica */}
          <div className="mb-10 rounded-3xl border border-black/10 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-5 md:flex-row md:items-center">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#43434D]">
                  Mostrando <strong className="text-[#0A0A0E]">{filteredBooks.length}</strong> de{" "}
                  {MM_DATA.catalog.length} obras
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      setFilter("todos");
                      setSearch("");
                    }}
                    className="font-mono text-xs font-bold text-[#0A0A0E] underline underline-offset-4 hover:text-[#43434D]"
                  >
                    Restablecer
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 sm:flex-initial">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6C6C78]"
                    aria-hidden="true"
                  />
                  <label htmlFor="catalog-search" className="sr-only">
                    Buscar libro
                  </label>
                  <input
                    id="catalog-search"
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar por título o tema..."
                    className="w-full rounded-full border border-black/15 bg-[#F7F7F9] py-2 pl-10 pr-4 text-sm text-[#0A0A0E] placeholder:text-[#6C6C78] focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FCF200]/60 sm:w-64"
                  />
                </div>

                <label htmlFor="catalog-sort" className="sr-only">
                  Ordenar catálogo
                </label>
                <select
                  id="catalog-sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="rounded-full border border-black/15 bg-[#F7F7F9] px-4 py-2 text-sm font-medium text-[#0A0A0E] focus:border-[#0A0A0E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FCF200]/60"
                >
                  <option value="featured">Orden: Destacados</option>
                  <option value="price-asc">Precio: menor a mayor</option>
                  <option value="price-desc">Precio: mayor a menor</option>
                </select>
              </div>
            </div>

            <div
              className="mt-4 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filtrar catálogo por categoría"
            >
              {filtersWithCounts.map((f) => {
                const active = filter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.key)}
                    className={cn(
                      "relative rounded-full border px-4 py-2 text-xs font-bold transition-colors",
                      active
                        ? "border-[#0A0A0E] text-white"
                        : "border-black/10 bg-[#F7F7F9] text-[#43434D] hover:border-black/30 hover:text-[#0A0A0E]",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="catalog-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#0A0A0E]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>{f.label}</span>
                      <span
                        className={cn(
                          "font-mono text-[0.68rem]",
                          active ? "text-[#FCF200]" : "text-[#6C6C78]",
                        )}
                      >
                        {f.count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredBooks.length === 0 ? (
            <div className="rounded-3xl border border-black/10 bg-white p-12 text-center shadow-sm">
              <p className="font-display text-lg font-bold text-[#0A0A0E]">
                No encontramos obras que coincidan con “{search}”.
              </p>
              <p className="mt-1.5 text-sm text-[#43434D]">
                Prueba con otra palabra clave o explora todas las colecciones disponibles.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilter("todos");
                  setSearch("");
                }}
                className="mt-5 rounded-full bg-[#0A0A0E] px-5 py-2.5 text-xs font-bold text-[#FCF200] transition-colors hover:bg-[#191922]"
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} onSelect={setSelectedBook} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. DESTACADOS DEL SELLO */}
      <section
        data-character-pose="reading"
        data-character-theme="light"
        data-character-tip="Leyendo..."
        className="border-t border-black/10 bg-white py-24 text-[#0A0A0E] sm:py-28"
      >
        <div className="container mx-auto max-w-[1200px] px-5">
          <ScrollReveal>
            <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="mb-2 inline-flex items-center gap-2 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0E]">
                  <span className="h-px w-6 bg-[#0A0A0E]" aria-hidden="true" />
                  Rutas editoriales
                </span>
                <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold leading-tight">
                  Descubre nuestras colecciones insignia o publica la tuya.
                </h2>
                <p className="mt-2.5 text-sm text-[#43434D] sm:text-base">
                  Explora nuestros lanzamientos emblemáticos o conoce cómo construir tu propio libro
                  bajo el Sello Editorial Mentes Maestras.
                </p>
              </div>

              <MagneticButton to="/se-autor" variant="outline" size="sm">
                Explorar coautorías →
              </MagneticButton>
            </div>
          </ScrollReveal>

          <div className="grid gap-8 md:grid-cols-3">
            {CATALOG_ROUTES_SHOWCASE.map((card, idx) => (
              <ScrollReveal key={card.badge} delay={idx * 0.06}>
                <NotchedProjectCard
                  to={card.to}
                  title={card.title}
                  description={card.description}
                  image={card.image}
                  imageAlt={card.imageAlt}
                  badge={card.badge}
                  tags={[...card.tags]}
                  accent={card.accent}
                  surfaceColor="#ffffff"
                  theme="light"
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CIERRE OSCURO UNIFICADO */}
      <section
        data-character-pose="jumping"
        data-character-theme="dark"
        data-character-tip="¡Brincando!"
        className="editorial-grain relative overflow-hidden border-t border-white/10 bg-[#070709] py-24 text-white sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(252,242,0,0.14),transparent_68%)] blur-3xl"
        />
        <div className="container relative z-10 mx-auto max-w-3xl px-5 text-center">
          <ScrollReveal>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#FCF200]">
              Autoría Mentes Maestras
            </span>
            <h2 className="mt-3 font-display text-[clamp(1.95rem,4vw,3.1rem)] font-extrabold leading-tight">
              ¿Quieres que el próximo título del catálogo sea{" "}
              <span className="serif-gold">el tuyo</span>?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-white/78">
              Descubre si te conviene iniciar con tu propio libro bajo nuestro sello editorial o
              sumarte a una edición colaborativa.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton to="/sello-editorial" variant="sheen" size="lg">
                Ver Sello Editorial →
              </MagneticButton>
              <MagneticButton to="/diagnostico" variant="dark-outline" size="lg">
                Hacer diagnóstico de autor
              </MagneticButton>
              <MagneticButton
                href={waLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                variant="dark-outline"
                size="lg"
              >
                WhatsApp ↗
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </>
  );
}
