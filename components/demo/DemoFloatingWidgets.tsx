"use client";

import React, { useState, useEffect } from "react";
import { Phone, ArrowUp, MessageCircle, X } from "lucide-react";
import { DEMO_BRAND } from "@/data/demo";
import { useDemoQuote } from "./DemoQuoteContext";

export default function DemoFloatingWidgets() {
  const { openQuoteModal } = useDemoQuote();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [zaloOpen, setZaloOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 320);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Left Floating Call Pill (Mobile & Desktop) */}
      <div className="fixed bottom-5 left-4 z-40">
        <a
          href={DEMO_BRAND.hotlineHref}
          className="group inline-flex items-center gap-2 rounded-full bg-[#ed3833] p-1.5 pr-4 text-white shadow-lg ring-4 ring-[#ed3833]/25 hover:bg-[#d62c27] transition-all"
          aria-label={`Gọi Hotline ${DEMO_BRAND.hotlineDisplay}`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#ed3833] animate-pulse">
            <Phone className="h-4 w-4" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[10px] uppercase tracking-wider text-white/90 font-medium">
              Gọi ngay
            </span>
            <span className="text-xs sm:text-sm font-bold">{DEMO_BRAND.hotlineDisplay}</span>
          </span>
        </a>
      </div>

      {/* Right Floating Stack: Zalo + Back to Top */}
      <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3">
        {zaloOpen && (
          <div className="w-64 rounded-[3px] border border-slate-200 bg-white p-3.5 shadow-xl text-xs space-y-2.5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="font-bold text-[#0068ff] uppercase">Zalo Kỹ thuật & Báo giá</span>
              <button
                type="button"
                onClick={() => setZaloOpen(false)}
                className="text-slate-400 hover:text-slate-700"
                aria-label="Đóng hộp thoại Zalo"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Kết nối Zalo số <strong className="text-slate-900">{DEMO_BRAND.zaloDisplay}</strong> để gửi
              file bản vẽ CAD/STEP hoặc nhận tư vấn nhanh.
            </p>
            <button
              type="button"
              onClick={() => {
                setZaloOpen(false);
                openQuoteModal({ mode: "quote", initialNote: "Yêu cầu kết nối Zalo gửi bản vẽ báo giá." });
              }}
              className="w-full rounded-[3px] bg-[#0068ff] py-2 text-center font-bold text-white hover:bg-[#0052cc] transition-colors"
            >
              Gửi thông tin ngay
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setZaloOpen((v) => !v)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0068ff] text-white shadow-lg ring-4 ring-[#0068ff]/25 hover:scale-105 transition-transform"
          aria-label="Tư vấn qua Zalo"
          title="Chat Zalo tư vấn báo giá"
        >
          <span className="flex flex-col items-center leading-none">
            <MessageCircle className="h-4 w-4 mb-0.5" />
            <span className="text-[10px] font-bold">Zalo</span>
          </span>
        </button>

        {showBackToTop && (
          <button
            type="button"
            onClick={scrollToTop}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#003388] text-white shadow-md hover:bg-[#002366] transition-colors"
            aria-label="Cuộn lên đầu trang"
            title="Lên đầu trang"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
      </div>
    </>
  );
}
