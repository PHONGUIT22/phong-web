"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { DEMO_PARTNERS } from "@/data/demo";

export function DemoGearDivider({ light = false }: { light?: boolean }) {
  const strokeColor = light ? "#ffffff" : "#003388";
  const lineColor = light ? "bg-white/35" : "bg-[#003388]/25";

  return (
    <div className="mt-2.5 flex items-center justify-center gap-3">
      <span className={`h-[1px] w-14 sm:w-20 ${lineColor}`} />
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="3.2" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
      </svg>
      <span className={`h-[1px] w-14 sm:w-20 ${lineColor}`} />
    </div>
  );
}

export function DemoSectionHeading({
  title,
  subtitle,
  as = "h2",
}: {
  title: string;
  subtitle?: string;
  as?: "h1" | "h2";
}) {
  const Tag = as;
  return (
    <div className="text-center mb-8 sm:mb-10">
      <Tag className="text-[22px] sm:text-[24px] font-bold uppercase tracking-wide text-[#003388]">
        {title}
      </Tag>
      <DemoGearDivider />
      {subtitle && (
        <p className="mt-3 text-sm sm:text-[15px] text-slate-600 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function DemoTemplateABanner({
  title,
  current,
}: {
  title: string;
  current: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#003388] py-12 sm:py-16 text-center">
      {/* Subtle repeating industrial gear pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='90' viewBox='0 0 90 90'%3E%3Ccircle cx='45' cy='45' r='22' fill='none' stroke='%23ffffff' stroke-width='2' stroke-dasharray='6 4'/%3E%3Ccircle cx='45' cy='45' r='8' fill='none' stroke='%23ffffff' stroke-width='2'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="relative container mx-auto max-w-6xl px-4">
        <h1 className="text-3xl sm:text-4xl font-bold uppercase tracking-wider text-[#ed3833]">
          {title}
        </h1>
        <nav
          aria-label="Breadcrumb"
          className="mt-3 flex items-center justify-center gap-2 text-xs sm:text-sm text-white/90"
        >
          <Link href="/demo" className="hover:text-white hover:underline transition-colors">
            Trang chủ
          </Link>
          <span className="text-white/60">»</span>
          <span className="font-medium text-white">{current}</span>
        </nav>
      </div>
    </section>
  );
}

export function DemoPartnersStrip() {
  return (
    <section id="khach-hang" className="bg-white py-12 sm:py-16 border-t border-slate-100">
      <div className="container mx-auto max-w-6xl px-4">
        <DemoSectionHeading
          title="KHÁCH HÀNG TIÊU BIỂU (MINH HỌA)"
          subtitle="Khu vực trình diễn logo các nhà máy sản xuất, doanh nghiệp FDI và nhà thầu đối tác của Quý xưởng."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {DEMO_PARTNERS.map((partner) => (
            <div
              key={partner.id}
              className="group flex flex-col overflow-hidden rounded-[2px] border border-slate-200 bg-white shadow-[1px_1px_10px_rgba(0,0,0,0.06)] hover:border-[#003388]/40 transition-colors"
            >
              <div className="flex h-24 items-center justify-center p-4 bg-white">
                <svg
                  viewBox="0 0 140 54"
                  className="h-12 w-full max-w-[120px] transition-transform duration-300 group-hover:scale-105"
                  aria-label={partner.name}
                >
                  <rect
                    x="6"
                    y="11"
                    width="32"
                    height="32"
                    rx="3"
                    fill={partner.accent}
                  />
                  <circle cx="22" cy="27" r="9" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="4 2" />
                  <circle cx="22" cy="27" r="3" fill="#ffffff" />
                  <text
                    x="46"
                    y="27"
                    fontSize="16"
                    fontWeight="700"
                    fill="#003388"
                    fontFamily="sans-serif"
                  >
                    {partner.code}
                  </text>
                  <text
                    x="46"
                    y="41"
                    fontSize="8.5"
                    fontWeight="500"
                    fill="#64748b"
                    fontFamily="sans-serif"
                  >
                    INDUSTRIAL
                  </text>
                </svg>
              </div>
              <div className="bg-[#f1f5fb] px-2.5 py-2 text-center border-t border-slate-200/70">
                <div className="text-[11px] font-bold uppercase tracking-wide text-[#003388] truncate">
                  {partner.name}
                </div>
                <div className="text-[10px] text-slate-500 truncate">{partner.sector}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DemoQuoteStrip() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Vui lòng nhập họ và tên.");
      return;
    }
    const cleanPhone = phone.replace(/[\s.-]/g, "");
    if (!/^[0-9+]{9,13}$/.test(cleanPhone)) {
      setError("Vui lòng nhập số điện thoại hợp lệ.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section className="bg-[#0b668f] py-8 sm:py-10 text-white">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="lg:max-w-sm space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide">
              TƯ VẤN & BÁO GIÁ NHANH
            </h2>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
              Để lại thông tin, kỹ sư cơ khí của chúng tôi sẽ gọi lại tư vấn kỹ thuật và báo giá trong 2 giờ.
            </p>
          </div>

          {submitted ? (
            <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[3px] bg-white/15 border border-white/25 px-4 py-3.5">
              <div className="flex items-center gap-2.5 text-sm">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-300" />
                <span>
                  [Bản Demo] Đã mô phỏng đăng ký thành công cho <strong>{name}</strong> ({phone}). Ở bản thật, dữ liệu sẽ gửi thẳng về Email/Zalo xưởng!
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setPhone("");
                  setEmail("");
                }}
                className="self-start sm:self-center shrink-0 rounded-[3px] bg-[#003388] px-4 py-1.5 text-xs font-bold uppercase text-white hover:bg-[#002366]"
              >
                Gửi lại
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex-1 space-y-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Họ và tên *"
                  className="rounded-[2px] bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#003388]"
                  required
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Điện thoại *"
                  className="rounded-[2px] bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#003388]"
                  required
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email (nếu có)"
                  className="rounded-[2px] bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#003388]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#003388] px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#002366] transition-colors shadow-sm"
                >
                  <Send className="h-4 w-4" />
                  <span>ĐĂNG KÝ</span>
                </button>
              </div>
              {error && (
                <div className="flex items-center gap-1.5 text-xs font-medium text-amber-200">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{error}</span>
                </div>
              )}
              <p className="text-[11px] text-white/75">
                * Bản Demo trải nghiệm: Điền thử thông tin để xem quy trình phản hồi khách hàng.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
