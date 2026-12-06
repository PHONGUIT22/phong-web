"use client";

import React, { useState, useEffect } from "react";
import { Info, CheckCircle2, ArrowRight, X, Sparkles } from "lucide-react";
import { DEMO_BRAND } from "@/data/demo";

const STORAGE_KEY = "hacphong_demo_welcome_seen";

export default function DemoWelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const seen = window.sessionStorage.getItem(STORAGE_KEY);
      if (!seen) {
        setIsOpen(true);
      }
    } catch {
      setIsOpen(true);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-welcome-title"
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-[4px] border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navy Header */}
        <div className="flex items-center justify-between bg-[#003388] px-5 py-4 text-white border-b-4 border-[#ed3833]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-slate-950">
              <Info className="h-4 w-4" />
            </span>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider">
              THÔNG BÁO • WEBSITE DEMO MẪU
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-[2px] p-1 text-white/80 hover:bg-white/15 hover:text-white transition-colors"
            aria-label="Đóng thông báo"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7 space-y-5">
          <div className="space-y-2 text-center">
            <div className="inline-flex items-center gap-1.5 rounded-[2px] bg-amber-100 border border-amber-300 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-900">
              <Sparkles className="h-3.5 w-3.5 text-amber-700" />
              <span>BẢN TRÌNH DIỄN GIAO DIỆN B2B</span>
            </div>
            <h2
              id="demo-welcome-title"
              className="text-xl sm:text-2xl font-bold uppercase text-[#003388] leading-snug"
            >
              ĐÂY LÀ WEBSITE DEMO
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Kính chào Quý khách / Chủ xưởng! Trang web này được thiết kế làm{" "}
              <strong className="text-slate-900">bản mẫu minh họa</strong> cho ngành gia công cơ
              khí chính xác CNC &amp; kim loại tấm.
            </p>
          </div>

          <div className="rounded-[3px] border border-slate-200 bg-[#f8fafc] p-4 space-y-2.5 text-xs sm:text-sm text-slate-700">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#ed3833] mt-0.5" />
              <span>
                <strong>Dữ liệu giả định:</strong> Tên công ty mẫu (<em>{DEMO_BRAND.companyShortName}</em>), MST, Hotline (<strong>{DEMO_BRAND.hotlineDisplay}</strong>) và ảnh minh họa không phải thông tin doanh nghiệp thật.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#003388] mt-0.5" />
              <span>
                <strong>Thay thế 100% theo xưởng thật:</strong> Khi bàn giao, toàn bộ logo, sản phẩm, bảng máy móc và ảnh thực tế tại xưởng sẽ được cập nhật theo đúng thương hiệu của bạn.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
              <span>
                <strong>Tương tác đầy đủ:</strong> Bạn có thể lọc sản phẩm, xem chi tiết dịch vụ và gửi thử form báo giá ngay trên bản demo này.
              </span>
            </div>
          </div>

          <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-[3px] bg-[#ed3833] px-7 py-3 text-xs sm:text-sm font-bold uppercase tracking-wide text-white shadow-md hover:bg-[#d62c27] transition-colors"
            >
              <span>ĐÃ HIỂU • VÀO XEM WEBSITE DEMO</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
