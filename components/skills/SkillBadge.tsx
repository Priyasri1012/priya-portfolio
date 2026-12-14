import { cn } from "@/lib/cn";
import type { SkillCategoryGroup } from "@/lib/data/skills";

export interface SkillBadgeProps {
  label: string;
  accent?: SkillCategoryGroup["accent"];
}

const HOVER_STYLES: Record<SkillCategoryGroup["accent"], string> = {
  violet: "hover:border-violet-vivid/50 hover:bg-violet-soft/65 hover:text-navy",
  mint: "hover:border-mint/65 hover:bg-mint-soft/75 hover:text-navy",
  coral: "hover:border-coral/55 hover:bg-coral-soft/70 hover:text-navy",
  navy: "hover:border-amber/60 hover:bg-amber-soft/70 hover:text-navy",
};

/**
 * Tactile pill badge displaying a verified technical capability or tool.
 */
export function SkillBadge({ label, accent = "violet" }: SkillBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border-default bg-surface-subtle/75 px-3 py-1 text-xs font-medium text-navy transition-[transform,border-color,background-color] duration-150 hover:-translate-y-px sm:text-[0.8125rem]",
        HOVER_STYLES[accent],
      )}
    >
      {label}
    </span>
  );
}
