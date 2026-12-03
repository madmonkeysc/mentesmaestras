import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NotchedProjectCardProps {
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  badge?: string;
  tags?: string[];
  to?: string;
  href?: string;
  active?: boolean;
  onClick?: () => void;
  surfaceColor?: string;
  theme?: "light" | "dark";
  accent?: "brand" | "gold";
  className?: string;
}

const CONCAVE_FILLET_PATH = "M 24 0 L 24 24 L 0 24 A 24 24 0 0 0 24 0 Z";

export function NotchedProjectCard({
  title,
  description,
  image,
  imageAlt,
  badge,
  tags = [],
  to,
  href,
  active = false,
  onClick,
  surfaceColor = "#ffffff",
  theme = "light",
  accent = "brand",
  className,
}: NotchedProjectCardProps) {
  const dark = theme === "dark";
  const gold = accent === "gold";

  const content = (
    <article className="flex h-full flex-col">
      {/* Notched cover visual */}
      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[24px] bg-neutral-900">
        <img
          src={image}
          alt={imageAlt ?? title}
          loading="lazy"
          className={cn(
            "h-full w-full object-cover transition-all duration-500 ease-out",
            active
              ? "scale-[1.02] grayscale-0"
              : "grayscale group-hover:scale-[1.04] group-hover:grayscale-0",
          )}
        />

        {badge && (
          <span
            className={cn(
              "pointer-events-none absolute left-1/2 top-3.5 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-wider backdrop-blur-md transition-colors duration-300",
              active
                ? gold
                  ? "border-[#D4AF37]/60 bg-[#070709]/85 text-[#E5C45E]"
                  : "border-[#FCF200]/55 bg-[#070709]/85 text-[#FCF200]"
                : "border-white/15 bg-[#070709]/65 text-white/95",
            )}
          >
            {badge}
          </span>
        )}

        {/* Concentric concave bottom-right cutout */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 z-10 h-[66px] w-[66px] rounded-tl-[36px]"
          style={{ backgroundColor: surfaceColor }}
        />
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[65.5px] right-0 z-10 h-6 w-6"
        >
          <path d={CONCAVE_FILLET_PATH} fill={surfaceColor} />
        </svg>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-[65.5px] z-10 h-6 w-6"
        >
          <path d={CONCAVE_FILLET_PATH} fill={surfaceColor} />
        </svg>

        {/* Action circle */}
        <div
          aria-hidden="true"
          className={cn(
            "absolute bottom-0 right-0 z-20 flex size-[54px] items-center justify-center rounded-full transition-all duration-300 ease-out",
            active
              ? gold
                ? "scale-[1.06] bg-gradient-to-br from-[#E5C45E] to-[#B8891E] text-[#070709] shadow-[0_10px_24px_rgba(212,175,55,0.38)]"
                : "scale-[1.06] bg-[#FCF200] text-[#070709] shadow-[0_10px_24px_rgba(252,242,0,0.35)]"
              : dark
                ? gold
                  ? "bg-[#1C1C22] text-white group-hover:scale-[1.06] group-hover:bg-gradient-to-br group-hover:from-[#E5C45E] group-hover:to-[#B8891E] group-hover:text-[#070709]"
                  : "bg-[#1C1C22] text-white group-hover:scale-[1.06] group-hover:bg-[#FCF200] group-hover:text-[#070709]"
                : gold
                  ? "bg-[#0A0A0E] text-white group-hover:scale-[1.06] group-hover:bg-gradient-to-br group-hover:from-[#E5C45E] group-hover:to-[#B8891E] group-hover:text-[#070709] group-hover:shadow-[0_10px_24px_rgba(212,175,55,0.38)]"
                  : "bg-[#0A0A0E] text-white group-hover:scale-[1.06] group-hover:bg-[#FCF200] group-hover:text-[#070709] group-hover:shadow-[0_10px_24px_rgba(252,242,0,0.35)]",
          )}
        >
          <ArrowUpRight
            className={cn(
              "size-5 transition-transform duration-300",
              active
                ? "-translate-y-0.5 translate-x-0.5"
                : "group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
            )}
            strokeWidth={2}
          />
        </div>
      </div>

      {/* Text & tags below image */}
      <div className="flex flex-1 flex-col pt-5">
        <h3
          className={cn(
            "font-display text-[1.16rem] font-semibold leading-snug tracking-tight transition-colors sm:text-[1.22rem]",
            dark ? "text-white" : "text-[#0A0A0E]",
          )}
        >
          {title}
        </h3>
        <p
          className={cn(
            "mt-2 line-clamp-3 text-sm leading-relaxed",
            dark ? "text-white/70" : "text-[#43434D]",
          )}
        >
          {description}
        </p>

        {tags.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2 pt-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className={cn(
                  "rounded-md border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors duration-300",
                  dark
                    ? active
                      ? gold
                        ? "border-[#D4AF37]/45 bg-[#D4AF37] text-[#070709]"
                        : "border-[#FCF200]/35 bg-[#FCF200] text-[#070709]"
                      : "border-white/15 bg-white/5 text-white/75"
                    : active
                      ? "border-[#0A0A0E]/25 bg-[#0A0A0E] text-white"
                      : "border-[#0A0A0E]/20 bg-white text-[#43434D]",
                )}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );

  const wrapperClass = cn(
    "group flex h-full flex-col rounded-[24px] outline-none focus-visible:ring-2 focus-visible:ring-offset-4",
    gold ? "focus-visible:ring-[#D4AF37]" : "focus-visible:ring-[#FCF200]",
    className,
  );

  if (to) {
    return (
      <Link to={to} className={wrapperClass}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={/^https?:/.test(href) ? "_blank" : undefined}
        rel={/^https?:/.test(href) ? "noopener noreferrer" : undefined}
        className={wrapperClass}
      >
        {content}
      </a>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={cn(wrapperClass, "w-full cursor-pointer text-left")}
      >
        {content}
      </button>
    );
  }

  return <div className={wrapperClass}>{content}</div>;
}
