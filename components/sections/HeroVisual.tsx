"use client";

import { useState } from "react";
import {
  Award,
  Braces,
  CheckCircle2,
  ClipboardCheck,
  GitBranch,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import { HERO_WORKFLOW_STAGES, type WorkflowStage } from "@/lib/portfolio-data";

const STAGE_ICONS: Record<WorkflowStage["id"], typeof ClipboardCheck> = {
  strategy: ClipboardCheck,
  api: Braces,
  automation: Workflow,
  cicd: ShieldCheck,
};

const STAGE_ACCENT_STYLES: Record<
  WorkflowStage["accent"],
  {
    iconBg: string;
    activeBorder: string;
    activeBg: string;
    stepBadge: string;
  }
> = {
  violet: {
    iconBg: "bg-violet-soft text-violet-ink",
    activeBorder: "border-violet/45",
    activeBg: "bg-violet-soft/55",
    stepBadge: "bg-violet text-on-violet",
  },
  coral: {
    iconBg: "bg-coral-soft text-coral-ink",
    activeBorder: "border-coral/55",
    activeBg: "bg-coral-soft/55",
    stepBadge: "bg-coral text-on-coral",
  },
  mint: {
    iconBg: "bg-mint-soft text-mint-ink",
    activeBorder: "border-mint/60",
    activeBg: "bg-mint-soft/65",
    stepBadge: "bg-mint text-on-mint",
  },
  navy: {
    iconBg: "bg-surface-muted text-navy",
    activeBorder: "border-border-strong",
    activeBg: "bg-surface-subtle",
    stepBadge: "bg-navy text-canvas",
  },
};

/**
 * Interactive software quality engineering visual composition for the Hero section.
 * Theme-calibrated for both Light and Dark modes without fabricated metrics.
 */
export function HeroVisual() {
  const [activeId, setActiveId] = useState<WorkflowStage["id"]>(
    HERO_WORKFLOW_STAGES[0].id,
  );

  const activeStage =
    HERO_WORKFLOW_STAGES.find((stage) => stage.id === activeId) ??
    HERO_WORKFLOW_STAGES[0];

  return (
    <div className="relative mx-auto w-full max-w-[33rem] px-1 py-4 sm:px-4 sm:py-5 lg:mr-0 lg:ml-auto">
      {/* Soft geometric backdrop card */}
      <div
        aria-hidden="true"
        className="absolute inset-x-4 top-6 bottom-2 -rotate-2 rounded-panel border border-mint/45 bg-mint-soft/75 sm:inset-x-6"
      />

      {/* Subtle floating decorative accent chip — top right */}
      <div
        aria-hidden="true"
        className="animate-float-slow absolute top-0 right-2 z-20 hidden items-center gap-2 rounded-full border border-border-default bg-surface px-3.5 py-1.5 text-xs font-medium text-navy shadow-card sm:inline-flex"
      >
        <Award className="size-3.5 text-violet" />
        <span>ISTQB® Certified</span>
      </div>

      {/* Main Layered Quality Blueprint Frame */}
      <div className="relative z-10 rounded-panel border border-border-default bg-surface/95 p-4 shadow-card backdrop-blur-sm sm:p-6">
        {/* Blueprint Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-border-subtle pb-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-coral" />
              <span className="size-2.5 rounded-full bg-mint" />
              <span className="size-2.5 rounded-full bg-violet" />
            </div>
            <span className="truncate font-mono text-xs text-slate-muted">
              quality-gate.workflow.ts
            </span>
          </div>

          <Badge
            variant="lavender"
            size="sm"
            icon={<CheckCircle2 className="size-3" aria-hidden="true" />}
          >
            STLC
          </Badge>
        </div>

        {/* Interactive 4-Step Quality Pipeline */}
        <div
          role="tablist"
          aria-label="Quality engineering workflow stages"
          className="relative mt-4 space-y-2.5"
        >
          {/* Vertical connecting guide line */}
          <span
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[1.375rem] hidden w-px bg-border-subtle sm:block"
          />

          {HERO_WORKFLOW_STAGES.map((stage) => {
            const Icon = STAGE_ICONS[stage.id] ?? ShieldCheck;
            const styles = STAGE_ACCENT_STYLES[stage.accent];
            const isActive = stage.id === activeStage.id;

            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`hero-stage-panel-${stage.id}`}
                id={`hero-stage-tab-${stage.id}`}
                onClick={() => setActiveId(stage.id)}
                className={cn(
                  "group relative flex w-full cursor-pointer items-start gap-3.5 rounded-2xl border p-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet sm:p-3.5",
                  isActive
                    ? cn(styles.activeBorder, styles.activeBg, "shadow-xs")
                    : "border-border-subtle/90 bg-canvas/75 hover:border-border-strong hover:bg-surface-subtle/75",
                )}
              >
                <div
                  className={cn(
                    "relative z-10 flex size-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
                    styles.iconBg,
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className={cn(
                          "inline-flex rounded-md px-1.5 py-0.5 font-mono text-[11px] font-semibold transition-colors",
                          isActive
                            ? styles.stepBadge
                            : "bg-surface-muted text-slate-muted",
                        )}
                      >
                        {stage.step}
                      </span>
                      <span className="truncate text-sm font-semibold text-navy">
                        {stage.title}
                      </span>
                    </div>
                  </div>

                  <div
                    id={`hero-stage-panel-${stage.id}`}
                    role="tabpanel"
                    aria-labelledby={`hero-stage-tab-${stage.id}`}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-200",
                      isActive
                        ? "mt-1.5 grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="text-xs leading-relaxed text-slate-muted sm:text-[0.8125rem]">
                        {stage.summary}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {stage.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex rounded-full border border-border-default bg-surface px-2.5 py-0.5 text-[11px] font-medium text-navy"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Code-Inspired Verification Motif (dedicated dark-legible code surface) */}
        <div className="mt-4 rounded-xl border border-border-subtle/50 bg-code-bg px-4 py-3 font-mono text-xs text-code-text">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-code-text">
              <span className="text-mint">await</span>{" "}
              <span>qualityGate</span>.
              <span className="text-coral">verify</span>(release)
            </span>
            <span className="shrink-0 rounded-full bg-code-pill px-2 py-0.5 text-[10px] font-semibold tracking-wider text-mint uppercase">
              Ready
            </span>
          </div>
          <p
            data-testid="hero-terminal-comment"
            className="mt-1 truncate text-[11px] text-code-muted"
          >
            {`// ${activeStage.step} · ${activeStage.tags.join(" · ")}`}
          </p>
        </div>
      </div>

      {/* Subtle floating decorative accent chip — bottom left */}
      <div
        aria-hidden="true"
        className="animate-float-delayed absolute bottom-0 left-2 z-20 hidden items-center gap-2 rounded-full border border-violet/30 bg-violet-soft px-3.5 py-1.5 text-xs font-medium text-navy shadow-soft sm:inline-flex"
      >
        <GitBranch className="size-3.5 text-violet" />
        <span>Agile · SDLC · STLC</span>
      </div>
    </div>
  );
}
