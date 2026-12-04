import type * as React from "react";
import { Link } from "react-router-dom";
import { MM_DATA } from "@/data/editorialData";
import { useCienMujeresModal } from "@/context/CienMujeresModalContext";
import { waLink } from "@/lib/utils";
import {
  DuotoneTeamRoster,
  type OpenRole,
  type TeamMember,
} from "@/components/ui/duotone-team-roster";

const HERO_PUBLISHED_WOMEN_IDS = new Set([
  "victoria-carrillo",
  "francia-medina",
  "xiomara-cardoso",
  "berenice-garcia",
  "rosy-toscano",
  "marisol-aguirre",
  "alma-herrera",
  "denisse-bray",
  "sandra-labra",
  "anabel-martinez",
  "melisa-esposito",
  "angelica-carosilva",
]);

const CRAFT_BY_AUTHOR: Record<string, string> = {
  "victoria-carrillo": "Coaching Org.",
  "francia-medina": "Top Voice RH",
  "xiomara-cardoso": "Cultura Org.",
  "berenice-garcia": "Nóminas y RH",
  "rosy-toscano": "Capital Humano",
  "marisol-aguirre": "Coach Ontológica",
  "alma-herrera": "Mejora Continua",
  "denisse-bray": "Alta Dirección",
  "sandra-labra": "Finanzas PyME",
  "anabel-martinez": "Design Thinking",
  "melisa-esposito": "Imagen Ejecutiva",
  "angelica-carosilva": "Neuromarketing",
};

function shortRoleLabel(role: string): string {
  return role.replace(/^Coautora\s*·\s*/i, "");
}

function shortBio(bio: string): string {
  const firstSentence = bio.split(/(?<=\.)\s+/)[0] || bio;
  return firstSentence.length > 130 ? `${firstSentence.slice(0, 127).trimEnd()}…` : firstSentence;
}

