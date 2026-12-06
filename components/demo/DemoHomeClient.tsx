"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  X,
  Award,
  Clock,
  BadgeDollarSign,
  Building2,
  Users,
  Calendar,
  Tag,
} from "lucide-react";
import {
  DEMO_BRAND,
  DEMO_SERVICES,
  DEMO_CATEGORIES,
  DEMO_WORKSHOP_GALLERY,
  DEMO_WHY_PILLARS,
  DEMO_FAQS,
  DEMO_NEWS,
  DemoNewsArticle,
} from "@/data/demo";
import DemoHeroSlider from "./DemoHeroSlider";
import {
  DemoSectionHeading,
  DemoQuoteStrip,
  DemoPartnersStrip,
} from "./DemoSharedBlocks";
import { useDemoQuote } from "./DemoQuoteContext";

export default function DemoHomeClient() {
  const { openQuoteModal } = useDemoQuote();

  // FAQ state (1st item open by default)
  const [openFaqId, setOpenFaqId] = useState<string>(DEMO_FAQS[0]?.id ?? "");

  // Workshop Mosaic Lightbox state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // News Reader Modal state
  const [selectedArticle, setSelectedArticle] = useState<DemoNewsArticle | null>(null);

  useEffect(() => {
    if (lightboxIndex === null && selectedArticle === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
        setSelectedArticle(null);
      } else if (lightboxIndex !== null) {
        if (e.key === "ArrowLeft") {
          setLightboxIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + DEMO_WORKSHOP_GALLERY.length) % DEMO_WORKSHOP_GALLERY.length
          );
        } else if (e.key === "ArrowRight") {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % DEMO_WORKSHOP_GALLERY.length
          );
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, selectedArticle]);

  const renderPillarIcon = (key: "precision" | "schedule" | "pricing") => {
    if (key === "precision") return <Award className="h-5 w-5" />;
    if (key === "schedule") return <Clock className="h-5 w-5" />;
    return <BadgeDollarSign className="h-5 w-5" />;
  };

  const featuredNews = DEMO_NEWS.slice(0, 2);

  return (
    <div>
      {/* 1. Hero Banner Slider */}
      <DemoHeroSlider />

      {/* 2. Về Chúng Tôi (#f5f5f5 band) */}
      <section className="bg-[#f5f5f5] py-12 sm:py-16">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Workshop Visual */}
            <div className="lg:col-span-6 relative overflow-hidden rounded-[3px] shadow-[1px_1px_10px_rgba(0,0,0,0.1)] bg-[#0f172a] min-h-[280px]">
              <img
                src="/demo/about-workshop.svg"
                alt={`Phân xưởng gia công CNC mẫu ${DEMO_BRAND.companyShortName}`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-transparent p-5 text-white">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="border-r border-white/20 pr-2">
                    <div className="text-lg sm:text-xl font-bold text-[#ed3833]">
                      {DEMO_BRAND.experienceYears}
                    </div>
                    <div className="text-[11px] uppercase tracking-wide text-white/85">
                      Năm kinh nghiệm
                    </div>
                  </div>
                  <div className="border-r border-white/20 pr-2">
                    <div className="text-lg sm:text-xl font-bold text-sky-300">
                      {DEMO_BRAND.factoryArea}
                    </div>
                    <div className="text-[11px] uppercase tracking-wide text-white/85">
                      Diện tích nhà máy
                    </div>
                  </div>
                  <div>
                    <div className="text-lg sm:text-xl font-bold text-white">35+</div>
                    <div className="text-[11px] uppercase tracking-wide text-white/85">
                      Máy CNC & Laser
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Elevated White Card */}
            <div className="lg:col-span-6 bg-white p-6 sm:p-9 rounded-[3px] shadow-[1px_1px_10px_rgba(0,0,0,0.1)] flex flex-col justify-between space-y-5">
              <div className="space-y-3.5">
                <div className="inline-block border-l-4 border-[#ed3833] pl-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#ed3833]">
                    GIỚI THIỆU DOANH NGHIỆP
                  </span>
                  <h2 className="text-2xl font-bold uppercase text-[#003388] mt-0.5">
                    VỀ CHÚNG TÔI
                  </h2>
                </div>

                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed text-justify">
                  <strong>{DEMO_BRAND.companyFullName}</strong> là đơn vị chuyên sâu trong lĩnh
                  vực gia công cơ khí chính xác CNC, cắt Laser Fiber công suất cao và chế tạo kết
                  cấu kim loại tấm công nghiệp tại TP. Hồ Chí Minh và các tỉnh kinh tế trọng điểm
                  phía Nam.
                </p>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed text-justify">
                  Với nhà máy quy mô <strong>{DEMO_BRAND.factoryArea}</strong> cùng
                  hệ thống máy Phay/Tiện CNC Nhật Bản và dây chuyền đo kiểm CMM chuẩn{" "}
                  <strong>{DEMO_BRAND.isoCert}</strong>, chúng tôi cam kết đáp ứng chính xác từng
                  chi tiết máy, đồ gá và vỏ tủ công nghiệp theo đúng tiến độ của đối tác.{" "}
                  <span className="text-xs italic text-slate-500">
                    (Đoạn giới thiệu mẫu — nội dung sẽ được biên tập theo lịch sử & năng lực thật của Quý xưởng).
                  </span>
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/demo/gioi-thieu"
                  className="inline-flex items-center gap-2.5 rounded-[3px] border border-[#003388] bg-[#003388] pr-4 pl-2 py-2 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#002366] transition-colors"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ed3833] text-white">
                    <Building2 className="h-3.5 w-3.5" />
                  </span>
                  <span>HỒ SƠ NĂNG LỰC</span>
                </Link>

                <a
                  href="#khach-hang"
                  className="inline-flex items-center gap-2.5 rounded-[3px] border border-slate-300 bg-white pr-4 pl-2 py-2 text-xs font-bold uppercase tracking-wide text-[#003388] hover:border-[#003388] hover:bg-[#f1f5fb] transition-colors"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ed3833] text-white">
                    <Users className="h-3.5 w-3.5" />
                  </span>
                  <span>KHÁCH HÀNG TIÊU BIỂU</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dịch Vụ Gia Công (#f1f5fb band) */}
      <section className="bg-[#f1f5fb] py-12 sm:py-16">
        <div className="container mx-auto max-w-6xl px-4">
          <DemoSectionHeading
            title="DỊCH VỤ GIA CÔNG"
            subtitle="Quy trình sản xuất khép kín từ tiếp nhận bản vẽ CAD/STEP đến đo kiểm xuất xưởng."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 bg-white border border-slate-200 rounded-[3px] shadow-[1px_1px_10px_rgba(0,0,0,0.08)] divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {DEMO_SERVICES.map((svc) => (
              <div
                key={svc.id}
                className="group p-6 flex flex-col justify-between hover:bg-slate-50/70 transition-colors"
              >
                <div className="space-y-4">
                  <Link
                    href={`/demo/dich-vu?service=${svc.slug}`}
                    className="block overflow-hidden rounded-[2px] border border-slate-200 aspect-[16/10] bg-slate-900"
                  >
                    <img
                      src={svc.image}
                      alt={svc.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase text-[#0b668f]">
                      <span>Dung sai: {svc.tolerance}</span>
                      <span className="text-slate-400">{svc.leadTime}</span>
                    </div>
                    <h3 className="text-lg font-bold uppercase text-[#003388] group-hover:text-[#ed3833] transition-colors">
                      <Link href={`/demo/dich-vu?service=${svc.slug}`}>{svc.name}</Link>
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{svc.shortDesc}</p>
                  </div>
                </div>

                <div className="pt-5">
                  <Link
                    href={`/demo/dich-vu?service=${svc.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#003388] hover:text-[#ed3833] transition-colors"
                  >
                    <span>Xem chi tiết</span>
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#003388] text-white group-hover:bg-[#ed3833] transition-colors">
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Danh Mục Sản Phẩm (Balanced 6-card grid on #ffffff) */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container mx-auto max-w-6xl px-4">
          <DemoSectionHeading
            title="DANH MỤC SẢN PHẨM"
            subtitle="Sản phẩm cơ khí gia công theo yêu cầu bản vẽ kỹ thuật và tiêu chuẩn công nghiệp."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEMO_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/demo/san-pham?category=${cat.slug}`}
                className="group flex flex-col overflow-hidden rounded-[3px] border border-slate-200 bg-white shadow-[1px_1px_10px_rgba(0,0,0,0.08)] hover:border-[#003388]/50 transition-all"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-[#f8fafc] border-b border-slate-100">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 rounded-[2px] bg-[#003388] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm">
                    {cat.tag}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold uppercase text-[#003388] group-hover:text-[#ed3833] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {cat.shortDesc}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#ed3833]">
                    <span>Xem danh mục</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Năng Lực Nhà Xưởng Mosaic (4x2 full-width zero-gap grid + Lightbox) */}
      <section className="bg-[#0a1628] pt-12">
        <div className="container mx-auto max-w-6xl px-4 pb-8 text-center">
          <h2 className="text-[22px] sm:text-[24px] font-bold uppercase tracking-wide text-white">
            NĂNG LỰC NHÀ XƯỞNG & THIẾT BỊ
          </h2>
          <p className="mt-2 text-sm text-slate-300 max-w-2xl mx-auto">
            Hình ảnh minh họa hệ thống máy móc gia công CNC, Laser Fiber và phòng đo kiểm QC (sẽ thay bằng ảnh chụp thực tế tại xưởng Quý khách). Nhấp vào ảnh để phóng to.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {DEMO_WORKSHOP_GALLERY.map((tile, idx) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative aspect-[4/3] w-full overflow-hidden border border-slate-800/70 text-left focus:outline-none"
            >
              <img
                src={tile.image}
                alt={tile.title}
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                <ZoomIn className="h-4 w-4" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 text-white">
                <div className="text-[10px] font-bold uppercase tracking-wider text-sky-300">
                  {tile.category}
                </div>
                <div className="text-xs sm:text-sm font-bold leading-snug mt-0.5 line-clamp-2">
                  {tile.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6. Tại Sao Chọn Chúng Tôi + FAQ Accordion (50/50 split) */}
      <section className="bg-white border-b border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left: Why Choose Us (#ffffff) */}
          <div className="bg-white py-12 sm:py-16 px-4 sm:px-8 lg:px-12 xl:pl-[max(3rem,calc((100vw-72rem)/2+1rem))]">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                CAM KẾT DỊCH VỤ B2B
              </span>
              <h2 className="text-[22px] sm:text-[24px] font-bold uppercase tracking-wide text-[#ed3833] mt-1">
                TẠI SAO CHỌN CHÚNG TÔI
              </h2>
              <div className="mt-2 h-[3px] w-16 bg-[#ed3833]" />
            </div>

            <div className="space-y-6">
              {DEMO_WHY_PILLARS.map((pillar) => (
                <div key={pillar.id} className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#003388] text-white shadow-sm ring-4 ring-[#f1f5fb]">
                    {renderPillarIcon(pillar.iconKey)}
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-[#003388]">{pillar.title}</h3>
                      <span className="rounded-[2px] bg-[#f1f5fb] px-2 py-0.5 text-[11px] font-bold text-[#ed3833]">
                        {pillar.metric}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: FAQ Accordion (#f5f5f5) */}
          <div className="bg-[#f5f5f5] py-12 sm:py-16 px-4 sm:px-8 lg:px-12 xl:pr-[max(3rem,calc((100vw-72rem)/2+1rem))]">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                GIẢI ĐÁP KỸ THUẬT & ĐẶT HÀNG
              </span>
              <h2 className="text-[22px] sm:text-[24px] font-bold uppercase tracking-wide text-[#003388] mt-1">
                CÂU HỎI THƯỜNG GẶP
              </h2>
              <div className="mt-2 h-[3px] w-16 bg-[#003388]" />
            </div>

            <div className="space-y-2.5">
              {DEMO_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-[3px] border border-slate-200 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-bold text-slate-800 hover:text-[#003388] transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#003388] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#ed3833]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 bg-slate-50/60 px-4 py-3 text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Dải CTA Tư Vấn & Báo Giá Nhanh (#0b668f strip) */}
      <DemoQuoteStrip />

      {/* 8. Tin Tức & Dự Án (#ffffff, #tin-tuc) */}
      <section id="tin-tuc" className="bg-white py-12 sm:py-16">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Intro Column */}
            <div className="lg:col-span-4 space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#ed3833]">
                  CẬP NHẬT NHÀ MÁY
                </span>
                <h2 className="text-[22px] sm:text-[24px] font-bold uppercase tracking-wide text-[#003388] mt-1">
                  TIN TỨC & DỰ ÁN
                </h2>
                <div className="mt-2 h-[3px] w-14 bg-[#003388]" />
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Cập nhật công nghệ gia công CNC mới, tiêu chuẩn đo kiểm dung sai GD&T và các dự án
                bàn giao thực tế tại các khu công nghiệp.
              </p>

              <button
                type="button"
                onClick={() => setSelectedArticle(DEMO_NEWS[0])}
                className="inline-flex items-center gap-2 rounded-[3px] border-2 border-[#003388] px-5 py-2 text-xs font-bold uppercase tracking-wide text-[#003388] hover:bg-[#003388] hover:text-white transition-colors"
              >
                <span>XEM THÊM</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Right 2 Shadowed News Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {featuredNews.map((article) => (
                <article
                  key={article.id}
                  onClick={() => setSelectedArticle(article)}
                  className="group cursor-pointer overflow-hidden rounded-[3px] border border-slate-200 bg-white shadow-[1px_1px_10px_rgba(0,0,0,0.1)] hover:border-[#003388]/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute bottom-2.5 left-2.5 rounded-[2px] bg-[#ed3833] px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                        {article.category}
                      </span>
                    </div>

                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center gap-3 text-[11px] text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-[#003388]" />
                          {article.date}
                        </span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>

                      <h3 className="text-base font-bold text-[#003388] group-hover:text-[#ed3833] transition-colors leading-snug">
                        {article.title}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-4 pt-2 border-t border-slate-100">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#003388] group-hover:text-[#ed3833]">
                      <span>Đọc chi tiết</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Khách Hàng Tiêu Biểu (#khach-hang) */}
      <DemoPartnersStrip />

      {/* Workshop Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh nhà xưởng"
        >
          <div
            className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-[3px] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#003388] px-4 py-3 text-white text-xs sm:text-sm">
              <div className="font-bold uppercase tracking-wide">
                {DEMO_WORKSHOP_GALLERY[lightboxIndex].category} •{" "}
                <span className="text-sky-200">
                  {lightboxIndex + 1} / {DEMO_WORKSHOP_GALLERY.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="p-1 text-white/80 hover:text-white"
                aria-label="Đóng lightbox"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] bg-slate-950">
              <img
                src={DEMO_WORKSHOP_GALLERY[lightboxIndex].image}
                alt={DEMO_WORKSHOP_GALLERY[lightboxIndex].title}
                className="h-full w-full object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + DEMO_WORKSHOP_GALLERY.length) %
                      DEMO_WORKSHOP_GALLERY.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-[#ed3833] transition-colors"
                aria-label="Ảnh trước"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % DEMO_WORKSHOP_GALLERY.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-[#ed3833] transition-colors"
                aria-label="Ảnh tiếp theo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 bg-white text-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#003388]">
                  {DEMO_WORKSHOP_GALLERY[lightboxIndex].title}
                </h3>
                <p className="text-xs text-slate-600">
                  {DEMO_WORKSHOP_GALLERY[lightboxIndex].machineSpec}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const title = DEMO_WORKSHOP_GALLERY[lightboxIndex].title;
                  setLightboxIndex(null);
                  openQuoteModal({
                    mode: "quote",
                    initialNote: `Quan tâm năng lực thiết bị: ${title}`,
                  });
                }}
                className="shrink-0 rounded-[3px] bg-[#ed3833] px-4 py-2 text-xs font-bold uppercase text-white hover:bg-[#d62c27]"
              >
                Yêu cầu báo giá
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 p-4"
          onClick={() => setSelectedArticle(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[3px] bg-white shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between bg-[#003388] px-5 py-3.5 text-white">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
                <Tag className="h-4 w-4 text-[#ed3833]" />
                <span>{selectedArticle.category}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="p-1 text-white/80 hover:text-white"
                aria-label="Đóng bài viết"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-8 space-y-5">
              {/* Article Switcher Tabs across all 3 posts */}
              <div className="flex flex-wrap gap-2 pb-3 border-b border-slate-100">
                {DEMO_NEWS.map((post, idx) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => setSelectedArticle(post)}
                    className={`rounded-[2px] px-3 py-1 text-xs font-bold transition-colors ${
                      selectedArticle.id === post.id
                        ? "bg-[#003388] text-white"
                        : "bg-[#f1f5fb] text-[#003388] hover:bg-slate-200"
                    }`}
                  >
                    Bài #{idx + 1}: {post.category}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span>{selectedArticle.date}</span>
                  <span>•</span>
                  <span>{selectedArticle.readTime}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#003388] leading-snug">
                  {selectedArticle.title}
                </h3>
              </div>

              <div className="overflow-hidden rounded-[3px] border border-slate-200 aspect-[16/9] bg-slate-900">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-3.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed text-justify">
                {selectedArticle.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/demo/dich-vu?service=${selectedArticle.relatedServiceSlug}`}
                  onClick={() => setSelectedArticle(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#003388] hover:text-[#ed3833]"
                >
                  <span>Xem dịch vụ liên quan</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedArticle.title;
                    setSelectedArticle(null);
                    openQuoteModal({
                      mode: "quote",
                      initialNote: `Quan tâm tư vấn từ bài viết: ${title}`,
                    });
                  }}
                  className="rounded-[3px] bg-[#ed3833] px-4 py-2 text-xs font-bold uppercase text-white hover:bg-[#d62c27]"
                >
                  Liên hệ báo giá dự án
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
