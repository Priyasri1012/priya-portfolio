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
      <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-panel border border-border-default border-t-2 border-t-violet/60 bg-surface p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-violet/45 sm:p-8">
        {/* Subtle decorative background accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full bg-violet-soft/65"
        />

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-violet-soft text-violet-ink">
              <GraduationCap className="size-6" aria-hidden="true" />
            </div>

            <Badge variant="lavender" size="md">
              {education.score}
            </Badge>
          </div>

          <p className="mt-6 text-xs font-semibold tracking-[0.08em] text-violet-ink uppercase">
            Academic Degree
          </p>

          <h3 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-navy sm:text-2xl">
            {education.qualification}
          </h3>

          <p className="mt-1 text-base font-semibold text-navy/85">
            {education.specialization}
          </p>

          <div className="mt-5 space-y-2 border-t border-border-subtle pt-5 text-sm text-slate-muted">
            <p className="flex items-start gap-2 font-medium text-navy">
              <MapPin
                className="mt-0.5 size-4 shrink-0 text-violet"
                aria-hidden="true"
              />
              <span>{education.institution}</span>
            </p>
            <p className="flex items-center gap-2">
              <Calendar
                className="size-4 shrink-0 text-slate-muted"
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
