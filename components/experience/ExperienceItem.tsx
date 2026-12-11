import { Calendar, CheckCircle2, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import type { ExperienceEntry } from "@/lib/data/experience";

export interface ExperienceItemProps {
  entry: ExperienceEntry;
  index: number;
  isLast: boolean;
}

/**
 * Single chronological entry within the vertical career timeline.
 */
export function ExperienceItem({ entry, index, isLast }: ExperienceItemProps) {
  return (
    <Reveal delayMs={Math.min(index * 70, 260)}>
      <article className="group relative pl-8 sm:pl-12">
        {/* Vertical timeline rail */}
        {!isLast ? (
          <span
            aria-hidden="true"
            className="absolute top-7 -bottom-8 left-[0.6875rem] w-px bg-gradient-to-b from-violet/50 via-border-default to-border-subtle sm:left-[0.9375rem]"
          />
        ) : null}

        {/* Circular timeline marker */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-1.5 left-0 flex size-6 items-center justify-center rounded-full border-2 transition-all duration-200 sm:size-8",
            entry.isCurrent
              ? "border-violet bg-violet-soft shadow-xs ring-4 ring-violet-soft/60"
              : "border-border-strong bg-canvas group-hover:border-violet group-hover:bg-violet-soft/75",
          )}
        >
          <span
            className={cn(
              "size-2 rounded-full transition-transform duration-200 group-hover:scale-125 sm:size-2.5",
              entry.isCurrent
                ? "animate-status-pulse bg-violet"
                : "bg-slate-muted/75 group-hover:bg-violet",
            )}
          />
        </span>

        {/* Entry content surface */}
        <div
          className={cn(
            "rounded-panel border p-5 transition-all duration-200 sm:p-7",
            entry.isCurrent
              ? "border-violet/35 bg-surface shadow-card hover:border-violet/50"
              : "border-border-subtle bg-surface/95 shadow-soft hover:border-violet/35 hover:bg-surface hover:shadow-card",
          )}
        >
          {/* Role + Company Header */}
          <div className="flex flex-col gap-3 border-b border-border-subtle/80 pb-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-bold tracking-[-0.02em] text-navy sm:text-xl">
                  {entry.role}
                </h3>
                {entry.isCurrent ? (
                  <Badge variant="mint" size="sm">
                    Current
                  </Badge>
                ) : null}
                {entry.employmentType ? (
                  <Badge variant="lavender" size="sm">
                    {entry.employmentType}
                  </Badge>
                ) : null}
              </div>
              <p className="mt-1 text-base font-semibold text-violet-ink">
                {entry.company}
              </p>
            </div>

            {/* Dates, Duration, Location */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-muted sm:shrink-0 sm:flex-col sm:items-end sm:text-right sm:text-[0.8125rem]">
              <span className="inline-flex items-center gap-1.5 text-navy">
                <Calendar
                  className="size-3.5 shrink-0 text-violet"
                  aria-hidden="true"
                />
                <span>{entry.dates}</span>
              </span>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>{entry.duration}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>{entry.location}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Responsibilities */}
          <ul className="mt-4 space-y-2.5">
            {entry.responsibilities.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-[1.68] text-navy/88 sm:text-[0.9375rem]"
              >
                <CheckCircle2
                  className="mt-1 size-4 shrink-0 text-violet"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Role-Specific Measurable Outcome (only where documented in resume) */}
          {entry.measurableOutcome ? (
            <div className="mt-5 flex items-center gap-4 rounded-2xl border border-mint/45 bg-mint-soft/70 px-4 py-3">
              <span className="shrink-0 text-2xl font-bold tracking-[-0.03em] text-mint-ink sm:text-3xl">
                {entry.measurableOutcome.metric}
              </span>
              <p className="text-xs leading-relaxed font-medium text-navy/90 sm:text-sm">
                {entry.measurableOutcome.description}
              </p>
            </div>
          ) : null}

          {/* Tech Stack Strip */}
          <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-border-subtle/75 pt-4">
            <span className="mr-1 text-xs font-semibold tracking-wide text-slate-muted uppercase">
              Tools:
            </span>
            {entry.techStack.map((tool) => (
              <span
                key={tool}
                className="inline-flex rounded-full border border-border-default bg-canvas px-2.5 py-0.5 text-xs font-medium text-navy transition-colors duration-150 hover:border-violet/40 hover:bg-violet-soft/50"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
