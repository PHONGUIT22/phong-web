"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Building2,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Navigation,
} from "lucide-react";
import { DEMO_BRAND } from "@/data/demo";
import { DemoSectionHeading } from "./DemoSharedBlocks";

export default function DemoContactClient() {
  const [activeLocation, setActiveLocation] = useState<"factory" | "hq">("factory");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [ticketCode, setTicketCode] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s.-]/g, "");

    if (!fullName.trim()) {
      setError("Vui lòng nhập họ và tên.");
      return;
    }
    if (!/^[0-9+]{9,13}$/.test(cleanedPhone)) {
      setError("Vui lòng nhập số điện thoại hợp lệ (9–12 chữ số).");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Vui lòng nhập địa chỉ email hợp lệ.");
      return;
    }

    setError("");
    const code = `LH-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setTicketCode(code);
  };

  return (
    <div className="bg-white py-8 sm:py-12">
      <div className="container mx-auto max-w-6xl px-4 space-y-8">
        {/* Template B Header: Clean dark breadcrumb + centered navy H1 (NO Hero Banner) */}
        <div className="space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 border-b border-slate-200 pb-3"
          >
            <Link href="/demo" className="hover:text-[#003388] transition-colors">
              Trang chủ
            </Link>
            <span>»</span>
            <span className="font-bold text-[#003388]">Liên hệ</span>
          </nav>

          <DemoSectionHeading
            title="LIÊN HỆ"
            as="h1"
            subtitle="Quý khách cần tư vấn kỹ thuật gia công CNC, Laser Fiber hoặc đặt lịch tham quan nhà máy? Vui lòng liên hệ trực tiếp hoặc gửi yêu cầu qua biểu mẫu."
          />
        </div>

        {/* 2-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Legal Info + Styled Interactive Map Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[3px] border border-slate-200 bg-[#f5f5f5] p-6 shadow-[1px_1px_10px_rgba(0,0,0,0.06)] space-y-4">
              <h2 className="text-base sm:text-lg font-bold uppercase text-[#003388] border-b border-slate-200 pb-2.5">
                {DEMO_BRAND.companyFullName}
              </h2>

              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Building2 className="h-4 w-4 shrink-0 text-[#003388] mt-1" />
                  <div>
                    <span className="font-bold text-slate-900">Mã số thuế:</span>{" "}
                    <span className="font-mono">{DEMO_BRAND.mst}</span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#003388] mt-1" />
                  <div>
                    <span className="font-bold text-slate-900">Văn phòng giao dịch:</span>{" "}
                    {DEMO_BRAND.hqAddress}
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#ed3833] mt-1" />
                  <div>
                    <span className="font-bold text-slate-900">Nhà máy sản xuất:</span>{" "}
                    {DEMO_BRAND.factoryAddress}
                  </div>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#ed3833]" />
                  <div>
                    <span className="font-bold text-slate-900">Hotline:</span>{" "}
                    <a
                      href={DEMO_BRAND.hotlineHref}
                      className="font-bold text-[#ed3833] hover:underline"
                    >
                      {DEMO_BRAND.hotlineDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#003388]" />
                  <div>
                    <span className="font-bold text-slate-900">Email:</span>{" "}
                    <a
                      href={`mailto:${DEMO_BRAND.email}`}
                      className="text-[#003388] hover:underline"
                    >
                      {DEMO_BRAND.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#0b668f]" />
                  <div>
                    <span className="font-bold text-slate-900">Giờ làm việc:</span>{" "}
                    {DEMO_BRAND.workingHours}
                  </div>
                </li>
              </ul>
            </div>

            {/* Styled Interactive Industrial Map Card (No broken external iframe) */}
            <div className="overflow-hidden rounded-[3px] border border-slate-200 bg-white shadow-[1px_1px_10px_rgba(0,0,0,0.08)]">
              <div className="flex items-center justify-between bg-[#003388] px-4 py-2.5 text-white">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase">
                  <Navigation className="h-3.5 w-3.5 text-[#ed3833]" />
                  <span>Bản đồ chỉ dẫn vị trí</span>
                </div>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveLocation("factory")}
                    className={`rounded-[2px] px-2 py-0.5 text-[11px] font-bold transition-colors ${
                      activeLocation === "factory"
                        ? "bg-[#ed3833] text-white"
                        : "bg-white/15 text-white/85 hover:bg-white/25"
                    }`}
                  >
                    Nhà máy
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveLocation("hq")}
                    className={`rounded-[2px] px-2 py-0.5 text-[11px] font-bold transition-colors ${
                      activeLocation === "hq"
                        ? "bg-[#ed3833] text-white"
                        : "bg-white/15 text-white/85 hover:bg-white/25"
                    }`}
                  >
                    Văn phòng
                  </button>
                </div>
              </div>

              <div className="relative h-60 bg-[#eef3fa] overflow-hidden">
                <svg viewBox="0 0 500 240" className="h-full w-full" aria-hidden="true">
                  {/* Subtle map grid & industrial corridor */}
                  <rect width="500" height="240" fill="#eef3fa" />
                  <path
                    d="M 0 55 L 500 55 M 0 120 L 500 120 M 0 185 L 500 185 M 90 0 L 90 240 M 220 0 L 220 240 M 360 0 L 360 240"
                    stroke="#d5e0ef"
                    strokeWidth="1.5"
                  />
                  {/* Major Arterial Roads */}
                  <path d="M 0 135 Q 190 125 500 85" stroke="#ffffff" strokeWidth="14" fill="none" />
                  <path d="M 0 135 Q 190 125 500 85" stroke="#cbd5e1" strokeWidth="2" fill="none" />
                  <path d="M 165 0 L 245 240" stroke="#ffffff" strokeWidth="10" fill="none" />
                  <path d="M 165 0 L 245 240" stroke="#cbd5e1" strokeWidth="1.5" fill="none" />

                  {/* Industrial Zone Polygon */}
                  <rect
                    x="110"
                    y="68"
                    width="155"
                    height="92"
                    rx="6"
                    fill="#dbeafe"
                    stroke="#0b668f"
                    strokeDasharray="5 3"
                    strokeWidth="1.5"
                  />
                  <text
                    x="187"
                    y="150"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="#003388"
                    fontFamily="sans-serif"
                  >
                    KCN MẪU
                  </text>

                  {/* HQ Corridor Node */}
                  <circle
                    cx="365"
                    cy="98"
                    r={activeLocation === "hq" ? 11 : 7}
                    fill={activeLocation === "hq" ? "#ed3833" : "#003388"}
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                  <text
                    x="365"
                    y="124"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="#334155"
                    fontFamily="sans-serif"
                  >
                    VP Trung tâm
                  </text>

                  {/* Factory Pin Marker */}
                  <circle
                    cx="187"
                    cy="104"
                    r={activeLocation === "factory" ? 12 : 7}
                    fill={activeLocation === "factory" ? "#ed3833" : "#003388"}
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                </svg>

                {/* Location Info Overlay */}
                <div className="absolute inset-x-3 bottom-3 rounded-[3px] bg-white/95 p-3 shadow-md border border-slate-200 flex items-center justify-between gap-3">
                  <div className="text-xs">
                    <div className="font-bold text-[#003388]">
                      {activeLocation === "factory"
                        ? "Nhà máy sản xuất (Bản đồ minh họa)"
                        : "Văn phòng giao dịch (Bản đồ minh họa)"}
                    </div>
                    <div className="text-slate-600 line-clamp-1">
                      {activeLocation === "factory"
                        ? DEMO_BRAND.factoryAddress
                        : DEMO_BRAND.hqAddress}
                    </div>
                  </div>
                  <a
                    href={DEMO_BRAND.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1 rounded-[2px] bg-[#003388] px-3 py-1.5 text-[11px] font-bold uppercase text-white hover:bg-[#002366]"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7 rounded-[3px] border border-slate-200 bg-white p-6 sm:p-8 shadow-[1px_1px_10px_rgba(0,0,0,0.08)]">
            <div className="border-l-4 border-[#ed3833] pl-3 mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#ed3833]">
                GỬI THÔNG TIN & BẢN VẼ KỸ THUẬT
              </span>
              <h2 className="text-xl sm:text-2xl font-bold uppercase text-[#003388] mt-0.5">
                BIỂU MẪU YÊU CẦU BÁO GIÁ
              </h2>
            </div>

            {ticketCode ? (
              <div className="py-10 text-center space-y-5">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <span className="inline-block rounded-[2px] bg-[#f1f5fb] px-3 py-1 text-xs font-bold text-[#003388]">
                    MÃ TIẾP NHẬN: {ticketCode}
                  </span>
                  <h3 className="text-xl font-bold text-[#003388]">
                    Cảm ơn Quý khách đã gửi yêu cầu liên hệ!
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Đây là thông báo mô phỏng ở <strong>chế độ Demo</strong> cho{" "}
                    <strong>{fullName}</strong> ({phone} • {email}). Khi triển khai chính thức,
                    yêu cầu sẽ được gửi trực tiếp về Email / Zalo của Quý xưởng.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTicketCode(null);
                    setMessage("");
                  }}
                  className="rounded-[3px] bg-[#003388] px-6 py-2.5 text-xs font-bold uppercase text-white hover:bg-[#002366]"
                >
                  Gửi yêu cầu mới
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="rounded-[3px] border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                  <strong>Chế độ Demo:</strong> Toàn bộ địa chỉ, MST, số Hotline trên trang này là dữ liệu mẫu minh họa để chủ xưởng xem trước bố cục web.
                </div>
                {error && (
                  <div className="flex items-center gap-2 rounded-[3px] border border-[#ed3833]/40 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-[#ed3833]">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                      Họ và tên <span className="text-[#ed3833]">*</span>
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nhập họ và tên của bạn"
                      className="w-full rounded-[3px] border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003388] focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                      Điện thoại <span className="text-[#ed3833]">*</span>
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0900 000 000"
                      className="w-full rounded-[3px] border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003388] focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                      Email <span className="text-[#ed3833]">*</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@congty.vn"
                      className="w-full rounded-[3px] border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003388] focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                      Địa chỉ / Công ty
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Tên doanh nghiệp / KCN"
                      className="w-full rounded-[3px] border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003388] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Nội dung cần báo giá
                  </label>
                  <textarea
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ghi rõ tên chi tiết/dịch vụ (Phay CNC, Laser Fiber, Chấn hàn...), loại vật liệu, số lượng và tiến độ dự kiến..."
                    className="w-full rounded-[3px] border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#003388] focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-[3px] bg-[#003388] px-7 py-3 text-xs sm:text-sm font-bold uppercase tracking-wide text-white shadow-sm hover:bg-[#002366] transition-colors"
                  >
                    <Send className="h-4 w-4" />
                    <span>GỬI YÊU CẦU</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
