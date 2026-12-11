import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type CardVariant =
  | "default"
  | "elevated"
  | "outlined"
  | "subtle"
  | "lavender"
  | "mint"
  | "coral";

export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Surface and border treatment. */
  variant?: CardVariant;
  /** Internal padding preset. */
  padding?: CardPadding;
  /** Enables subtle lift and border emphasis on hover. */
  interactive?: boolean;
  children: ReactNode;
}

const CARD_VARIANT_CLASSES: Record<CardVariant, string> = {
  default: "bg-surface border border-border-subtle shadow-soft",
  elevated: "bg-surface border border-border-subtle shadow-card",
  outlined: "bg-canvas border border-border-default",
  subtle: "bg-surface-subtle border border-border-subtle",
  lavender: "bg-violet-soft/65 border border-violet/20",
  mint: "bg-mint-soft/85 border border-mint-hover/60",
  coral: "bg-coral-soft/85 border border-coral/25",
};

const CARD_PADDING_CLASSES: Record<CardPadding, string> = {
  none: "p-0",
  sm: "p-4 sm:p-5",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

/**
 * Modular surface card for structuring content blocks, case studies, and feature highlights.
 */
export function Card({
  variant = "default",
  padding = "md",
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card text-navy transition-all duration-200",
        CARD_VARIANT_CLASSES[variant],
        CARD_PADDING_CLASSES[padding],
        interactive &&
          "hover:-translate-y-0.5 hover:border-violet/35 hover:shadow-card",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "text-lg font-semibold leading-snug tracking-[-0.015em] text-navy sm:text-xl",
        className,
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm leading-relaxed text-slate-muted sm:text-[0.9375rem]", className)}
      {...props}
    >
      {children}
    </p>
  );
}

export function CardContent({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("mt-4", className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mt-5 flex flex-wrap items-center gap-3", className)}
      {...props}
    >
      {children}
    </div>
  );
}
