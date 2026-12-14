import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import type { EducationRecord } from "@/lib/data/education";

export interface EducationCardProps {
  education: EducationRecord;
}

/**
 * Displays academic degree qualification, specialization, institution, and CGPA.
 */
export function EducationCard({ education }: EducationCardProps) {
  return (
    <Reveal delayMs={60} className="h-full">
      <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-panel border border-border-default bg-surface p-6 shadow-card transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-violet-vivid/50 sm:p-8">
        {/* Signature top gradient rule */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 [background-image:var(--gradient-progress)]"
        />

        {/* Subtle decorative background accents */}
        <div
          aria-hidden="true"
          className="ds-bg-dots pointer-events-none absolute top-0 right-0 size-40 opacity-55 [mask-image:radial-gradient(circle_at_top_right,black,transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full bg-violet-soft/75"
        />

        <div className="relative pt-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex size-12 items-center justify-center rounded-2xl border border-violet-vivid/30 bg-violet-soft text-violet-ink shadow-xs">
              <GraduationCap className="size-6" aria-hidden="true" />
            </div>

            <Badge variant="lavender" size="md">
              {education.score}
            </Badge>
          </div>

          <p className="mt-6 text-xs font-semibold tracking-[0.09em] text-violet-ink uppercase">
            Academic Degree
          </p>

          <h3 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-navy sm:text-2xl">
            {education.qualification}
          </h3>

          <p className="mt-1 text-base font-semibold text-navy/85">
            {education.specialization}
          </p>

          <div className="mt-6 space-y-2.5 border-t border-border-subtle pt-5 text-sm text-slate-muted">
            <p className="flex items-start gap-2.5 font-medium text-navy">
              <MapPin
                className="mt-0.5 size-4 shrink-0 text-violet-ink"
                aria-hidden="true"
              />
              <span>{education.institution}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Calendar
                className="size-4 shrink-0 text-mint-ink"
                aria-hidden="true"
              />
              <span>{education.duration}</span>
            </p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
