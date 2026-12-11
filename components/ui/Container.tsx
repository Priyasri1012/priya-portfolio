import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ContainerSize = "sm" | "md" | "lg" | "xl" | "full";
export type ContainerElement = "div" | "main" | "section" | "header" | "footer";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  /** Semantic HTML element to render. Defaults to `div`. */
  as?: ContainerElement;
  /** Maximum width preset aligned to design system layout scale. */
  size?: ContainerSize;
  children: ReactNode;
}

const CONTAINER_WIDTH_CLASSES: Record<ContainerSize, string> = {
  sm: "max-w-[44rem]",
  md: "max-w-[56rem]",
  lg: "max-w-[72rem]",
  xl: "max-w-[80rem]",
  full: "max-w-full",
};

/**
 * Responsive horizontal layout container with consistent gutter padding
 * across mobile, tablet, and desktop viewports.
 */
export function Container({
  as: Component = "div",
  size = "lg",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        CONTAINER_WIDTH_CLASSES[size],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
