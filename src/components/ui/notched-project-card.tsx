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
      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-[#171615]">
        <img
          src={image}
          alt={imageAlt ?? title}
          loading="lazy"
          className={cn(
            "h-full w-full object-cover transition-[filter,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            active ? "grayscale-0" : "grayscale group-hover:grayscale-0",
          )}
        />

        {/* Concentric concave bottom-right cutout */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 z-10 h-16 w-16 rounded-tl-[32px]"
          style={{ backgroundColor: surfaceColor }}
        />
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-16 right-0 z-10 h-6 w-6"
        >
          <path d={CONCAVE_FILLET_PATH} fill={surfaceColor} />
        </svg>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-16 z-10 h-6 w-6"
        >
          <path d={CONCAVE_FILLET_PATH} fill={surfaceColor} />
        </svg>

        {/* Action circle */}
        <div
          aria-hidden="true"
          className={cn(
            "absolute bottom-0 right-0 z-20 flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
            active
              ? gold
                ? "bg-[#D4AF37] text-[#0C0B0A]"
                : "bg-[#FCF200] text-[#0C0B0A]"
              : dark
                ? gold
                  ? "bg-[#24221F] text-[#F3F1EC] group-hover:bg-[#D4AF37] group-hover:text-[#0C0B0A]"
                  : "bg-[#24221F] text-[#F3F1EC] group-hover:bg-[#FCF200] group-hover:text-[#0C0B0A]"
                : gold
                  ? "bg-[#161513] text-[#FAF8F4] group-hover:bg-[#D4AF37] group-hover:text-[#0C0B0A]"
                  : "bg-[#161513] text-[#FAF8F4] group-hover:bg-[#FCF200] group-hover:text-[#0C0B0A]",
          )}
        >
          <ArrowUpRight className="size-5" strokeWidth={1.5} />
        </div>
      </div>

      {/* Text & tags below image */}
      <div className="flex flex-1 flex-col pt-5">
        {badge && (
          <span
            className={cn(
              "mb-1.5 font-mono text-xs font-medium",
              gold
                ? dark
                  ? "text-[#D4AF37]"
                  : "text-[#8A6212]"
                : dark
                  ? "text-[#ABA69D]"
                  : "text-[#736E66]",
            )}
          >
            {badge}
          </span>
        )}
        <h3
          className={cn(
            "font-sans text-lg font-medium leading-snug tracking-[-0.01em] transition-colors duration-150",
            dark ? "text-[#F3F1EC]" : "text-[#161513]",
          )}
        >
          {title}
        </h3>
        <p
          className={cn(
            "mt-2 line-clamp-3 text-sm leading-relaxed",
            dark ? "text-[#ABA69D]" : "text-[#55514B]",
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
                  "rounded-md border px-2 py-0.5 font-mono text-xs transition-colors duration-150",
                  dark
                    ? active
                      ? gold
                        ? "border-[#D4AF37]/45 bg-[#D4AF37] text-[#0C0B0A]"
                        : "border-[#FCF200]/35 bg-[#FCF200] text-[#0C0B0A]"
                      : "border-white/[0.1] bg-white/[0.04] text-[#ABA69D]"
                    : active
                      ? "border-[#161513]/25 bg-[#161513] text-[#FAF8F4]"
                      : "border-black/[0.1] bg-transparent text-[#55514B]",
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
    "group flex h-full flex-col rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-offset-4",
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
