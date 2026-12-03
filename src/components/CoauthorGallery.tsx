import { useEffect, useMemo, useState } from "react";
import { MM_DATA, type Coauthor } from "@/data/editorialData";
import { Modal } from "@/components/ui/Modal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";
import { buildQrSvgData, TeamLanyardRail, type LanyardMember } from "@/components/ui/team-lanyard-rail";

type BookCollectionFilter = "all" | "renuncia" | "fracasa";

interface CoauthorGalleryProps {
  theme?: "light" | "dark";
  eyebrow?: string;
  heading?: string;
  caption?: string;
  autoplay?: boolean;
  bookFilter?: BookCollectionFilter;
  showBookTabs?: boolean;
}

interface AuthorBadgeMeta {
  shortBio: string;
  tags: string[];
  tone: 1 | 2 | 3 | 4 | 5;
  imageTransform: string;
}

export const FRACASA_AUTHOR_ORDER = [
  "alma-herrera",
  "denisse-bray",
  "fernando-saldana",
  "sandra-labra",
  "miguel-villalobos",
  "humberto-carosilva",
  "anabel-martinez",
  "melisa-esposito",
  "angelica-carosilva",
  "eduardo-osorio",
] as const;

export const AUTHOR_BADGE_META: Record<string, AuthorBadgeMeta> = {
  "victoria-carrillo": {
    shortBio: "Maestra en Capital Humano con 10 años en RH automotriz y coaching organizacional.",
    tags: ["Capital Humano", "Coaching"],
    tone: 1,
    imageTransform: "translate(-11%, 4%) scale(1.45)",
  },
  "josue-vazquez": {
    shortBio: "25 años creando proyectos disruptivos de desarrollo y capital humano.",
    tags: ["Dr. Moño", "25 años RH"],
    tone: 2,
    imageTransform: "translate(7%, 2%) scale(1.48)",
  },
  "rodrigo-arciniegas": {
    shortBio: "Socio fundador de Catch Consulting con +20 años liderando RH en México y Latam.",
    tags: ["Catch Consulting", "+20 años RH"],
    tone: 3,
    imageTransform: "translate(20%, 4%) scale(1.52)",
  },
  "francia-medina": {
    shortBio: "Top Voice en LinkedIn en atracción de talento, empatía y bienestar laboral.",
    tags: ["Top Voice", "Atracción Talento"],
    tone: 4,
    imageTransform: "translate(0%, -2%) scale(1.12)",
  },
  "xiomara-cardoso": {
    shortBio: "18 años liderando digitalización de RH, cultura organizacional y retención.",
    tags: ["Cultura RH", "18 años"],
    tone: 5,
    imageTransform: "translate(-9%, 3%) scale(1.46)",
  },
  "humberto-carosilva": {
    shortBio: "Emprendedor serial, speaker internacional y especialista en IA aplicada.",
    tags: ["IA Aplicada", "MVP"],
    tone: 1,
    imageTransform: "translate(-11%, 0%) scale(1.35)",
  },
  "berenice-garcia": {
    shortBio: "Directora de Nóminas y RH enfocada en decisiones y cultura consciente.",
    tags: ["Nóminas y RH", "Cultura"],
    tone: 2,
    imageTransform: "translate(0%, 2%) scale(1.55)",
  },
  "rosy-toscano": {
    shortBio: "Más de 25 años en dirección humana dentro de la industria maquiladora.",
    tags: ["Maquiladora", "+25 años"],
    tone: 3,
    imageTransform: "translate(5%, 4%) scale(1.58)",
  },
  "marisol-aguirre": {
    shortBio: "Coach ontológico, conferencista y mentora con +25 años formando talento.",
    tags: ["Coach Ontológico", "Conferencista"],
    tone: 4,
    imageTransform: "translate(14%, 1%) scale(1.62)",
  },
  "luisa-felix": {
    shortBio: "Líder gerencial en RH formando equipos autodirigidos de alto desempeño.",
    tags: ["Liderazgo RH", "Desde 1999"],
    tone: 5,
    imageTransform: "translate(2%, 4%) scale(1.32)",
  },
  "alma-herrera": {
    shortBio: "28 años impulsando mejora continua y desarrollo organizacional en manufactura.",
    tags: ["Mejora Continua", "28 años"],
    tone: 1,
    imageTransform: "translate(-10%, 2%) scale(1.26)",
  },
  "denisse-bray": {
    shortBio: "Coach ejecutivo y de vida con +13 años formando líderes e instructores.",
    tags: ["Coaching", "Alta Dirección"],
    tone: 2,
    imageTransform: "translate(-4%, 2%) scale(1.16)",
  },
  "fernando-saldana": {
    shortBio: "Cirujano general y fundador del movimiento consciente REVOCOSALUD.",
    tags: ["Salud", "REVOCOSALUD"],
    tone: 3,
    imageTransform: "translate(5%, 1%) scale(1.18)",
  },
  "sandra-labra": {
    shortBio: "CEO financiero, contadora docente y mentora de emprendedores.",
    tags: ["Finanzas", "Educación"],
    tone: 4,
    imageTransform: "translate(13%, 2%) scale(1.24)",
  },
  "miguel-villalobos": {
    shortBio: "Ingeniero, Mentor Coach fundador de INTELIOS y vicepresidente de ICF.",
    tags: ["Mentor Coach", "CAPAAS"],
    tone: 5,
    imageTransform: "translate(-6%, 2%) scale(1.18)",
  },
  "anabel-martinez": {
    shortBio: "Ingeniera especialista en Design Thinking creando soluciones de alto impacto.",
    tags: ["Design Thinking", "Innovación"],
    tone: 2,
    imageTransform: "translate(-4%, 2%) scale(1.14)",
  },
  "melisa-esposito": {
    shortBio: "Consultora senior en imagen personal, fundadora de nonna y docente en IMODAE.",
    tags: ["Imagen Estratégica", "Marca"],
    tone: 3,
    imageTransform: "translate(-7%, 2%) scale(1.18)",
  },
  "angelica-carosilva": {
    shortBio: "Estratega de marca y neuromarketing impulsora de Despegue Project.",
    tags: ["Branding", "Neuromarketing"],
    tone: 4,
    imageTransform: "translate(10%, 2%) scale(1.22)",
  },
  "eduardo-osorio": {
    shortBio: "Psicólogo, Master Speaker en 15 países y creador del pódcast IntensaMENTE.",
    tags: ["Master Speaker", "Psicología"],
    tone: 5,
    imageTransform: "translate(0%, 2%) scale(1.16)",
  },
};

