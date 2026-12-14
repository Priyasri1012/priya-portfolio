"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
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
 * Coordinates the lazily mounted, persistent Resume Viewer modal and restores
 * keyboard focus back to whichever button opened the dialog. Defers mounting
 * the modal subtree and PDF iframe until first user open, then caches it.
 */
export function ResumeProvider({ children }: { children: ReactNode }) {
  const [hasLoadedModal, setHasLoadedModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  const openResumeModal = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      triggerElementRef.current = document.activeElement;
    }
    setHasLoadedModal(true);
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

  const contextValue = useMemo(
    () => ({ isOpen, openResumeModal, closeResumeModal }),
    [isOpen, openResumeModal, closeResumeModal],
  );

  return (
    <ResumeContext.Provider value={contextValue}>
      {children}
      {hasLoadedModal ? (
        <ResumeModal isOpen={isOpen} onClose={closeResumeModal} />
      ) : null}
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
