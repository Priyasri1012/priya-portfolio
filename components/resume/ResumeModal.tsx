"use client";

import { useEffect, useRef } from "react";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { getButtonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { RESUME_ASSET } from "@/lib/data/resume";

export interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Accessible, responsive PDF Resume Preview modal supporting Escape closing,
 * focus restoration, body scroll locking, direct PDF download, and iframe caching
 * across reopen cycles so PDF parsing happens once per session.
 */
export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      hidden={!isOpen}
      role={isOpen ? "dialog" : undefined}
      aria-modal={isOpen ? "true" : undefined}
      aria-labelledby={isOpen ? "resume-viewer-title" : undefined}
      aria-hidden={!isOpen || undefined}
      className={cn(
        "fixed inset-0 z-[70] flex items-center justify-center bg-backdrop p-2 sm:p-6",
        !isOpen && "hidden",
      )}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="animate-modal-in relative flex h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-panel border border-border-default bg-surface text-navy shadow-elevated sm:h-[88dvh]">
        {/* Top signature gradient hairline */}
        <div
          aria-hidden="true"
          className="h-1 w-full shrink-0 [background-image:var(--gradient-progress)]"
        />

        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-surface-elevated/70 px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-violet-vivid/30 bg-violet-soft text-violet-ink">
              <FileText className="size-4" aria-hidden="true" />
            </span>

            <div className="min-w-0">
              <h2
                id="resume-viewer-title"
                className="truncate text-sm font-bold tracking-[-0.015em] text-navy sm:text-base"
              >
                {RESUME_ASSET.modalTitle}
              </h2>
              <p className="truncate font-mono text-[11px] text-slate-muted sm:text-xs">
                {RESUME_ASSET.downloadFilename}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={RESUME_ASSET.publicPath}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open resume PDF in new tab"
              className={getButtonClasses({
                variant: "outline",
                size: "sm",
                className: "hidden xs:inline-flex",
              })}
            >
              <ExternalLink className="size-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Open in New Tab</span>
              <span className="md:hidden">Open</span>
            </a>

            <a
              href={RESUME_ASSET.publicPath}
              download={RESUME_ASSET.downloadFilename}
              aria-label={`Download ${RESUME_ASSET.downloadFilename}`}
              className={getButtonClasses({
                variant: "primary",
                size: "sm",
              })}
            >
              <Download className="size-3.5" aria-hidden="true" />
              <span>{RESUME_ASSET.downloadLabel}</span>
            </a>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-border-default bg-surface text-navy transition-[border-color,background-color,color] duration-150 hover:border-violet-vivid/45 hover:bg-violet-soft/60 hover:text-violet-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-vivid"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Native Embedded PDF Preview */}
        <div className="relative flex-1 bg-surface-subtle">
          <iframe
            src={`${RESUME_ASSET.publicPath}#view=FitH&navpanes=0`}
            title="Priya Srinivasan Resume PDF Preview"
            className="h-full w-full border-0"
          />
        </div>

        {/* Compact Mobile Helper Strip */}
        <div className="flex items-center justify-between gap-3 border-t border-border-subtle bg-surface px-4 py-2.5 text-xs text-slate-muted sm:hidden">
          <span>Prefer full-screen native view?</span>
          <a
            href={RESUME_ASSET.publicPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-violet-ink underline-offset-2 hover:underline"
          >
            <span>Open PDF</span>
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
