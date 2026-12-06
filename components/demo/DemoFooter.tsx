"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Building2, ChevronRight } from "lucide-react";
import { DEMO_BRAND, DEMO_SERVICES, DEMO_CATEGORIES } from "@/data/demo";
import { useDemoQuote } from "./DemoQuoteContext";

export default function DemoFooter() {
  const { openQuoteModal } = useDemoQuote();

  return (
    <footer className="bg-[#003388] text-white border-t-4 border-[#ed3833]">
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Company Legal Info */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-white border-b border-white/20 pb-2.5">
              {DEMO_BRAND.companyFullName}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-white/85 leading-relaxed">
              <li className="flex items-start gap-2">
                <Building2 className="h-4 w-4 shrink-0 text-sky-300 mt-0.5" />
                <span>
                  <strong className="text-white">MST:</strong> {DEMO_BRAND.mst}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-sky-300 mt-0.5" />
                <span>
                  <strong className="text-white">Văn phòng:</strong> {DEMO_BRAND.hqAddress}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#ed3833] mt-0.5" />
                <span>
                  <strong className="text-white">Nhà máy:</strong> {DEMO_BRAND.factoryAddress}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-sky-300" />
                <span>
                  <strong className="text-white">Hotline:</strong>{" "}
                  <a href={DEMO_BRAND.hotlineHref} className="font-bold text-amber-300 hover:underline">
                    {DEMO_BRAND.hotlineDisplay}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-sky-300" />
                <a href={`mailto:${DEMO_BRAND.email}`} className="hover:text-white hover:underline">
                  {DEMO_BRAND.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-sky-300" />
                <span>{DEMO_BRAND.workingHours}</span>
              </li>
            </ul>
          </div>

          {/* Column 2: Services */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-white border-b border-white/20 pb-2.5">
              DỊCH VỤ GIA CÔNG
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px] text-white/85">
              {DEMO_SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/demo/dich-vu?service=${svc.slug}`}
                    className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-0.5 transition-all"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#ed3833]" />
                    <span>{svc.name}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => openQuoteModal({ mode: "quote" })}
                  className="inline-flex items-center justify-center rounded-[2px] bg-[#ed3833] px-4 py-2 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#d62c27] transition-colors"
                >
                  Gửi bản vẽ báo giá
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-white border-b border-white/20 pb-2.5">
              DANH MỤC SẢN PHẨM
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px] text-white/85">
              {DEMO_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/demo/san-pham?category=${cat.slug}`}
                    className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-0.5 transition-all"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-sky-300" />
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick Links & Commitments */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-white border-b border-white/20 pb-2.5">
              LIÊN KẾT NHANH
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px] text-white/85">
              <li>
                <Link href="/demo" className="inline-flex items-center gap-1.5 hover:text-white">
                  <ChevronRight className="h-3.5 w-3.5 text-sky-300" />
                  <span>Trang chủ</span>
                </Link>
              </li>
              <li>
                <Link href="/demo/gioi-thieu" className="inline-flex items-center gap-1.5 hover:text-white">
                  <ChevronRight className="h-3.5 w-3.5 text-sky-300" />
                  <span>Giới thiệu & Hồ sơ năng lực</span>
                </Link>
              </li>
              <li>
                <Link href="/demo/san-pham" className="inline-flex items-center gap-1.5 hover:text-white">
                  <ChevronRight className="h-3.5 w-3.5 text-sky-300" />
                  <span>Danh mục sản phẩm CNC</span>
                </Link>
              </li>
              <li>
                <Link href="/demo#tin-tuc" className="inline-flex items-center gap-1.5 hover:text-white">
                  <ChevronRight className="h-3.5 w-3.5 text-sky-300" />
                  <span>Tin tức & Dự án triển khai</span>
                </Link>
              </li>
              <li>
                <Link href="/demo/lien-he" className="inline-flex items-center gap-1.5 hover:text-white">
                  <ChevronRight className="h-3.5 w-3.5 text-sky-300" />
                  <span>Liên hệ tư vấn</span>
                </Link>
              </li>
            </ul>

            <div className="mt-4 rounded-[3px] border border-white/15 bg-[#002b75] p-3 text-xs text-white/85 space-y-1">
              <div className="font-bold text-white uppercase">Chứng nhận chất lượng</div>
              <div>Quản lý chất lượng: {DEMO_BRAND.isoCert}</div>
              <div>Cung cấp đầy đủ chứng chỉ CO/CQ & VAT</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#002b75] border-t border-white/10 py-4 text-xs text-white/80">
        <div className="container mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {DEMO_BRAND.companyFullName}.
          </p>
          <p className="rounded-[2px] bg-amber-400/20 border border-amber-300/40 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
            BẢN DEMO GIAO DIỆN MẪU • DỮ LIỆU GIẢ ĐỊNH ĐỂ TRÌNH DIỄN
          </p>
        </div>
      </div>
    </footer>
  );
}
