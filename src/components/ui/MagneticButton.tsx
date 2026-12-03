import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "sheen" | "gold" | "luxury-gold" | "primary" | "outline" | "dark-outline";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps & {
  to?: undefined;
  href?: undefined;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
};

type ButtonAsLink = BaseProps & {
  to: string;
  href?: undefined;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

type ButtonAsAnchor = BaseProps & {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

export type MagneticButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  sheen:
    "bg-[#FCF200] text-[#0C0B0A] border border-[#FCF200] hover:bg-[#EAE000]",
  gold:
    "bg-[#FCF200] text-[#0C0B0A] border border-[#FCF200] hover:bg-[#EAE000]",
  "luxury-gold":
    "bg-[#D4AF37] text-[#0C0B0A] border border-[#D4AF37] hover:bg-[#C29B2B]",
  primary:
    "bg-[#161513] text-[#FAF8F4] border border-[#161513] hover:bg-[#2A2824]",
  outline:
    "bg-transparent text-inherit border border-black/[0.14] hover:bg-black/[0.04] hover:border-black/[0.24]",
  "dark-outline":
    "bg-white/[0.04] text-[#F3F1EC] border border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:bg-white/[0.09] hover:border-white/[0.24]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px] rounded-lg",
  md: "h-11 px-5 text-sm rounded-lg",
  lg: "h-12 px-6 text-[15px] rounded-[10px]",
};

export function MagneticButton(props: MagneticButtonProps) {
  const { variant = "gold", size = "md", className, children } = props;
  const prefersReduced = useReducedMotion();

  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-sans font-medium tracking-normal transition-[background-color,border-color,color,opacity] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 disabled:opacity-45 disabled:pointer-events-none cursor-pointer",
    variant === "luxury-gold" ? "focus-visible:ring-[#D4AF37]" : "focus-visible:ring-[#FCF200]",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  const inner = (
    <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
  );

  if ("to" in props && typeof props.to === "string") {
    return (
      <motion.div
        className="inline-flex"
        whileTap={prefersReduced ? undefined : { scale: 0.98 }}
        transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link to={props.to} className={classes} onClick={props.onClick}>
          {inner}
        </Link>
      </motion.div>
    );
  }

  if ("href" in props && typeof props.href === "string") {
    return (
      <motion.a
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        className={classes}
        whileTap={prefersReduced ? undefined : { scale: 0.98 }}
        transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
      >
        {inner}
      </motion.a>
    );
  }

  const buttonProps = props as ButtonAsButton;

  return (
    <motion.button
      type={buttonProps.type ?? "button"}
      onClick={buttonProps.onClick}
      disabled={buttonProps.disabled}
      className={classes}
      whileTap={prefersReduced || buttonProps.disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
    >
      {inner}
    </motion.button>
  );
}
