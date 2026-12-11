"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ResumeModal } from "@/components/resume/ResumeModal";

interface ResumeContextValue {
  isOpen: boolean;
  openResumeModal: () => void;
  closeResumeModal: () => void;
}

const ResumeContext = createContext<ResumeContextValue | null>(null);

/**
 * Coordinates the global Resume Viewer modal and restores keyboard focus
 * back to whichever button opened the dialog.
 */
export function ResumeProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  const openResumeModal = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      triggerElementRef.current = document.activeElement;
    }
    setIsOpen(true);
  }, []);

  const closeResumeModal = useCallback(() => {
    setIsOpen(false);
    const trigger = triggerElementRef.current;
    if (trigger) {
      window.setTimeout(() => {
        trigger.focus();
      }, 15);
    }
  }, []);

  return (
    <ResumeContext.Provider
      value={{ isOpen, openResumeModal, closeResumeModal }}
    >
      {children}
      <ResumeModal isOpen={isOpen} onClose={closeResumeModal} />
    </ResumeContext.Provider>
  );
}

/**
 * Accesses global Resume Viewer modal state and open/close handlers.
 */
export function useResumeViewer(): ResumeContextValue {
  const ctx = useContext(ResumeContext);
  if (!ctx) {
    throw new Error("useResumeViewer must be used inside ResumeProvider");
  }
  return ctx;
}
