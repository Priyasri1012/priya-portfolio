"use client";

import { Download, FileText } from "lucide-react";
import { useResumeViewer } from "@/components/resume/ResumeProvider";
import { Button, getButtonClasses } from "@/components/ui/Button";
import { RESUME_ASSET } from "@/lib/data/resume";

/**
 * Hero action controls for opening the interactive PDF resume preview
 * and downloading the PDF directly.
 */
export function HeroResumeActions() {
  const { openResumeModal } = useResumeViewer();

  return (
    <div className="animate-fade-up-delay-3 mt-3.5 inline-flex w-full flex-col items-stretch gap-2 rounded-2xl border border-border-subtle/90 bg-surface p-2 shadow-xs xs:w-auto xs:flex-row xs:flex-wrap xs:items-center xs:rounded-full">
      <Button
        variant="ghost"
        size="md"
        onClick={openResumeModal}
        leftIcon={<FileText className="size-4" aria-hidden="true" />}
        className="border border-violet-vivid/35 bg-violet-soft/85 text-violet-ink shadow-2xs hover:-translate-y-0.5 hover:border-violet-vivid/60 hover:bg-violet-soft xs:w-auto"
      >
        {RESUME_ASSET.viewLabel}
      </Button>

      <a
        href={RESUME_ASSET.publicPath}
        download={RESUME_ASSET.downloadFilename}
        aria-label={`Download ${RESUME_ASSET.downloadFilename}`}
        className={getButtonClasses({
          variant: "ghost",
          size: "md",
          className:
            "border border-border-subtle bg-surface-subtle/75 hover:-translate-y-0.5 hover:border-violet-vivid/40 hover:bg-violet-soft/55 xs:w-auto",
        })}
      >
        <Download className="size-4 text-violet-ink" aria-hidden="true" />
        <span>{RESUME_ASSET.downloadLabel}</span>
      </a>
    </div>
  );
}
