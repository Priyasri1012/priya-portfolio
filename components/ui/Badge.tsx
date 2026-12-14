import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant = "neutral" | "lavender" | "coral" | "mint" | "amber" | "navy";
export type BadgeSize = "sm" | "md";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Palette tone with accessible contrast pairing in Light and Dark themes. */
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: ReactNode;
  children: ReactNode;
}

const BADGE_VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: "bg-surface-subtle text-navy border border-border-default",
  lavender: "bg-violet-soft text-violet-ink border border-violet-vivid/30",
  coral: "bg-coral-soft text-coral-ink border border-coral/35",
  mint: "bg-mint-soft text-mint-ink border border-mint/45",
  amber: "bg-amber-soft text-amber-ink border border-amber/40",
  navy: "bg-navy text-canvas border border-navy",
};

const BADGE_SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: "px-2.5 py-0.5 text-xs",
  md: "px-3 py-1 text-xs sm:text-[0.8125rem]",
};

/**
 * Compact pill badge for status indicators, labels, and capability tags.
 */
export function Badge({
  variant = "neutral",
  size = "md",
  icon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium leading-none tracking-[-0.005em]",
        BADGE_VARIANT_CLASSES[variant],
        BADGE_SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {icon ? <span className="inline-flex shrink-0">{icon}</span> : null}
      <span>{children}</span>
    </span>
  );
}
