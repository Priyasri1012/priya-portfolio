"use client";

import { useEffect, useRef } from "react";

/**
 * High-performance continuous horizontal scroll-progress bar docked directly
 * beneath the sticky navigation bar. Caches document height via ResizeObserver
 * so scroll ticks perform zero layout reads or React re-renders.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const maxScrollRef = useRef<number>(0);

  useEffect(() => {
    let rafId: number | null = null;
    const doc = document.documentElement;

    const recalcBounds = () => {
      maxScrollRef.current = Math.max(0, doc.scrollHeight - window.innerHeight);
    };

    const updateProgress = () => {
      const element = barRef.current;
      if (!element) return;

      const maxScroll = maxScrollRef.current;
      const ratio =
        maxScroll > 0
          ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
          : 0;

      element.style.transform = `scaleX(${ratio})`;
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateProgress();
        rafId = null;
      });
    };

    const handleResize = () => {
      recalcBounds();
      scheduleUpdate();
    };

    recalcBounds();
    updateProgress();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(document.body);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      data-scroll-progress-track=""
      className="pointer-events-none absolute top-full right-0 left-0 z-10 h-[3.5px] w-full overflow-hidden bg-border-subtle/45 select-none"
    >
      <div
        ref={barRef}
        data-scroll-progress-bar=""
        style={{ transform: "scaleX(0)" }}
        className="h-full w-full origin-left rounded-r-full [background-image:var(--gradient-progress)] will-change-transform motion-reduce:transition-none"
      />
    </div>
  );
}
