import {
  ArrowDown,
  ArrowUp,
  Blocks,
  CheckCircle2,
  Palette,
  Sparkles,
  Type,
} from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Heading,
  Section,
  Text,
} from "@/components/ui";
import { SITE_METADATA } from "@/lib/design-tokens";

const PALETTE_SWATCHES = [
  {
    name: "Warm Off-White",
    role: "Background",
    hex: "#FBFAF7",
    swatchClass: "bg-canvas border border-border-default",
  },
  {
    name: "Deep Navy",
    role: "Primary Text",
    hex: "#17233B",
    swatchClass: "bg-navy",
  },
  {
    name: "Lavender / Violet",
    role: "Primary Accent",
    hex: "#7657E8",
    swatchClass: "bg-violet",
  },
  {
    name: "Soft Coral",
    role: "Secondary Accent",
    hex: "#FF806B",
    swatchClass: "bg-coral",
  },
  {
    name: "Mint Green",
    role: "Supporting Accent",
    hex: "#B9F1D8",
    swatchClass: "bg-mint border border-mint-hover/60",
  },
  {
    name: "Muted Blue-Grey",
    role: "Secondary Text",
    hex: "#68758B",
    swatchClass: "bg-slate-muted",
  },
] as const;

export default function HomePage() {
  return (
    <PageShell>
      {/* Placeholder Foundation Header */}
      <Section id="top" spacing="spacious" surface="canvas" className="relative">
        <div className="mx-auto max-w-3xl text-center sm:text-left">
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
            <Badge
              variant="lavender"
              icon={<Sparkles className="size-3.5" aria-hidden="true" />}
            >
              Stage 1 · Foundation Ready
            </Badge>
            <Badge
              variant="mint"
              icon={<CheckCircle2 className="size-3.5" aria-hidden="true" />}
            >
              Next.js App Router · TypeScript · Tailwind CSS
            </Badge>
          </div>

          <Text variant="eyebrow" className="mb-3">
            Personal Portfolio Setup
          </Text>

          <Heading as="h1" size="display" className="mb-4">
            {SITE_METADATA.name}
          </Heading>

          <Text variant="lead" className="mb-3 font-medium text-navy/85">
            {SITE_METADATA.role}
          </Text>

          <Text variant="muted" className="mb-8 max-w-2xl text-base sm:text-lg">
            {SITE_METADATA.description} This placeholder view verifies the
            typography, color system, responsive layout containers, and reusable
            UI primitives prior to building portfolio sections.
          </Text>

          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:justify-start">
            <ButtonLink
              href="#design-system"
              variant="primary"
              size="lg"
              rightIcon={<ArrowDown className="size-4" aria-hidden="true" />}
            >
              Verify Design System
            </ButtonLink>
            <ButtonLink href="#primitives" variant="outline" size="lg">
              Inspect UI Primitives
            </ButtonLink>
          </div>
        </div>
      </Section>

      {/* Design System Verification Specimen */}
      <Section id="design-system" spacing="default" surface="subtle">
        <div className="mb-10 max-w-2xl">
          <Text variant="eyebrow" className="mb-2">
            Design System Foundation
          </Text>
          <Heading as="h2" className="mb-3">
            Tokens, typography, and modular building blocks
          </Heading>
          <Text variant="muted">
            Shared CSS variables, responsive containers, and accessible UI
            components ready for upcoming portfolio sections.
          </Text>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Palette Verification */}
          <Card variant="elevated" padding="lg" interactive>
            <CardHeader>
              <div className="mb-2 inline-flex size-10 items-center justify-center rounded-xl bg-violet-soft text-violet">
                <Palette className="size-5" aria-hidden="true" />
              </div>
              <CardTitle>Color Palette</CardTitle>
              <CardDescription>
                Warm off-white canvas paired with deep navy ink and violet,
                coral, and mint accents.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2.5">
                {PALETTE_SWATCHES.map((swatch) => (
                  <li
                    key={swatch.hex}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`size-5 shrink-0 rounded-md ${swatch.swatchClass}`}
                        aria-hidden="true"
                      />
                      <span className="font-medium text-navy">
                        {swatch.name}
                      </span>
                    </div>
                    <code className="font-mono text-xs text-slate-muted">
                      {swatch.hex}
                    </code>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Typography Verification */}
          <Card variant="elevated" padding="lg" interactive>
            <CardHeader>
              <div className="mb-2 inline-flex size-10 items-center justify-center rounded-xl bg-mint-soft text-navy">
                <Type className="size-5" aria-hidden="true" />
              </div>
              <CardTitle>Inter Typography</CardTitle>
              <CardDescription>
                Self-hosted Google Font via next/font with fluid heading scales
                and balanced line heights.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 border-t border-border-subtle pt-4">
              <div>
                <span className="ds-eyebrow block">Eyebrow Label</span>
                <p className="ds-h3 mt-1">Heading Scale Sample</p>
              </div>
              <p className="ds-body">
                Body text maintains crisp legibility in deep navy (#17233B).
              </p>
              <p className="ds-muted">
                Secondary copy uses muted blue-grey (#68758B) across viewports.
              </p>
            </CardContent>
          </Card>

          {/* Primitives Verification */}
          <Card
            id="primitives"
            variant="elevated"
            padding="lg"
            interactive
            className="scroll-mt-20 md:col-span-2 lg:col-span-1"
          >
            <CardHeader>
              <div className="mb-2 inline-flex size-10 items-center justify-center rounded-xl bg-coral-soft text-navy">
                <Blocks className="size-5" aria-hidden="true" />
              </div>
              <CardTitle>UI Primitives</CardTitle>
              <CardDescription>
                Reusable button variants, pill badges, and responsive card
                containers.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button variant="primary" size="sm">
                  Primary
                </Button>
                <Button variant="secondary" size="sm">
                  Secondary
                </Button>
                <Button variant="coral" size="sm">
                  Coral
                </Button>
                <Button variant="mint" size="sm">
                  Mint
                </Button>
                <Button variant="outline" size="sm">
                  Outline
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <Badge variant="neutral" size="sm">
                  Neutral
                </Badge>
                <Badge variant="lavender" size="sm">
                  Lavender
                </Badge>
                <Badge variant="coral" size="sm">
                  Coral
                </Badge>
                <Badge variant="mint" size="sm">
                  Mint
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Minimal Footer Strip */}
      <Section spacing="compact" surface="canvas" className="border-t border-border-subtle">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Text variant="muted" className="text-center sm:text-left">
            {SITE_METADATA.title} · Foundation Placeholder
          </Text>
          <ButtonLink
            href="#top"
            variant="ghost"
            size="sm"
            leftIcon={<ArrowUp className="size-4" aria-hidden="true" />}
          >
            Back to top
          </ButtonLink>
        </div>
      </Section>
    </PageShell>
  );
}
