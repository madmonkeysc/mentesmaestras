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
    "relative overflow-hidden bg-[#FCF200] text-[#070709] border border-[#FCF200] shadow-[0_14px_34px_rgba(252,242,0,0.28)] hover:bg-[#FFF85C] hover:shadow-[0_18px_42px_rgba(252,242,0,0.42)]",
  gold:
    "bg-[#FCF200] text-[#070709] border border-[#FCF200] shadow-[0_10px_28px_rgba(252,242,0,0.22)] hover:bg-[#FFF85C]",
  "luxury-gold":
    "relative overflow-hidden bg-gradient-to-r from-[#C6972C] via-[#E5C45E] to-[#B8891E] text-[#070709] border border-[#E5C45E]/70 shadow-[0_14px_34px_rgba(212,175,55,0.32)] hover:brightness-105 hover:shadow-[0_18px_42px_rgba(212,175,55,0.46)]",
  primary:
    "bg-[#0A0A0E] text-white border border-[#0A0A0E] shadow-[0_10px_24px_rgba(7,7,9,0.16)] hover:bg-[#191922]",
  outline:
    "bg-transparent text-inherit border border-black/20 hover:bg-black/5 hover:border-black/40",
  "dark-outline":
    "bg-white/5 text-white border border-white/25 backdrop-blur-md hover:bg-white/15 hover:border-white/50",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-[0.84rem] rounded-full",
  md: "px-6 py-3 text-[0.94rem] rounded-full",
  lg: "px-7 py-3.5 text-[1rem] rounded-full",
};

export function MagneticButton(props: MagneticButtonProps) {
  const { variant = "gold", size = "md", className, children } = props;
  const prefersReduced = useReducedMotion();

  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-sans font-bold tracking-[-0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:opacity-45 disabled:pointer-events-none cursor-pointer",
    variant === "luxury-gold" ? "focus-visible:ring-[#D4AF37]" : "focus-visible:ring-[#FCF200]",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  const inner = (
    <>
      {(variant === "sheen" || variant === "luxury-gold") && !prefersReduced && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent"
          initial={{ left: "-60%" }}
          animate={{ left: ["-60%", "140%"] }}
          transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 2.4, ease: "easeInOut" }}
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </>
  );

  if ("to" in props && typeof props.to === "string") {
    return (
      <motion.div
        className="inline-flex"
        whileHover={prefersReduced ? undefined : { scale: 1.025, y: -1 }}
        whileTap={prefersReduced ? undefined : { scale: 0.975 }}
        transition={{ type: "spring", stiffness: 420, damping: 25 }}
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
        whileHover={prefersReduced ? undefined : { scale: 1.025, y: -1 }}
        whileTap={prefersReduced ? undefined : { scale: 0.975 }}
        transition={{ type: "spring", stiffness: 420, damping: 25 }}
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
      whileHover={prefersReduced || buttonProps.disabled ? undefined : { scale: 1.025, y: -1 }}
      whileTap={prefersReduced || buttonProps.disabled ? undefined : { scale: 0.975 }}
      transition={{ type: "spring", stiffness: 420, damping: 25 }}
    >
      {inner}
    </motion.button>
  );
}
