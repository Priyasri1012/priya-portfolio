import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface PageShellProps {
  /** Optional header element rendered above `<main>` for clean landmark structure. */
  header?: ReactNode;
  /** Optional footer element rendered below `<main>`. */
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Structural page shell establishing full-height canvas background,
 * skip-to-content accessibility link, and semantic header/main/footer layout.
 */
export function PageShell({
  header,
  footer,
  children,
  className,
}: PageShellProps) {
  return (
    <div
      className={cn(
        "flex min-h-dvh flex-col bg-canvas text-navy",
        className,
      )}
    >
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-canvas focus:shadow-card"
      >
        Skip to main content
      </a>
      {header}
      <main className="flex-1">{children}</main>
      {footer}
    </div>
  );
}
