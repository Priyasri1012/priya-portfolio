"use client";

import { useState } from "react";
import {
  Braces,
  Building2,
  ChevronDown,
  Compass,
  GitBranch,
  Layers,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { cn } from "@/lib/cn";
import type { ProjectInitiative, ProjectVisualKind } from "@/lib/data/projects";

export interface ProjectCardProps {
  project: ProjectInitiative;
  isFeaturedLayout?: boolean;
}

const ACCENT_STYLES: Record<
  ProjectInitiative["accent"],
  {
    badgeVariant: "lavender" | "mint" | "coral";
    visualBg: string;
    iconTone: string;
    borderHover: string;
  }
> = {
  violet: {
    badgeVariant: "lavender",
    visualBg: "bg-violet-soft/65 border-violet/20",
    iconTone: "text-violet",
    borderHover: "hover:border-violet/40",
  },
  mint: {
    badgeVariant: "mint",
    visualBg: "bg-mint-soft/75 border-mint-hover/60",
    iconTone: "text-navy",
    borderHover: "hover:border-mint-hover",
  },
  coral: {
    badgeVariant: "coral",
    visualBg: "bg-coral-soft/75 border-coral/35",
    iconTone: "text-navy",
    borderHover: "hover:border-coral/55",
  },
  navy: {
    badgeVariant: "lavender",
    visualBg: "bg-surface-subtle border-border-default",
    iconTone: "text-navy",
    borderHover: "hover:border-navy/35",
  },
};

function ProjectAbstractVisual({
  kind,
  accent,
}: {
  kind: ProjectVisualKind;
  accent: ProjectInitiative["accent"];
}) {
  const styles = ACCENT_STYLES[accent];

  if (kind === "automation") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "relative flex h-full min-h-48 flex-col justify-between overflow-hidden rounded-2xl border p-4 sm:p-5",
          styles.visualBg,
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-navy">
            <Workflow className={cn("size-3.5", styles.iconTone)} />
            pom-suite.java
          </span>
          <span className="rounded-full bg-surface px-2.5 py-0.5 font-mono text-[10px] font-medium text-violet shadow-xs">
            POM · CI/CD
          </span>
        </div>

        {/* Abstract Page Object Model node schematic */}
        <div className="my-4 space-y-2">
          <div className="flex items-center gap-2 rounded-xl border border-violet/25 bg-surface px-3 py-2 shadow-xs">
            <span className="size-2 rounded-full bg-violet" />
            <span className="font-mono text-xs text-navy">
              LoginSanityPage
            </span>
          </div>
          <div className="ml-4 flex items-center gap-2 border-l border-violet/30 pl-3">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-border-subtle bg-surface/90 px-3 py-2">
              <span className="size-2 rounded-full bg-mint-hover" />
              <span className="font-mono text-xs text-navy">
                FilterPanelWorkflow
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-muted">
          <span className="inline-flex items-center gap-1">
            <GitBranch className="size-3" />
            Jenkins · LambdaTest
          </span>
          <span className="text-navy font-semibold">Reveal Dashboard</span>
        </div>
      </div>
    );
  }

  const icons: Record<Exclude<ProjectVisualKind, "automation">, typeof Braces> = {
    microservices: Layers,
    regression: ShieldCheck,
    api: Braces,
    geospatial: Compass,
  };

  const labels: Record<Exclude<ProjectVisualKind, "automation">, string> = {
    microservices: "swagger · integration-flow",
    regression: "smoke · sanity · regression",
    api: "rest-contract · validation",
    geospatial: "gis-layers · sql-checks",
  };

  const VisualIcon = icons[kind];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex items-center justify-between overflow-hidden rounded-2xl border px-4 py-3",
        styles.visualBg,
      )}
    >
      <div className="flex items-center gap-2.5">
        <div className="flex size-8 items-center justify-center rounded-xl bg-surface shadow-xs">
          <VisualIcon className={cn("size-4", styles.iconTone)} />
        </div>
        <span className="font-mono text-xs font-medium text-navy">
          {labels[kind]}
        </span>
      </div>
      <div className="flex items-center gap-1">
        <span className="size-2 rounded-full bg-coral/80" />
        <span className="size-2 rounded-full bg-mint-hover" />
        <span className="size-2 rounded-full bg-violet/80" />
      </div>
    </div>
  );
}

/**
 * Interactive card showcasing a documented company testing initiative,
 * technologies used, and collapsible testing details.
 */
export function ProjectCard({
  project,
  isFeaturedLayout = false,
}: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const styles = ACCENT_STYLES[project.accent];
  const panelId = `project-details-${project.id}`;

  return (
    <article
      className={cn(
        "group flex flex-col justify-between rounded-panel border border-border-subtle bg-surface p-5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card sm:p-7",
        styles.borderHover,
        isFeaturedLayout && "lg:col-span-2",
      )}
    >
      <div
        className={cn(
          "grid gap-6",
          isFeaturedLayout ? "lg:grid-cols-[1.25fr_0.75fr] lg:items-stretch" : "",
        )}
      >
        <div className="flex min-w-0 flex-col justify-between">
          <div>
            {/* Compact visual strip for standard grid cards */}
            {!isFeaturedLayout ? (
              <div className="mb-5">
                <ProjectAbstractVisual
                  kind={project.visualKind}
                  accent={project.accent}
                />
              </div>
            ) : null}

            {/* Origin + Category Row */}
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={styles.badgeVariant} size="sm">
                {project.categoryLabel}
              </Badge>
              <span className="inline-flex items-center gap-1 rounded-full border border-border-default bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-slate-muted">
                <Building2 className="size-3 shrink-0" aria-hidden="true" />
                <span>{project.initiativeType}</span>
              </span>
            </div>

            <h3 className="mt-3.5 text-xl font-bold leading-snug tracking-[-0.02em] text-navy sm:text-[1.375rem]">
              {project.name}
            </h3>

            <p className="mt-1 text-xs font-medium text-slate-muted sm:text-[0.8125rem]">
              {project.employer} · {project.timeframe}
            </p>

            <p className="mt-3.5 text-sm leading-[1.7] text-navy/88 sm:text-[0.9375rem]">
              {project.shortDescription}
            </p>
          </div>

          {/* Tech badges + Details Toggle */}
          <div className="mt-5">
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex rounded-full border border-border-default bg-canvas px-2.5 py-0.5 text-xs font-medium text-navy transition-colors duration-150 group-hover:border-violet/25"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-border-subtle/80 pt-4">
              <Button
                variant="outline"
                size="sm"
                aria-expanded={isExpanded}
                aria-controls={panelId}
                onClick={() => setIsExpanded((prev) => !prev)}
                rightIcon={
                  <ChevronDown
                    className={cn(
                      "size-4 transition-transform duration-200",
                      isExpanded && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                }
              >
                {isExpanded ? "Hide Testing Details" : "View Testing Details"}
              </Button>
            </div>
          </div>
        </div>

        {/* Dedicated featured visual panel on desktop */}
        {isFeaturedLayout ? (
          <div className="min-w-0">
            <ProjectAbstractVisual
              kind={project.visualKind}
              accent={project.accent}
            />
          </div>
        ) : null}
      </div>

      <ProjectDetails
        project={project}
        isOpen={isExpanded}
        panelId={panelId}
      />
    </article>
  );
}
