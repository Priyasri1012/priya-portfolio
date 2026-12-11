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
    <div className="animate-fade-up-delay-3 mt-3.5 flex flex-col items-stretch gap-2.5 xs:flex-row xs:flex-wrap xs:items-center">
      <Button
        variant="secondary"
        size="md"
        onClick={openResumeModal}
        leftIcon={<FileText className="size-4" aria-hidden="true" />}
        className="xs:w-auto"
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
            "border border-border-default bg-surface/75 hover:border-violet/40 hover:bg-violet-soft/55 xs:w-auto",
        })}
      >
        <Download className="size-4 text-violet" aria-hidden="true" />
        <span>{RESUME_ASSET.downloadLabel}</span>
      </a>
    </div>
  );
}
