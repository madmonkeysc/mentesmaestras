import React, { createContext, useCallback, useContext, useState } from "react";

interface CienMujeresModalContextValue {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const CienMujeresModalContext = createContext<CienMujeresModalContextValue | null>(null);

export function CienMujeresModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  return (
    <CienMujeresModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </CienMujeresModalContext.Provider>
  );
}

export function useCienMujeresModal() {
  const ctx = useContext(CienMujeresModalContext);
  if (!ctx) {
    throw new Error("useCienMujeresModal must be used inside CienMujeresModalProvider");
  }
  return ctx;
}
