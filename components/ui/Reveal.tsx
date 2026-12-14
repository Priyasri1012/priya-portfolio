"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Optional entrance delay in milliseconds. */
  delayMs?: number;
}

let sharedObserver: IntersectionObserver | null = null;
let reducedMotionCached: boolean | null = null;
const pendingInit = new Set<HTMLElement>();
let initFrameId: number | null = null;

function isReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  if (reducedMotionCached === null) {
    reducedMotionCached = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }
  return reducedMotionCached;
}

function getSharedObserver(): IntersectionObserver {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.reveal = "visible";
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" },
    );
  }
  return sharedObserver;
}

function flushInitialBatch() {
  initFrameId = null;
  if (pendingInit.size === 0) return;

  const elements = Array.from(pendingInit);
  pendingInit.clear();

  if (isReducedMotion()) return;

  const cutoff = window.innerHeight + 60;
  // Read all positions first before mutating DOM to prevent layout thrashing
  const offscreen = elements.filter(
    (el) => el.getBoundingClientRect().top > cutoff,
  );

  if (offscreen.length === 0) return;

  const observer = getSharedObserver();
  for (const el of offscreen) {
    el.dataset.reveal = "pending";
    observer.observe(el);
  }
}

function registerReveal(el: HTMLElement) {
  pendingInit.add(el);
  if (initFrameId === null) {
    initFrameId = window.requestAnimationFrame(flushInitialBatch);
  }
}

/**
 * High-performance scroll-triggered reveal wrapper backed by a single batched rAF
 * registration pass and a single shared IntersectionObserver (zero React re-renders,
 * zero style mutations on initially visible above-the-fold elements).
 */
export function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    registerReveal(element);

    return () => {
      pendingInit.delete(element);
      sharedObserver?.unobserve(element);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-reveal=""
      style={
        delayMs > 0
          ? ({ "--reveal-delay": `${delayMs}ms` } as React.CSSProperties)
          : undefined
      }
      className={cn(className)}
    >
      {children}
    </div>
  );
}
