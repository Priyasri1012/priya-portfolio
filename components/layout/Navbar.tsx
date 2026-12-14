"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, FileText, Menu, X } from "lucide-react";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { useResumeViewer } from "@/components/resume/ResumeProvider";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { getButtonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { RESUME_ASSET } from "@/lib/data/resume";
import { HERO_PROFILE, NAV_ITEMS, type NavItem } from "@/lib/portfolio-data";

/**
 * Sticky editorial portfolio navigation bar using IntersectionObserver-backed
 * active section detection, cached edge tracking, Resume viewer CTA, Theme switcher,
 * docked ScrollProgress bar, and accessible mobile drawer.
 */
export function Navbar() {
  const [activeSection, setActiveSection] = useState<NavItem["id"]>("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { openResumeModal } = useResumeViewer();

  const headerRef = useRef<HTMLElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const maxScrollRef = useRef<number>(0);

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) => ({
      id: item.id,
      element: document.getElementById(item.id),
    })).filter(
      (entry): entry is { id: NavItem["id"]; element: HTMLElement } =>
        entry.element !== null,
    );

    if (elements.length === 0) return;

    const recalcMaxScroll = () => {
      maxScrollRef.current = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
    };
    recalcMaxScroll();

    const visibleRatios = new Map<NavItem["id"], number>();

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as NavItem["id"];
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }
        }

        if (window.scrollY < 48) {
          setActiveSection("home");
          return;
        }

        if (
          maxScrollRef.current > 0 &&
          window.scrollY >= maxScrollRef.current - 24
        ) {
          setActiveSection(elements[elements.length - 1].id);
          return;
        }

        if (visibleRatios.size > 0) {
          let bestId: NavItem["id"] | null = null;
          let bestRatio = -1;
          for (const { id } of elements) {
            const ratio = visibleRatios.get(id);
            if (ratio !== undefined && ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }
          if (bestId) {
            setActiveSection(bestId);
          }
        }
      },
      {
        rootMargin: "-18% 0px -48% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    for (const { element } of elements) {
      intersectionObserver.observe(element);
    }

    let rafId: number | null = null;
    const syncEdges = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => {
        const next = y > 12;
        return prev === next ? prev : next;
      });
      if (y < 48) {
        setActiveSection("home");
      } else if (
        maxScrollRef.current > 0 &&
        y >= maxScrollRef.current - 24
      ) {
        setActiveSection(elements[elements.length - 1].id);
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        syncEdges();
        rafId = null;
      });
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(recalcMaxScroll);
      resizeObserver.observe(document.body);
    }

    syncEdges();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", recalcMaxScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      intersectionObserver.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", recalcMaxScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isMobileMenuOpen]);

  const handleLinkClick = useCallback((id: NavItem["id"]) => {
    if (document.getElementById(id)) {
      setActiveSection(id);
    }
    setIsMobileMenuOpen(false);
  }, []);

  const handleOpenResumeFromDrawer = useCallback(() => {
    setIsMobileMenuOpen(false);
    openResumeModal();
  }, [openResumeModal]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-200",
        isScrolled
          ? "border-border-default/90 bg-canvas/96 shadow-soft backdrop-blur-xs"
          : "border-border-subtle/80 bg-canvas/92 backdrop-blur-xs",
      )}
    >
      <Container size="lg">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Typographic Brand Mark */}
          <a
            href="#home"
            onClick={() => handleLinkClick("home")}
            aria-label={`${HERO_PROFILE.fullName} — Back to top`}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-full py-1 pr-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-vivid"
          >
            <span className="relative inline-flex size-8 items-center justify-center rounded-xl [background-image:var(--gradient-accent)] text-xs font-bold tracking-wider text-on-violet shadow-xs transition-transform duration-200 group-hover:scale-105">
              PS
              <span
                className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full border-2 border-canvas bg-mint"
                aria-hidden="true"
              />
            </span>
            <span className="text-sm font-semibold tracking-[-0.018em] text-navy transition-colors duration-200 group-hover:text-violet-ink sm:text-[0.9375rem]">
              {HERO_PROFILE.fullName}
            </span>
          </a>

          {/* Desktop Navigation Capsule (exactly 7 items) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 rounded-full border border-border-subtle/90 bg-surface p-1 shadow-xs lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative inline-flex items-center rounded-full px-3 py-1.5 text-[0.8125rem] font-medium transition-[background-color,color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-vivid xl:px-3.5 xl:text-sm",
                    isActive
                      ? "[background-image:var(--gradient-accent)] font-semibold text-on-violet shadow-xs"
                      : "text-slate-muted hover:bg-surface-subtle hover:text-navy",
                  )}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Utility Actions (Resume + Theme Switcher) */}
          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={openResumeModal}
              aria-label={RESUME_ASSET.viewLabel}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-violet-vivid/35 bg-violet-soft/80 px-3.5 text-xs font-semibold text-violet-ink shadow-xs transition-[transform,border-color,background-color] duration-150 hover:-translate-y-px hover:border-violet-vivid/60 hover:bg-violet-soft active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-vivid"
            >
              <FileText className="size-3.5 text-violet-ink" aria-hidden="true" />
              <span>{RESUME_ASSET.navLabel}</span>
            </button>

            <ThemeToggle variant="icon" />
          </div>

          {/* Mobile / Tablet Utility Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle variant="icon" />

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-primary-navigation"
              aria-label={
                isMobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              className="inline-flex size-10 items-center justify-center rounded-full border border-border-default bg-surface text-navy shadow-xs transition-[border-color,background-color,color] duration-150 hover:border-violet-vivid/50 hover:bg-violet-soft/65 hover:text-violet-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-vivid"
            >
              {isMobileMenuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Continuous Scroll Progress Indicator directly below sticky navbar */}
      <ScrollProgress />

      {/* Animated Mobile / Tablet Drawer */}
      <div
        id="mobile-primary-navigation"
        aria-hidden={!isMobileMenuOpen}
        className={cn(
          "absolute top-full right-0 left-0 z-20 grid transition-[grid-template-rows,opacity] duration-200 ease-out lg:hidden",
          isMobileMenuOpen
            ? "visible grid-rows-[1fr] border-t border-b border-border-default opacity-100 shadow-elevated"
            : "invisible pointer-events-none grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden bg-surface">
          <Container size="lg">
            <div className="py-3.5 pb-5">
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      tabIndex={isMobileMenuOpen ? 0 : -1}
                      onClick={() => handleLinkClick(item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-[0.9375rem] font-medium transition-[background-color,color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-vivid",
                        isActive
                          ? "[background-image:var(--gradient-accent)] font-semibold text-on-violet shadow-xs"
                          : "text-navy hover:bg-surface-subtle hover:text-violet-ink",
                      )}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-2 rounded-full transition-transform duration-150",
                          isActive
                            ? "scale-100 bg-mint"
                            : "scale-0 bg-transparent",
                        )}
                      />
                    </a>
                  );
                })}
              </nav>

              {/* Mobile Resume & Theme Actions */}
              <div className="mt-3.5 flex flex-col gap-2.5 border-t border-border-subtle pt-3.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    tabIndex={isMobileMenuOpen ? 0 : -1}
                    onClick={handleOpenResumeFromDrawer}
                    className={getButtonClasses({
                      variant: "primary",
                      size: "md",
                      fullWidth: true,
                    })}
                  >
                    <FileText className="size-4" aria-hidden="true" />
                    <span>{RESUME_ASSET.viewLabel}</span>
                  </button>

                  <a
                    href={RESUME_ASSET.publicPath}
                    download={RESUME_ASSET.downloadFilename}
                    tabIndex={isMobileMenuOpen ? 0 : -1}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={getButtonClasses({
                      variant: "outline",
                      size: "md",
                      fullWidth: true,
                    })}
                  >
                    <Download className="size-4" aria-hidden="true" />
                    <span>{RESUME_ASSET.downloadLabel}</span>
                  </a>
                </div>

                <ThemeToggle
                  variant="labeled"
                  tabIndex={isMobileMenuOpen ? 0 : -1}
                  className={cn(!isMobileMenuOpen && "pointer-events-none")}
                />
              </div>
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
}
