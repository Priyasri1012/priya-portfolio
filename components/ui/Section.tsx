import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container, type ContainerSize } from "./Container";

export type SectionSpacing = "none" | "compact" | "default" | "spacious";
export type SectionSurface =
  | "canvas"
  | "elevated"
  | "subtle"
  | "lavender"
  | "mint";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  /** Vertical rhythm preset using responsive padding. */
  spacing?: SectionSpacing;
  /** Surface background preset drawn from the warm off-white palette. */
  surface?: SectionSurface;
  /** Wraps children inside a responsive `Container` when true (default). */
  contained?: boolean;
  /** Maximum width passed to the inner `Container`. */
  containerSize?: ContainerSize;
  children: ReactNode;
}

const SECTION_SPACING_CLASSES: Record<SectionSpacing, string> = {
  none: "py-0",
  compact: "py-10 sm:py-12 lg:py-14",
  default: "py-14 sm:py-16 lg:py-22",
  spacious: "py-18 sm:py-24 lg:py-28",
};

const SECTION_SURFACE_CLASSES: Record<SectionSurface, string> = {
  canvas: "bg-canvas text-navy",
  elevated: "bg-surface text-navy",
  subtle: "bg-surface-subtle/85 text-navy",
  lavender: "bg-violet-soft/65 text-navy",
  mint: "bg-mint-soft/70 text-navy",
};

/**
 * Reusable page section wrapper with anchor-friendly scroll margin,
 * responsive vertical spacing, and palette-consistent background surfaces.
 */
export function Section({
  spacing = "default",
  surface = "canvas",
  contained = true,
  containerSize = "lg",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "scroll-mt-20 transition-colors duration-200",
        SECTION_SPACING_CLASSES[spacing],
        SECTION_SURFACE_CLASSES[surface],
        className,
      )}
      {...props}
    >
      {contained ? (
        <Container size={containerSize}>{children}</Container>
      ) : (
        children
      )}
    </section>
  );
}
