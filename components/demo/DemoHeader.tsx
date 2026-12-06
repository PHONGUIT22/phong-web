"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Phone,
  Search,
  ChevronDown,
  Menu,
  X,
  Clock,
  Mail,
  ShieldCheck,
  FileSpreadsheet,
} from "lucide-react";
import { DEMO_BRAND, DEMO_SERVICES, DEMO_CATEGORIES } from "@/data/demo";
import { useDemoQuote } from "./DemoQuoteContext";

export default function DemoHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { openQuoteModal } = useDemoQuote();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<"services" | "products" | null>(null);
  const [openDropdown, setOpenDropdown] = useState<"services" | "products" | null>(null);
  const [showDemoNotice, setShowDemoNotice] = useState(true);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    if (q) {
      router.push(`/demo/san-pham?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/demo/san-pham");
    }
  };

  const isHome = pathname === "/demo";
  const isIntro = pathname.startsWith("/demo/gioi-thieu");
  const isServices = pathname.startsWith("/demo/dich-vu");
  const isProducts = pathname.startsWith("/demo/san-pham");
  const isContact = pathname.startsWith("/demo/lien-he");

  return (
    <header className="w-full relative z-40">
      {/* Unmistakable Live Demo Strip for Client Presentations */}
      {showDemoNotice && (
        <div className="bg-slate-900 text-white border-b border-amber-400/40 text-xs">
          <div className="container mx-auto max-w-6xl px-4 py-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 leading-snug">
              <span className="inline-block rounded-[2px] bg-amber-400 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-950 shrink-0">
                WEBSITE DEMO MẪU
              </span>
              <span className="text-slate-200">
                Đây là bản demo giao diện cho <strong>Xưởng Cơ Khí</strong> — Tên công ty mẫu (Minh Phát), MST, Hotline (<strong className="text-amber-300">{DEMO_BRAND.hotlineDisplay}</strong>) & hình ảnh sẽ được thay bằng thông tin thật của Quý xưởng.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowDemoNotice(false)}
              className="shrink-0 text-[11px] font-medium text-slate-300 hover:text-white underline"
            >
              Ẩn thông báo
            </button>
          </div>
        </div>
      )}

      {/* Top Corporate Info Bar */}
      <div className="bg-[#003388] text-white text-xs">
        <div className="container mx-auto max-w-6xl px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-white/90">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-sky-300" />
              <span>{DEMO_BRAND.workingHours}</span>
            </span>
            <a
              href={`mailto:${DEMO_BRAND.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-sky-300" />
              <span>{DEMO_BRAND.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline-flex items-center gap-1.5 text-white/90">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
              <span>Tiêu chuẩn chất lượng {DEMO_BRAND.isoCert}</span>
            </span>
            <button
              type="button"
              onClick={() => openQuoteModal({ mode: "quote" })}
              className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#ed3833] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white hover:bg-[#d62c27] transition-colors"
            >
              <FileSpreadsheet className="h-3 w-3" />
              <span>Báo giá bản vẽ</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="container mx-auto max-w-6xl px-4 h-[74px] flex items-center justify-between gap-4">
          {/* Corporate Logo */}
          <Link href="/demo" className="flex items-center gap-3 shrink-0 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-[3px] bg-[#003388] text-white shadow-sm relative overflow-hidden">
              <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
                <circle
                  cx="18"
                  cy="18"
                  r="13"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2.2"
                  strokeDasharray="4 2.5"
                />
                <circle cx="18" cy="18" r="7.5" fill="#ed3833" />
                <text
                  x="18"
                  y="21"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#ffffff"
                  fontFamily="sans-serif"
                >
                  {DEMO_BRAND.logoCode}
                </text>
              </svg>
            </div>
            <div className="flex flex-col leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-lg font-bold uppercase tracking-tight text-[#003388] group-hover:text-[#0b668f] transition-colors">
                  {DEMO_BRAND.companyShortName}
                </span>
                <span className="rounded-[2px] bg-amber-400 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-slate-950">
                  DEMO
                </span>
              </div>
              <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
                {DEMO_BRAND.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Điều hướng chính">
            <Link
              href="/demo"
              className={`text-[15px] font-medium uppercase tracking-wide transition-colors py-6 ${
                isHome ? "text-[#ed3833] font-bold" : "text-slate-800 hover:text-[#ed3833]"
              }`}
            >
              TRANG CHỦ
            </Link>

            <Link
              href="/demo/gioi-thieu"
              className={`text-[15px] font-medium uppercase tracking-wide transition-colors py-6 ${
                isIntro ? "text-[#ed3833] font-bold" : "text-slate-800 hover:text-[#ed3833]"
              }`}
            >
              GIỚI THIỆU
            </Link>

            {/* Dịch vụ dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("services")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/demo/dich-vu"
                className={`inline-flex items-center gap-1 text-[15px] font-medium uppercase tracking-wide transition-colors py-6 ${
                  isServices ? "text-[#ed3833] font-bold" : "text-slate-800 hover:text-[#ed3833]"
                }`}
              >
                <span>DỊCH VỤ</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </Link>
              {openDropdown === "services" && (
                <div className="absolute left-0 top-full w-64 rounded-[3px] border border-slate-200 bg-white py-1.5 shadow-lg">
                  {DEMO_SERVICES.map((svc) => (
                    <Link
                      key={svc.id}
                      href={`/demo/dich-vu?service=${svc.slug}`}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-[#f1f5fb] hover:text-[#003388] border-b border-slate-100 last:border-b-0 font-medium"
                    >
                      {svc.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Sản phẩm dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("products")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/demo/san-pham"
                className={`inline-flex items-center gap-1 text-[15px] font-medium uppercase tracking-wide transition-colors py-6 ${
                  isProducts ? "text-[#ed3833] font-bold" : "text-slate-800 hover:text-[#ed3833]"
                }`}
              >
                <span>SẢN PHẨM</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </Link>
              {openDropdown === "products" && (
                <div className="absolute left-0 top-full w-64 rounded-[3px] border border-slate-200 bg-white py-1.5 shadow-lg">
                  <Link
                    href="/demo/san-pham"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2.5 text-sm font-bold text-[#003388] hover:bg-[#f1f5fb] border-b border-slate-100"
                  >
                    Tất cả sản phẩm
                  </Link>
                  {DEMO_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/demo/san-pham?category=${cat.slug}`}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-[#f1f5fb] hover:text-[#003388] border-b border-slate-100 last:border-b-0"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/demo#tin-tuc"
              className="text-[15px] font-medium uppercase tracking-wide text-slate-800 hover:text-[#ed3833] transition-colors py-6"
            >
              TIN TỨC
            </Link>

            <Link
              href="/demo/lien-he"
              className={`text-[15px] font-medium uppercase tracking-wide transition-colors py-6 ${
                isContact ? "text-[#ed3833] font-bold" : "text-slate-800 hover:text-[#ed3833]"
              }`}
            >
              LIÊN HỆ
            </Link>
          </nav>

          {/* Right Action Controls: Search + Hotline Pill */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-[#ed3833] hover:bg-[#f1f5fb] transition-colors"
              aria-label="Mở thanh tìm kiếm sản phẩm"
            >
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
            </button>

            <a
              href={DEMO_BRAND.hotlineHref}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border-2 border-[#ed3833] bg-white pr-3.5 pl-1 py-1 hover:bg-red-50/60 transition-colors"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ed3833] text-white">
                <Phone className="h-3.5 w-3.5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                  HOTLINE 24/7
                </span>
                <span className="text-sm font-bold text-[#ed3833]">{DEMO_BRAND.hotlineDisplay}</span>
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden rounded-[3px] border border-slate-200 p-2 text-[#003388] hover:bg-slate-50"
              aria-label="Mở menu di động"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Expanding Search Drawer Bar */}
        {searchOpen && (
          <div className="border-t border-slate-200 bg-[#f1f5fb] py-3 px-4">
            <form
              onSubmit={handleSearchSubmit}
              className="container mx-auto max-w-3xl flex items-center gap-2"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Nhập tên sản phẩm, mã SKU (vd: MP-CNC-01), vật liệu Inox 304..."
                className="flex-1 rounded-[3px] border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#003388] focus:outline-none"
                autoFocus
              />
              <button
                type="submit"
                className="rounded-[3px] bg-[#003388] px-5 py-2 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#002366] transition-colors"
              >
                Tìm kiếm
              </button>
            </form>
          </div>
        )}

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 shadow-md max-h-[80vh] overflow-y-auto">
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm kiếm sản phẩm, mã SKU..."
                className="flex-1 rounded-[3px] border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
              <button
                type="submit"
                className="rounded-[3px] bg-[#003388] px-3.5 py-2 text-xs font-bold uppercase text-white"
              >
                Tìm
              </button>
            </form>

            <div className="divide-y divide-slate-100 text-sm font-medium uppercase">
              <Link
                href="/demo"
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2.5 ${isHome ? "text-[#ed3833] font-bold" : "text-slate-800"}`}
              >
                TRANG CHỦ
              </Link>
              <Link
                href="/demo/gioi-thieu"
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2.5 ${isIntro ? "text-[#ed3833] font-bold" : "text-slate-800"}`}
              >
                GIỚI THIỆU
              </Link>

              <div>
                <div className="flex items-center justify-between py-2.5">
                  <Link
                    href="/demo/dich-vu"
                    onClick={() => setMobileMenuOpen(false)}
                    className={isServices ? "text-[#ed3833] font-bold" : "text-slate-800"}
                  >
                    DỊCH VỤ
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSubmenu((m) => (m === "services" ? null : "services"))
                    }
                    className="p-1 text-slate-500"
                    aria-label="Mở danh mục dịch vụ"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileSubmenu === "services" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
                {mobileSubmenu === "services" && (
                  <div className="pl-3 pb-2 space-y-1.5 normal-case text-slate-600">
                    {DEMO_SERVICES.map((svc) => (
                      <Link
                        key={svc.id}
                        href={`/demo/dich-vu?service=${svc.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1 text-sm hover:text-[#003388]"
                      >
                        • {svc.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between py-2.5">
                  <Link
                    href="/demo/san-pham"
                    onClick={() => setMobileMenuOpen(false)}
                    className={isProducts ? "text-[#ed3833] font-bold" : "text-slate-800"}
                  >
                    SẢN PHẨM
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSubmenu((m) => (m === "products" ? null : "products"))
                    }
                    className="p-1 text-slate-500"
                    aria-label="Mở danh mục sản phẩm"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileSubmenu === "products" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
                {mobileSubmenu === "products" && (
                  <div className="pl-3 pb-2 space-y-1.5 normal-case text-slate-600">
                    {DEMO_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/demo/san-pham?category=${cat.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1 text-sm hover:text-[#003388]"
                      >
                        • {cat.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/demo#tin-tuc"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-slate-800"
              >
                TIN TỨC
              </Link>
              <Link
                href="/demo/lien-he"
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2.5 ${isContact ? "text-[#ed3833] font-bold" : "text-slate-800"}`}
              >
                LIÊN HỆ
              </Link>
            </div>

            <a
              href={DEMO_BRAND.hotlineHref}
              className="flex items-center justify-center gap-2 rounded-[3px] bg-[#ed3833] px-4 py-2.5 text-sm font-bold text-white"
            >
              <Phone className="h-4 w-4" />
              <span>GỌI NGAY: {DEMO_BRAND.hotlineDisplay}</span>
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
