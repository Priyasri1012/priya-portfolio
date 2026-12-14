import { Award, BadgeCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import type { CertificationRecord } from "@/lib/data/education";

export interface CertificationCardProps {
  certification: CertificationRecord;
  index: number;
}

const CERT_STYLES: Record<
  CertificationRecord["accent"],
  {
    iconBox: string;
    hoverBorder: string;
    badgeVariant: "lavender" | "mint";
    accentBar: string;
  }
> = {
  violet: {
    iconBox: "bg-violet-soft text-violet-ink border border-violet-vivid/30",
    hoverBorder: "hover:border-violet-vivid/45",
    badgeVariant: "lavender",
    accentBar: "from-violet-vivid to-indigo-brand",
  },
  mint: {
    iconBox: "bg-mint-soft text-mint-ink border border-mint/40",
    hoverBorder: "hover:border-mint/65",
    badgeVariant: "mint",
    accentBar: "from-mint to-violet-vivid",
  },
};

/**
 * Displays a verified professional certification with issuing body and credential ID.
 */
export function CertificationCard({
  certification,
  index,
}: CertificationCardProps) {
  const styles = CERT_STYLES[certification.accent];

  return (
    <Reveal delayMs={Math.min(100 + index * 80, 260)}>
      <article
        className={cn(
          "ds-offscreen-card group relative overflow-hidden rounded-panel border border-border-default bg-surface p-5 shadow-soft transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-card sm:p-6",
          styles.hoverBorder,
        )}
      >
        {/* Subtle GPU-composited side gradient accent bar */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-5 bottom-5 left-0 w-1 origin-center rounded-r-full bg-gradient-to-b transition-transform duration-200 group-hover:scale-y-115",
            styles.accentBar,
          )}
        />

        <div className="pl-2 sm:pl-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3.5">
              <div
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
                  styles.iconBox,
                )}
              >
                <Award className="size-5" aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold tracking-[0.07em] text-slate-muted uppercase">
                    {certification.issuer}
                  </span>
                  <Badge variant={styles.badgeVariant} size="sm">
                    {certification.shortCode}
                  </Badge>
                </div>

                <h3 className="mt-1 text-base font-bold leading-snug tracking-[-0.015em] text-navy sm:text-lg">
                  {certification.name}
                </h3>
              </div>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-muted">
            {certification.focusSummary}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border-subtle/80 pt-3.5">
            <BadgeCheck
              className="size-4 shrink-0 text-violet-ink"
              aria-hidden="true"
            />
            <span className="text-xs font-medium text-slate-muted">
              Credential ID:
            </span>
            <code className="rounded-md border border-border-default bg-surface-subtle px-2.5 py-0.5 font-mono text-xs font-semibold text-navy">
              {certification.credentialId}
            </code>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
