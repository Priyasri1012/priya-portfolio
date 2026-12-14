import { CheckCircle2, Layers, Target } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ProjectInitiative } from "@/lib/data/projects";

export interface ProjectDetailsProps {
  project: ProjectInitiative;
  isOpen: boolean;
  panelId: string;
}

/**
 * Collapsible testing scope panel displaying objective, methodology, and documented outcome.
 */
export function ProjectDetails({
  project,
  isOpen,
  panelId,
}: ProjectDetailsProps) {
  return (
    <div
      id={panelId}
      aria-hidden={!isOpen}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-250 ease-out",
        isOpen
          ? "mt-5 grid-rows-[1fr] border-t border-border-subtle pt-5 opacity-100"
          : "pointer-events-none grid-rows-[0fr] opacity-0",
      )}
    >
      <div className="overflow-hidden">
        <div className="space-y-4">
          {/* Testing Objective */}
          <div className="rounded-xl border border-border-subtle bg-surface-subtle/65 p-3.5 sm:p-4">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.07em] text-violet-ink uppercase">
              <Target className="size-3.5 shrink-0" aria-hidden="true" />
              <span>Testing Objective</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-navy/90">
              {project.testingObjective}
            </p>
          </div>

          {/* Testing Approach */}
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.07em] text-navy uppercase">
              <Layers
                className="size-3.5 shrink-0 text-violet-ink"
                aria-hidden="true"
              />
              <span>Testing Approach</span>
            </div>
            <ul className="mt-2 space-y-2">
              {project.testingApproach.map((step) => (
                <li
                  key={step}
                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-muted sm:text-[0.84375rem]"
                >
                  <CheckCircle2
                    className="mt-0.5 size-3.5 shrink-0 text-violet-ink"
                    aria-hidden="true"
                  />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Documented Outcome */}
          <div className="rounded-xl border border-mint/40 border-l-4 border-l-mint bg-mint-soft/65 px-3.5 py-3">
            <p className="text-[11px] font-semibold tracking-[0.08em] text-mint-ink uppercase">
              Documented Outcome
            </p>
            <p className="mt-1 text-xs leading-relaxed font-medium text-navy/90 sm:text-[0.84375rem]">
              {project.documentedOutcome}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
