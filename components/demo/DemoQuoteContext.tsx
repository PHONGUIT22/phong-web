"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { DemoProduct } from "@/data/demo";

export interface QuoteModalOptions {
  product?: DemoProduct;
  serviceName?: string;
  mode?: "order" | "quote";
  initialNote?: string;
}

interface DemoQuoteContextValue {
  isOpen: boolean;
  options: QuoteModalOptions;
  openQuoteModal: (opts?: QuoteModalOptions) => void;
  closeQuoteModal: () => void;
}

const DemoQuoteContext = createContext<DemoQuoteContextValue | null>(null);

export function DemoQuoteProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<QuoteModalOptions>({});

  const openQuoteModal = useCallback((opts: QuoteModalOptions = {}) => {
    setOptions(opts);
    setIsOpen(true);
  }, []);

  const closeQuoteModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <DemoQuoteContext.Provider value={{ isOpen, options, openQuoteModal, closeQuoteModal }}>
      {children}
    </DemoQuoteContext.Provider>
  );
}

export function useDemoQuote() {
  const ctx = useContext(DemoQuoteContext);
  if (!ctx) {
    throw new Error("useDemoQuote must be used within DemoQuoteProvider");
  }
  return ctx;
}
