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
      <article className="ds-offscreen-card group relative pl-8 sm:pl-12">
        {/* Vertical timeline rail */}
        {!isLast ? (
          <span
            aria-hidden="true"
            className="absolute top-8 -bottom-8 left-[0.6875rem] w-0.5 bg-gradient-to-b from-violet-vivid/60 via-mint/45 to-border-subtle sm:left-[0.9375rem]"
          />
        ) : null}

        {/* Circular timeline marker */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-3 left-0 flex size-6 items-center justify-center rounded-full border-2 transition-[border-color,background-color] duration-150 sm:size-8",
            entry.isCurrent
              ? "border-violet-vivid bg-violet-soft shadow-xs ring-4 ring-mint-soft/80"
              : "border-border-strong bg-surface group-hover:border-violet-vivid group-hover:bg-violet-soft/75",
          )}
        >
          <span
            className={cn(
              "size-2 rounded-full transition-transform duration-150 group-hover:scale-125 sm:size-2.5",
              entry.isCurrent
                ? "animate-status-pulse bg-mint"
                : "bg-slate-muted/75 group-hover:bg-violet-vivid",
            )}
          />
        </span>

        {/* Entry content surface */}
        <div
          className={cn(
            "overflow-hidden rounded-panel border transition-[transform,border-color,box-shadow] duration-200",
            entry.isCurrent
              ? "border-violet-vivid/40 bg-surface shadow-card hover:border-violet-vivid/60"
              : "border-border-subtle bg-surface shadow-soft hover:-translate-y-0.5 hover:border-violet-vivid/35 hover:shadow-card",
          )}
        >
          {entry.isCurrent ? (
            <div
              aria-hidden="true"
              className="h-1 w-full [background-image:var(--gradient-progress)]"
            />
          ) : null}

          {/* Role + Company Header Band */}
          <div className="flex flex-col gap-3 border-b border-border-subtle/85 bg-surface-subtle/45 px-5 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-7 sm:py-5">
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
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 text-navy shadow-2xs">
                <Calendar
                  className="size-3.5 shrink-0 text-violet-ink"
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

          <div className="p-5 sm:p-7">
            {/* Responsibilities */}
            <ul className="space-y-2.5">
              {entry.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-[1.7] text-navy/90 sm:text-[0.9375rem]"
                >
                  <CheckCircle2
                    className="mt-1 size-4 shrink-0 text-violet-ink"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Role-Specific Measurable Outcome (only where documented in resume) */}
            {entry.measurableOutcome ? (
              <div className="mt-5 flex items-center gap-4 rounded-2xl border border-mint/40 border-l-4 border-l-mint bg-mint-soft/60 px-4 py-3.5">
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
                  className="inline-flex rounded-full border border-border-default bg-surface-subtle/70 px-2.5 py-0.5 text-xs font-medium text-navy transition-colors duration-150 hover:border-violet-vivid/45 hover:bg-violet-soft/60"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
