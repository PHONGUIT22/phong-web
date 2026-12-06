"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, CheckCircle2, ArrowRight, FileText } from "lucide-react";
import { DEMO_HERO_SLIDES } from "@/data/demo";
import { useDemoQuote } from "./DemoQuoteContext";

export default function DemoHeroSlider() {
  const { openQuoteModal } = useDemoQuote();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = DEMO_HERO_SLIDES.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, slideCount]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  };

  const currentSlide = DEMO_HERO_SLIDES[activeIndex];

  return (
    <section
      className="relative w-full overflow-hidden bg-[#0a1628]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Banner trình diễn năng lực sản xuất"
    >
      <div className="relative min-h-[470px] sm:min-h-[500px] lg:min-h-[520px] flex items-center">
        {/* Background Industrial Visual */}
        <img
          src={currentSlide.image}
          alt={currentSlide.title}
          className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500"
        />

        {/* Angled Desktop Overlay (#003388 + crisp white diagonal border accent) */}
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-[64%] bg-white/95"
          style={{ clipPath: "polygon(0 0, 100% 0, 82% 100%, 0 100%)" }}
        />
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-[62.5%] bg-gradient-to-br from-[#002366] via-[#003388] to-[#0b668f]"
          style={{ clipPath: "polygon(0 0, 100% 0, 81.5% 100%, 0 100%)" }}
        />

        {/* Mobile / Tablet Gradient Scrim */}
        <div className="lg:hidden absolute inset-0 bg-gradient-to-r from-[#002366]/95 via-[#003388]/90 to-[#002366]/75" />

        {/* Slide Content */}
        <div className="relative z-10 container mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <div className="max-w-xl lg:max-w-[560px] space-y-4 text-white">
            <div className="inline-flex items-center gap-2 rounded-[2px] bg-[#ed3833] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
              <span>{currentSlide.badge}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-bold uppercase leading-tight tracking-tight text-white">
              {currentSlide.title}
            </h1>

            <p className="text-sm sm:text-base text-sky-100 leading-relaxed">
              {currentSlide.subtitle}
            </p>

            <ul className="space-y-2 pt-1 text-xs sm:text-sm text-white/95">
              {currentSlide.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-300 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <Link
                href={currentSlide.ctaPrimaryHref}
                className="inline-flex items-center gap-2 rounded-[3px] bg-white px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wide text-[#003388] shadow-md hover:bg-[#f1f5fb] transition-colors"
              >
                <span>{currentSlide.ctaPrimaryLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => openQuoteModal({ mode: "quote" })}
                className="inline-flex items-center gap-2 rounded-[3px] bg-[#ed3833] px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wide text-white shadow-md hover:bg-[#d62c27] transition-colors"
              >
                <FileText className="h-4 w-4" />
                <span>NHẬN BÁO GIÁ</span>
              </button>
            </div>
          </div>
        </div>

        {/* Next / Prev Controls */}
        <button
          type="button"
          onClick={handlePrev}
          className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-slate-900/45 text-white hover:bg-[#ed3833] transition-colors border border-white/20"
          aria-label="Slide trước"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-slate-900/45 text-white hover:bg-[#ed3833] transition-colors border border-white/20"
          aria-label="Slide tiếp theo"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {DEMO_HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all ${
                idx === activeIndex
                  ? "w-8 bg-[#ed3833]"
                  : "w-2.5 bg-white/55 hover:bg-white"
              }`}
              aria-label={`Chuyển đến slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
