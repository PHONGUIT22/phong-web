"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Ruler,
  Clock,
  Layers,
  FileText,
} from "lucide-react";
import { DEMO_SERVICES } from "@/data/demo";
import { DemoQuoteStrip } from "./DemoSharedBlocks";
import { useDemoQuote } from "./DemoQuoteContext";

export default function DemoServicesClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { openQuoteModal } = useDemoQuote();

  const urlSlug = searchParams.get("service");
  const validDefault =
    DEMO_SERVICES.find((s) => s.slug === urlSlug)?.slug ?? DEMO_SERVICES[0].slug;

  const [activeSlug, setActiveSlug] = useState<string>(validDefault);

  useEffect(() => {
    if (urlSlug && DEMO_SERVICES.some((s) => s.slug === urlSlug)) {
      setActiveSlug(urlSlug);
    }
  }, [urlSlug]);

  const handleSelectService = (slug: string) => {
    setActiveSlug(slug);
    router.replace(`${pathname}?service=${slug}`, { scroll: false });
  };

  const activeService =
    DEMO_SERVICES.find((s) => s.slug === activeSlug) ?? DEMO_SERVICES[0];

  return (
    <div>
      {/* Top 3-Column Service Selector Band (#f1f5fb) */}
      <section className="bg-[#f1f5fb] py-10 sm:py-14 border-b border-slate-200">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEMO_SERVICES.map((svc) => {
              const isSelected = svc.slug === activeService.slug;
              return (
                <div
                  key={svc.id}
                  className={`flex flex-col justify-between rounded-[3px] bg-white p-5 transition-all shadow-[1px_1px_10px_rgba(0,0,0,0.08)] border-2 ${
                    isSelected
                      ? "border-[#003388] ring-2 ring-[#003388]/15"
                      : "border-transparent hover:border-slate-300"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="relative overflow-hidden rounded-[2px] aspect-[16/10] bg-slate-900 border border-slate-200">
                      <img
                        src={svc.image}
                        alt={svc.name}
                        className="h-full w-full object-cover"
                      />
                      {isSelected && (
                        <span className="absolute top-2.5 left-2.5 rounded-[2px] bg-[#ed3833] px-2.5 py-0.5 text-[10px] font-bold uppercase text-white shadow-sm">
                          Đang xem chi tiết
                        </span>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <div className="text-[11px] font-bold uppercase text-[#0b668f]">
                        Dung sai: {svc.tolerance}
                      </div>
                      <h2 className="text-lg font-bold uppercase text-[#003388]">
                        {svc.name}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">{svc.shortDesc}</p>
                    </div>
                  </div>

                  <div className="pt-5">
                    <button
                      type="button"
                      onClick={() => handleSelectService(svc.slug)}
                      className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide transition-colors ${
                        isSelected
                          ? "text-[#ed3833]"
                          : "text-[#003388] hover:text-[#ed3833]"
                      }`}
                    >
                      <span>Xem chi tiết</span>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-white transition-colors ${
                          isSelected ? "bg-[#ed3833]" : "bg-[#003388]"
                        }`}
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technical Deep-Dive Panel (#ffffff) */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container mx-auto max-w-6xl px-4 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Technical Visual + Key Metrics */}
            <div className="lg:col-span-5 space-y-4">
              <div className="overflow-hidden rounded-[3px] border border-slate-200 bg-slate-900 shadow-[1px_1px_10px_rgba(0,0,0,0.1)] aspect-[16/11]">
                <img
                  src={activeService.image}
                  alt={activeService.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <div className="flex items-center gap-3 rounded-[3px] border border-slate-200 bg-[#f5f5f5] p-3.5">
                  <Ruler className="h-5 w-5 shrink-0 text-[#ed3833]" />
                  <div className="text-xs">
                    <span className="text-slate-500 block">Dung sai kỹ thuật</span>
                    <strong className="text-sm text-[#003388]">{activeService.tolerance}</strong>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-[3px] border border-slate-200 bg-[#f5f5f5] p-3.5">
                  <Layers className="h-5 w-5 shrink-0 text-[#003388]" />
                  <div className="text-xs">
                    <span className="text-slate-500 block">Phạm vi gia công</span>
                    <strong className="text-sm text-[#003388]">{activeService.workRange}</strong>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-[3px] border border-slate-200 bg-[#f5f5f5] p-3.5">
                  <Clock className="h-5 w-5 shrink-0 text-[#0b668f]" />
                  <div className="text-xs">
                    <span className="text-slate-500 block">Tiến độ giao hàng tiêu chuẩn</span>
                    <strong className="text-sm text-[#003388]">{activeService.leadTime}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Deep-Dive Specs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="inline-block rounded-[2px] bg-[#f1f5fb] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#003388]">
                  THÔNG SỐ KỸ THUẬT CHI TIẾT
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold uppercase text-[#003388]">
                  {activeService.name}
                </h2>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed text-justify">
                  {activeService.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {/* Supported Materials */}
                <div className="rounded-[3px] border border-slate-200 bg-[#f8fafc] p-5 space-y-3">
                  <h3 className="text-sm font-bold uppercase text-[#003388] border-b border-slate-200 pb-2">
                    Vật liệu gia công hỗ trợ
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {activeService.materials.map((mat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#ed3833] mt-0.5" />
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Equipment & Applications */}
                <div className="rounded-[3px] border border-slate-200 bg-[#f8fafc] p-5 space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold uppercase text-[#003388] border-b border-slate-200 pb-2 flex items-center gap-1.5">
                      <Cpu className="h-4 w-4 text-[#0b668f]" />
                      <span>Thiết bị triển khai</span>
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                      {activeService.equipment.map((eq, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#003388]" />
                          <span>{eq}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-200">
                    <h4 className="text-xs font-bold uppercase text-[#ed3833]">
                      Ứng dụng tiêu biểu
                    </h4>
                    <ul className="space-y-1 text-xs text-slate-600">
                      {activeService.applications.map((app, idx) => (
                        <li key={idx}>• {app}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openQuoteModal({
                      serviceName: activeService.name,
                      mode: "quote",
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-[3px] bg-[#ed3833] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wide text-white shadow-sm hover:bg-[#d62c27] transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  <span>Yêu cầu báo giá dịch vụ này</span>
                </button>
                <Link
                  href="/demo/san-pham"
                  className="inline-flex items-center gap-2 rounded-[3px] border border-[#003388] px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-wide text-[#003388] hover:bg-[#f1f5fb] transition-colors"
                >
                  <span>Xem sản phẩm mẫu</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* 5-Step Fabrication Process */}
          <div className="rounded-[3px] border border-slate-200 bg-[#f5f5f5] p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#ed3833]">
                TIÊU CHUẨN VẬN HÀNH ISO 9001:2015
              </span>
              <h3 className="text-xl sm:text-2xl font-bold uppercase text-[#003388]">
                QUY TRÌNH GIA CÔNG 5 BƯỚC
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {activeService.workflowSteps.map((stepObj) => (
                <div
                  key={stepObj.step}
                  className="rounded-[3px] border border-slate-200 bg-white p-4 shadow-sm flex flex-col justify-between space-y-2"
                >
                  <div>
                    <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#003388] text-xs font-bold text-white">
                      {stepObj.step}
                    </div>
                    <h4 className="mt-2.5 text-sm font-bold text-[#003388] leading-snug">
                      {stepObj.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {stepObj.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Inline Quote Strip */}
      <DemoQuoteStrip />
    </div>
  );
}