export function CienMujeresHero() {
  const { openModal } = useCienMujeresModal();
  const collectionData = MM_DATA.collaborativeBooks[0];
  const waMessage =
    "Hola Mentes Maestras Editorial, quiero postularme e informarme sobre el próximo libro colaborativo '100 Mujeres Cambiando el Mundo'.";

  const authorMembers: TeamMember[] = MM_DATA.coauthors
    .filter((author) => HERO_PUBLISHED_WOMEN_IDS.has(author.id))
    .map((author) => {
      const isFracasa = author.books?.includes("fracasa");
      return {
        name: author.name,
        role: shortRoleLabel(author.role),
        craft: CRAFT_BY_AUTHOR[author.id] ?? "Coautora",
        bio: shortBio(author.bio),
        photo: author.photo,
        focus: "50% 18%",
        href: isFracasa ? "/fracasa" : "/renuncia",
        linkLabel: isFracasa ? "Ver en ¡Fracasa!" : "Ver en Renuncia",
      };
    });

  // Portada oficial en el lugar de entrada para dejar claro que el muro representa esta obra
  const bookCoverCard: TeamMember = {
    name: "100 Mujeres Cambiando el Mundo",
    role: "Tu próxima publicación oficial · ISBN",
    craft: "Portada oficial",
    bio: "Publicarás tu capítulo dentro de esta obra colaborativa insignia junto a Fundación Chingonas y Poderosas.",
    photo: "/assets/img/covers/100-mujeres.webp",
    focus: "50% 50%",
    exposure: 0.92,
    href: "#postular-100-mujeres",
    linkLabel: "Postularme a esta edición",
    onClick: (e) => {
      e.preventDefault();
      openModal();
    },
  };

  const members: TeamMember[] = [
    ...authorMembers.slice(0, 6),
    bookCoverCard,
    ...authorMembers.slice(6),
  ];

  const openRoles: OpenRole[] = [
    {
      mark: "¿Tú?",
      craft: "Cupo abierto",
      title: "Tu capítulo en 100 Mujeres",
      note: "Empresarias, directivas, mentoras y agentes de cambio.",
      linkLabel: "Postularme ahora",
      href: "#postular-100-mujeres",
      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        openModal();
      },
    },
    {
      mark: "QR",
      craft: "Embudo 24/7",
      title: "Tu historia vendiendo por ti",
      note: "ISBN oficial, 1 ejemplar y QR hacia tu agenda o oferta.",
      linkLabel: "Descargar Código Cien",
      href: "#codigo-cien",
    },
    {
      mark: "VIP",
      craft: "Chingonas y Poderosas",
      title: "Alianza estratégica",
      note: "10 sesiones grupales y 3 sesiones 1 a 1 incluidas.",
      linkLabel: "Ver ficha técnica PDF",
      href: collectionData.pdfUrl,
    },
  ];

  const topSlot = (
    <div className="space-y-2.5">
      <nav
        className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#C8C3B9]"
        aria-label="Ruta de navegación"
      >
        <Link to="/" className="transition-colors hover:text-[#F2CF66]">
          Inicio
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/se-autor" className="transition-colors hover:text-[#F2CF66]">
          Libros Colaborativos
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#FAF6EE]">100 Mujeres Cambiando el Mundo</span>
      </nav>

      <div className="inline-flex max-w-full items-center gap-3 rounded-xl border border-[#F2CF66]/25 bg-[#0C0B0A]/80 px-3 py-1.5 backdrop-blur-sm">
        <div className="relative h-11 w-9 shrink-0">
          <img
            src="/assets/img/book-mockup-collab.webp"
            alt="Edición 100 Mujeres Cambiando el Mundo"
            width={72}
            height={88}
            className="h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
          />
          <img
            src="/assets/img/sello-mm.png"
            alt=""
            aria-hidden="true"
            width={24}
            height={24}
            className="absolute -right-1.5 -top-1.5 h-5 w-5 object-contain"
          />
        </div>
        <div className="min-w-0 text-left">
          <p className="truncate font-mono text-[11px] font-medium uppercase tracking-wider text-[#F2CF66]">
            Obra colaborativa insignia
          </p>
          <p className="truncate text-xs text-[#EDEAE2]">
            Alianza Mentes Maestras × Chingonas y Poderosas ·{" "}
            <a
              href={waLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#F2CF66]/50 underline-offset-4 hover:text-[#F2CF66]"
            >
              WhatsApp directo
            </a>
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <DuotoneTeamRoster
      as="h1"
      preset="oro"
      columns={3}
      driftSeconds={11}
      height="min(92svh, 860px)"
      fontWeight={500}
      lineHeight={0.92}
      letterSpacing="-0.025em"
      stretch={1}
      uppercase={false}
      grain
      members={members}
      openRoles={openRoles}
      topSlot={topSlot}
      eyebrow="100 Mujeres Cambiando el Mundo · El método para vivir sin miedo"
      title={"Tu voz en\nhabitaciones\ndonde no estás"}
      intro="Las verdaderas líderes no compiten por likes efímeros: construyen activos permanentes. Integra tu capítulo junto a 99 mujeres extraordinarias con 10 sesiones grupales, 3 sesiones 1 a 1, registro ISBN y embudo QR."
      cta={{
        label: "Postularme como una de las 100",
        href: "#postular-100-mujeres",
        onClick: (e) => {
          e.preventDefault();
          openModal();
        },
      }}
      secondaryCta={{
        label: "Descargar guía gratis «Código Cien» ↓",
        href: "#codigo-cien",
      }}
      labels={{
        pause: "Pausar",
        play: "Reanudar",
        team: "Autoras publicadas de Mentes Maestras y lugares abiertos para 100 Mujeres Cambiando el Mundo",
        openRole: "Cupo disponible",
        hiring: "Convocatoria abierta",
        roleLink: "Ver detalle",
        memberLink: "Ver libro publicado",
      }}
    />
  );
}
