"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";
import {
  PROJECT_FILTERS,
  PROJECT_INITIATIVES,
  PROJECTS_INTRO,
  type ProjectFilterGroup,
} from "@/lib/data/projects";

/**
 * Projects & Testing Work section showcasing documented company testing
 * initiatives with interactive category filtering and expandable details.
 */
export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterGroup>("All");

  const filteredProjects =
    activeFilter === "All"
      ? PROJECT_INITIATIVES
      : PROJECT_INITIATIVES.filter(
          (item) => item.filterGroup === activeFilter,
        );

  return (
    <Section
      id="projects"
      spacing="default"
      surface="subtle"
      className="relative overflow-hidden border-t border-border-subtle/80"
    >
      {/* Header + Segmented Filter Capsule */}
      <Reveal>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow={PROJECTS_INTRO.eyebrow}
            heading={PROJECTS_INTRO.heading}
            description={PROJECTS_INTRO.supportingText}
            className="lg:max-w-lg"
          />

          <div
            role="group"
            aria-label="Filter testing initiatives by category"
            className="inline-flex w-fit max-w-full flex-wrap gap-1.5 rounded-2xl border border-border-default bg-surface/90 p-1.5 shadow-xs sm:rounded-full lg:shrink-0"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "inline-flex min-h-9 cursor-pointer items-center whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-[background-color,color,transform] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-vivid active:scale-[0.98] sm:text-[0.8125rem]",
                    isSelected
                      ? "[background-image:var(--gradient-accent)] font-semibold text-on-violet shadow-xs"
                      : "text-slate-muted hover:bg-surface-subtle hover:text-navy",
                  )}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Varied Responsive Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            isFeaturedLayout={
              activeFilter === "All" && Boolean(project.featured) && index === 0
            }
          />
        ))}
      </div>
    </Section>
  );
}