function getAuthorBookLabel(author: Coauthor): string {
  const books = author.books ?? ["renuncia"];
  const hasRenuncia = books.includes("renuncia");
  const hasFracasa = books.includes("fracasa");
  if (hasRenuncia && hasFracasa) return "Renuncia · ¡Fracasa!";
  if (hasFracasa) return "Mentes Maestras · ¡Fracasa!";
  return "Mentes Maestras · Renuncia";
}

function getAuthorLinksAndQr(author: Coauthor) {
  const links: Array<{ label: string; href: string }> = [];
  if (author.website) {
    links.push({ label: "Web", href: author.website });
  }
  if (author.linkedin) {
    links.push({ label: "LinkedIn", href: author.linkedin });
  }
  const books = author.books ?? ["renuncia"];
  const isFracasaOnly = books.includes("fracasa") && !books.includes("renuncia");
  if (links.length === 0) {
    if (isFracasaOnly) {
      links.push({ label: "Ver en ¡Fracasa!", href: "/fracasa" });
    } else {
      links.push({ label: "Libro Amazon", href: MM_DATA.contact.amazonRenunciaUrl });
    }
  }
  const qrUrl =
    author.website ||
    author.linkedin ||
    (isFracasaOnly
      ? "https://mentesmaestraseditorial.com/fracasa"
      : MM_DATA.contact.amazonRenunciaUrl);
  return { links, qrUrl };
}

