import {
  Braces,
  ClipboardCheck,
  GitBranch,
  ListChecks,
  Sparkles,
  Workflow,
} from "lucide-react";
import { SkillBadge } from "@/components/skills/SkillBadge";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import type { SkillCategoryGroup } from "@/lib/data/skills";

export interface SkillCategoryProps {
  category: SkillCategoryGroup;
  index: number;
}

const CATEGORY_ICONS: Record<SkillCategoryGroup["id"], typeof Workflow> = {
  automation: Workflow,
  manual: ClipboardCheck,
  "test-design": ListChecks,
  "api-data": Braces,
  cicd: GitBranch,
  genai: Sparkles,
};

const CATEGORY_ACCENT_STYLES: Record<
  SkillCategoryGroup["accent"],
  {
    iconBox: string;
    topStrip: string;
    cardHover: string;
  }
> = {
  violet: {
    iconBox: "bg-violet-soft text-violet-ink border border-violet-vivid/30",
    topStrip: "from-violet-vivid to-indigo-brand",
    cardHover: "hover:border-violet-vivid/45",
  },
  mint: {
    iconBox: "bg-mint-soft text-mint-ink border border-mint/40",
    topStrip: "from-mint to-violet-vivid/70",
    cardHover: "hover:border-mint/65",
  },
  coral: {
    iconBox: "bg-coral-soft text-coral-ink border border-coral/35",
    topStrip: "from-coral to-amber",
    cardHover: "hover:border-coral/55",
  },
  navy: {
    iconBox: "bg-amber-soft text-amber-ink border border-amber/35",
    topStrip: "from-indigo-brand to-mint",
    cardHover: "hover:border-amber/55",
  },
};

/**
 * Modular skill domain group card displaying icon, title, context, and skill badges.
 */
export function SkillCategory({ category, index }: SkillCategoryProps) {
  const Icon = CATEGORY_ICONS[category.id];
  const styles = CATEGORY_ACCENT_STYLES[category.accent];

  return (
    <Reveal delayMs={Math.min(index * 60, 240)}>
      <article
        className={cn(
          "ds-offscreen-card group relative flex h-full flex-col overflow-hidden rounded-panel border border-border-subtle bg-surface p-5 shadow-soft transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-card sm:p-6",
          styles.cardHover,
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 top-0 h-1 bg-gradient-to-r",
            styles.topStrip,
          )}
        />

        <div className="flex items-start gap-3.5 pt-1">
          <div
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
              styles.iconBox,
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <h3 className="text-base font-bold tracking-[-0.015em] text-navy sm:text-[1.0625rem]">
              {category.title}
            </h3>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-muted sm:text-[0.8125rem]">
              {category.subtitle}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 sm:gap-2">
          {category.skills.map((skill) => (
            <SkillBadge
              key={skill}
              label={skill}
              accent={category.accent}
            />
          ))}
        </div>
      </article>
    </Reveal>
  );
}
