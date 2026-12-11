import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface PageShellProps {
  children: ReactNode;
  className?: string;
}

/**
 * Structural page shell establishing full-height canvas background
 * and clean flex layout for header, main content, and footer slots.
 */
export function PageShell({ children, className }: PageShellProps) {
  return (
    <div
      className={cn(
        "flex min-h-dvh flex-col bg-canvas text-navy",
        className,
      )}
    >
      <main className="flex-1">{children}</main>
    </div>
  );
}
