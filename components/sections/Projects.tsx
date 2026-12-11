"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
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
      className="border-t border-border-subtle/80"
    >
      {/* Header + Filter Controls */}
      <Reveal>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl lg:max-w-lg">
            <Text variant="eyebrow" className="mb-2.5">
              {PROJECTS_INTRO.eyebrow}
            </Text>
            <Heading as="h2" size="h1" className="mb-3.5">
              {PROJECTS_INTRO.heading}
            </Heading>
            <Text variant="lead">{PROJECTS_INTRO.supportingText}</Text>
          </div>

          <div
            role="group"
            aria-label="Filter testing initiatives by category"
            className="flex flex-wrap gap-2 lg:shrink-0"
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
                    "inline-flex min-h-10 cursor-pointer items-center whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet sm:text-[0.8125rem]",
                    isSelected
                      ? "bg-navy text-canvas shadow-soft"
                      : "border border-border-default bg-surface text-navy hover:border-violet/45 hover:bg-violet-soft/50 hover:text-violet",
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