function filterAuthorsByBook(filter: BookCollectionFilter): Coauthor[] {
  if (filter === "renuncia") {
    return MM_DATA.coauthors.filter((a) => !a.books || a.books.includes("renuncia"));
  }
  if (filter === "fracasa") {
    const fracasaSet = MM_DATA.coauthors.filter((a) => a.books?.includes("fracasa"));
    return [...fracasaSet].sort((a, b) => {
      const ia = FRACASA_AUTHOR_ORDER.indexOf(a.id as (typeof FRACASA_AUTHOR_ORDER)[number]);
      const ib = FRACASA_AUTHOR_ORDER.indexOf(b.id as (typeof FRACASA_AUTHOR_ORDER)[number]);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
  }
  return MM_DATA.coauthors;
}

export function CoauthorGallery({
  theme = "dark",
  eyebrow,
  heading,
  caption = "Desliza sobre el riel, jala un gafete o haz clic para voltearlo.",
  autoplay = false,
  bookFilter = "all",
  showBookTabs,
}: CoauthorGalleryProps) {
  const [activeBook, setActiveBook] = useState<BookCollectionFilter>(bookFilter);
  const [selected, setSelected] = useState<Coauthor | null>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [flippedIdx, setFlippedIdx] = useState<number | null>(null);

  useEffect(() => {
    setActiveBook(bookFilter);
    setActiveIdx(null);
    setFlippedIdx(null);
  }, [bookFilter]);

  const tabsVisible = showBookTabs ?? bookFilter === "all";

  const counts = useMemo(
    () => ({
      all: MM_DATA.coauthors.length,
      renuncia: MM_DATA.coauthors.filter((a) => !a.books || a.books.includes("renuncia")).length,
      fracasa: MM_DATA.coauthors.filter((a) => a.books?.includes("fracasa")).length,
    }),
    [],
  );

  const visibleAuthors = useMemo(() => filterAuthorsByBook(activeBook), [activeBook]);

  const lanyardItems = useMemo<LanyardMember[]>(
    () =>
      visibleAuthors.map((author, index) => {
        const meta = AUTHOR_BADGE_META[author.id];
        const { links, qrUrl } = getAuthorLinksAndQr(author);
        return {
          id: author.id,
          name: author.name,
          role: author.role.replace(/^Coautor[a]?\s·\s/i, ""),
          team: getAuthorBookLabel(author),
          image: author.photo,
          imagePosition: "50% 0%",
          imageTransform: meta?.imageTransform,
          bio: meta?.shortBio ?? author.bio,
          tags: meta?.tags ?? ["Coautor publicado"],
          tone: meta?.tone ?? (((index % 5) + 1) as 1 | 2 | 3 | 4 | 5),
          links,
          qrUrl,
        };
      }),
    [visibleAuthors],
  );

  const handleBookTabChange = (next: BookCollectionFilter) => {
    setActiveBook(next);
    setActiveIdx(null);
    setFlippedIdx(null);
  };

  const focusedIndex = flippedIdx ?? activeIdx;
  const focusedAuthor = focusedIndex !== null ? visibleAuthors[focusedIndex] ?? null : null;

  const openAuthorModal = (author: Coauthor) => {
    setSelected(author);
  };

  const selectedMeta = selected ? AUTHOR_BADGE_META[selected.id] : undefined;
  const selectedQrUrl = selected ? getAuthorLinksAndQr(selected).qrUrl : "";
  const selectedQr = useMemo(
    () => (selectedQrUrl ? buildQrSvgData(selectedQrUrl) : null),
    [selectedQrUrl],
  );
  const selectedBooks = selected?.books ?? ["renuncia"];
  const selectedEditionLabel =
    selectedBooks.includes("renuncia") && selectedBooks.includes("fracasa")
      ? "Coautoría publicada · Renuncia y ¡Fracasa!"
      : selectedBooks.includes("fracasa")
        ? "Coautoría publicada · ¡Fracasa!"
        : "Coautoría publicada · Renuncia";

  return (
    <>
      <div className={theme === "dark" ? "dark" : undefined}>
        {tabsVisible && (
          <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
            {(
              [
                { id: "all" as const, label: `Todos (${counts.all})` },
                { id: "renuncia" as const, label: `Renuncia (${counts.renuncia})` },
                { id: "fracasa" as const, label: `¡Fracasa! (${counts.fracasa})` },
              ] as const
            ).map((tab) => {
              const active = activeBook === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleBookTabChange(tab.id)}
                  className={cn(
                    "rounded-full border px-4 py-1.5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.1em] transition-colors",
                    theme === "dark"
                      ? active
                        ? "border-[#FCF200] bg-[#FCF200] text-[#070709]"
                        : "border-white/15 bg-white/[0.04] text-white/75 hover:border-white/35 hover:text-white"
                      : active
                        ? "border-[#0A0A0E] bg-[#0A0A0E] text-[#FCF200]"
                        : "border-black/15 bg-white text-[#43434D] hover:border-black/35 hover:text-[#0A0A0E]",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        <TeamLanyardRail
          key={activeBook}
          items={lanyardItems}
          eyebrow={eyebrow}
          heading={heading}
          caption={caption}
          autoplay={autoplay}
          active={activeIdx}
          onActiveChange={setActiveIdx}
          flipped={flippedIdx}
          onFlippedChange={setFlippedIdx}
          className={
            theme === "dark"
              ? "rounded-3xl border border-white/10"
              : "rounded-3xl border border-black/10"
          }
          action={
            focusedAuthor ? (
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <MagneticButton
                  variant={theme === "dark" ? "gold" : "primary"}
                  size="sm"
                  onClick={() => openAuthorModal(focusedAuthor)}
                >
                  Leer biografía completa de {focusedAuthor.name} →
                </MagneticButton>
                <MagneticButton
                  to="/diagnostico?preset=coautoria"
                  variant={theme === "dark" ? "dark-outline" : "outline"}
                  size="sm"
                >
                  Quiero mi gafete de autor →
                </MagneticButton>
              </div>
            ) : (
              <MagneticButton
                to="/diagnostico?preset=coautoria"
                variant={theme === "dark" ? "gold" : "primary"}
                size="sm"
              >
                Quiero publicar en la próxima edición →
              </MagneticButton>
            )
          }
        />
      </div>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} labelledBy="mm-modal-title">
        {selected && (
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#FCF200] bg-white shadow-md">
                <img
                  src={selected.photo}
                  alt={`Retrato de ${selected.name}`}
                  className="h-full w-full object-cover"
                  style={{
                    objectPosition: "50% 0%",
                    transform: selectedMeta?.imageTransform,
                    transformOrigin: "50% 0%",
                  }}
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#0A0A0E]">
                  {selectedEditionLabel}
                </span>
                <h3
                  id="mm-modal-title"
                  className="mt-0.5 font-display text-2xl font-extrabold text-[#0A0A0E]"
                >
                  {selected.name}
                </h3>
                <p className="text-sm text-[#6C6C78]">{selected.role}</p>
              </div>
              {selectedQr && (
                <a
                  href={selectedQrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={selectedQrUrl}
                  aria-label={`Abrir QR de ${selected.name}: ${selectedQrUrl}`}
                  className="hidden rounded-xl border border-black/10 bg-white p-1.5 shadow-sm transition-transform hover:scale-105 sm:block"
                >
                  <svg
                    viewBox={`0 0 ${selectedQr.size} ${selectedQr.size}`}
                    shapeRendering="crispEdges"
                    className="h-14 w-14 text-[#070709]"
                  >
                    <path d={selectedQr.d} fill="currentColor" />
                  </svg>
                </a>
              )}
            </div>

            {selected.chapterTitle && (
              <div className="mt-5 rounded-2xl border border-black/10 bg-[#F7F7F9] px-4 py-3 text-xs text-[#0A0A0E] sm:text-sm">
                <span className="font-mono text-[0.66rem] font-bold uppercase tracking-wider text-[#6C6C78]">
                  Capítulo publicado · ¡Fracasa!
                </span>
                <p className="mt-0.5 font-semibold text-[#0A0A0E]">«{selected.chapterTitle}»</p>
              </div>
            )}

            <div className="mt-5 space-y-3 text-base leading-relaxed text-[#43434D]">
              {(selected.fullBio && selected.fullBio.length > 0
                ? selected.fullBio
                : [selected.bio]
              ).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {selected.website && (
                <MagneticButton
                  href={selected.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="gold"
                  size="sm"
                >
                  Visitar {selected.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}{" "}
                  ↗
                </MagneticButton>
              )}
              {selected.linkedin && (
                <MagneticButton
                  href={selected.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={selected.website ? "outline" : "gold"}
                  size="sm"
                >
                  Ver perfil en LinkedIn ↗
                </MagneticButton>
              )}
              <MagneticButton
                to="/diagnostico?preset=coautoria"
                variant="primary"
                size="sm"
                onClick={() => setSelected(null)}
              >
                Quiero publicar en una colección →
              </MagneticButton>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
