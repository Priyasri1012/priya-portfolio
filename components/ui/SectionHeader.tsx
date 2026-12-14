import { Heading, Text } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";

export interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  description: string;
  className?: string;
}

/**
 * Standardized section header pairing an accented eyebrow rule,
 * display-scale section heading, and comfortable lead paragraph.
 */
export function SectionHeader({
  eyebrow,
  heading,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <div className="mb-3.5 inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-surface px-3 py-1 shadow-xs">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-4 rounded-full bg-gradient-to-r from-mint to-violet-vivid"
        />
        <Text as="span" variant="eyebrow">
          {eyebrow}
        </Text>
      </div>
      <Heading as="h2" size="h1" className="mb-3.5">
        {heading}
      </Heading>
      <Text variant="lead">{description}</Text>
    </div>
  );
}
