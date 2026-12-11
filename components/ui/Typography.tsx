import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type HeadingTag = "h1" | "h2" | "h3" | "h4";
export type HeadingScale = "display" | "h1" | "h2" | "h3" | "h4";

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Semantic heading level. */
  as?: HeadingTag;
  /** Visual typography scale (defaults to matching `as`). */
  size?: HeadingScale;
  children: ReactNode;
}

const HEADING_SCALE_CLASSES: Record<HeadingScale, string> = {
  display: "ds-display",
  h1: "ds-h1",
  h2: "ds-h2",
  h3: "ds-h3",
  h4: "ds-h4",
};

/**
 * Semantic heading component decoupled from visual scale for clean accessibility hierarchy.
 */
export function Heading({
  as: Component = "h2",
  size,
  className,
  children,
  ...props
}: HeadingProps) {
  const visualScale = size ?? Component;

  return (
    <Component
      className={cn(HEADING_SCALE_CLASSES[visualScale], className)}
      {...props}
    >
      {children}
    </Component>
  );
}

export type TextTag = "p" | "span" | "div";
export type TextVariant = "lead" | "body" | "muted" | "eyebrow";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: TextTag;
  variant?: TextVariant;
  children: ReactNode;
}

const TEXT_VARIANT_CLASSES: Record<TextVariant, string> = {
  lead: "ds-lead",
  body: "ds-body",
  muted: "ds-muted",
  eyebrow: "ds-eyebrow",
};

/**
 * Consistent body, lead, muted, and eyebrow text primitive.
 */
export function Text({
  as: Component = "p",
  variant = "body",
  className,
  children,
  ...props
}: TextProps) {
  return (
    <Component
      className={cn(TEXT_VARIANT_CLASSES[variant], className)}
      {...props}
    >
      {children}
    </Component>
  );
}
