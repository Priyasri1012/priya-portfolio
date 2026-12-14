import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "coral"
  | "mint"
  | "outline"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

interface ButtonContentProps {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children?: ReactNode;
}

const BUTTON_BASE_CLASSES =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-[transform,opacity,background-color,border-color,color,filter] duration-150 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-vivid active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const BUTTON_VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "[background-image:var(--gradient-accent)] text-on-violet border border-violet-vivid/40 shadow-violet hover:-translate-y-0.5 hover:brightness-110",
  secondary:
    "bg-navy text-canvas border border-navy/20 shadow-soft hover:-translate-y-0.5 hover:bg-navy-hover",
  coral:
    "bg-coral text-on-coral border border-coral-hover/40 shadow-soft hover:-translate-y-0.5 hover:bg-coral-hover",
  mint: "bg-mint text-on-mint border border-mint-hover/40 shadow-soft hover:-translate-y-0.5 hover:bg-mint-hover",
  outline:
    "border border-border-default bg-surface/95 text-navy shadow-xs hover:-translate-y-0.5 hover:border-violet-vivid/55 hover:bg-violet-soft/65 hover:text-violet-ink",
  ghost:
    "bg-transparent text-navy hover:bg-surface-subtle hover:text-violet-ink",
};

const BUTTON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm sm:text-[0.9375rem]",
  lg: "h-12 px-6 text-base",
};

/**
 * Generates consistent Tailwind classes for buttons and button-styled links.
 */
export function getButtonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: ButtonStyleOptions): string {
  return cn(
    BUTTON_BASE_CLASSES,
    BUTTON_VARIANT_CLASSES[variant],
    BUTTON_SIZE_CLASSES[size],
    fullWidth && "w-full",
    className,
  );
}

function renderButtonContent({ leftIcon, rightIcon, children }: ButtonContentProps) {
  return (
    <>
      {leftIcon ? <span className="inline-flex shrink-0">{leftIcon}</span> : null}
      {children ? <span>{children}</span> : null}
      {rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
    </>
  );
}

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonStyleOptions,
    ButtonContentProps {}

/**
 * Primary interactive button primitive supporting palette variants and icon slots.
 */
export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  type = "button",
  leftIcon,
  rightIcon,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClasses({ variant, size, fullWidth, className })}
      {...props}
    >
      {renderButtonContent({ leftIcon, rightIcon, children })}
    </button>
  );
}

export interface ButtonLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>,
    LinkProps,
    ButtonStyleOptions,
    ButtonContentProps {
  external?: boolean;
  download?: string | boolean;
}

/**
 * Navigation or download link styled identically to `Button`.
 */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  fullWidth = false,
  external = false,
  download,
  leftIcon,
  rightIcon,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = getButtonClasses({ variant, size, fullWidth, className });

  if ((external || download !== undefined) && typeof href === "string") {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        download={download}
        className={classes}
        {...props}
      >
        {renderButtonContent({ leftIcon, rightIcon, children })}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {renderButtonContent({ leftIcon, rightIcon, children })}
    </Link>
  );
}
