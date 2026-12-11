"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { HERO_PROFILE, NAV_ITEMS, type NavItem } from "@/lib/portfolio-data";

/**
 * Sticky responsive portfolio navigation bar with active-section scroll tracking,
 * smooth anchor navigation, and keyboard-accessible mobile drawer.
 */
export function Navbar() {
  const [activeSection, setActiveSection] = useState<NavItem["id"]>("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  const updateScrollState = useCallback(() => {
    const scrollY = window.scrollY;
    setIsScrolled(scrollY > 12);

    const renderedSections = NAV_ITEMS.map((item) => ({
      id: item.id,
      element: document.getElementById(item.id),
    })).filter(
      (entry): entry is { id: NavItem["id"]; element: HTMLElement } =>
        entry.element !== null,
    );

    if (renderedSections.length === 0) return;

    if (scrollY < 48) {
      setActiveSection("home");
      return;
    }

    const reachedBottom =
      Math.ceil(window.innerHeight + scrollY) >=
      document.documentElement.scrollHeight - 24;

    if (reachedBottom) {
      setActiveSection(renderedSections[renderedSections.length - 1].id);
      return;
    }

    const anchorOffset = Math.min(260, Math.round(window.innerHeight * 0.32));
    let currentId: NavItem["id"] = renderedSections[0].id;

    for (const { id, element } of renderedSections) {
      const top = element.getBoundingClientRect().top;
      if (top <= anchorOffset) {
        currentId = id;
      }
    }

    setActiveSection(currentId);
  }, []);

  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateScrollState();
        rafId = null;
      });
    };

    const initFrame = window.requestAnimationFrame(updateScrollState);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(initFrame);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [updateScrollState]);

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

  const handleLinkClick = (id: NavItem["id"]) => {
    if (document.getElementById(id)) {
      setActiveSection(id);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-200",
        isScrolled
          ? "border-border-default/90 bg-canvas/92 shadow-soft backdrop-blur-md"
          : "border-border-subtle/75 bg-canvas/82 backdrop-blur-md",
      )}
    >
      <Container size="lg">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Typographic Brand Mark */}
          <a
            href="#home"
            onClick={() => handleLinkClick("home")}
            aria-label={`${HERO_PROFILE.fullName} — Back to top`}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-lg py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
          >
            <span className="relative inline-flex size-8 items-center justify-center rounded-lg bg-navy text-xs font-bold tracking-wider text-canvas transition-colors duration-200 group-hover:bg-violet">
              PS
              <span
                className="absolute -top-0.5 -right-0.5 size-2 rounded-full border border-canvas bg-coral"
                aria-hidden="true"
              />
            </span>
            <span className="text-sm font-semibold tracking-[-0.015em] text-navy transition-colors duration-200 group-hover:text-violet sm:text-[0.9375rem]">
              {HERO_PROFILE.fullName}
            </span>
          </a>

          {/* Desktop Navigation (exactly 7 items) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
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
                    "relative inline-flex items-center rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet",
                    isActive
                      ? "bg-violet-soft/80 text-violet"
                      : "text-slate-muted hover:bg-surface-subtle/80 hover:text-navy",
                  )}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute right-3.5 bottom-1 left-3.5 h-0.5 origin-center rounded-full bg-violet transition-all duration-200",
                      isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0",
                    )}
                  />
                </a>
              );
            })}
          </nav>

          {/* Mobile / Tablet Hamburger Toggle */}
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
            className="inline-flex size-11 items-center justify-center rounded-xl border border-border-default bg-surface text-navy shadow-xs transition-all duration-200 hover:border-violet/45 hover:bg-violet-soft/50 hover:text-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet lg:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Animated Mobile / Tablet Drawer */}
      <div
        id="mobile-primary-navigation"
        aria-hidden={!isMobileMenuOpen}
        className={cn(
          "absolute top-full right-0 left-0 grid transition-[grid-template-rows,opacity] duration-250 ease-out lg:hidden",
          isMobileMenuOpen
            ? "visible grid-rows-[1fr] border-t border-b border-border-subtle opacity-100 shadow-card"
            : "invisible pointer-events-none grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden bg-canvas/96 backdrop-blur-md">
          <Container size="lg">
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1 py-3 pb-4"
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
                      "flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-[0.9375rem] font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet",
                      isActive
                        ? "bg-violet-soft text-violet font-semibold"
                        : "text-navy hover:bg-surface-subtle hover:text-violet",
                    )}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-2 rounded-full transition-transform duration-150",
                        isActive ? "scale-100 bg-violet" : "scale-0 bg-transparent",
                      )}
                    />
                  </a>
                );
              })}
            </nav>
          </Container>
        </div>
      </div>
    </header>
  );
}
