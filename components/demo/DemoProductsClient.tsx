"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import {
  Search,
  PhoneCall,
  FileText,
  X,
  Eye,
  ShoppingCart,
  SlidersHorizontal,
  RotateCcw,
  CheckCircle2,
  Layers,
} from "lucide-react";
import {
  DEMO_BRAND,
  DEMO_CATEGORIES,
  DEMO_PRODUCTS,
  DemoProduct,
} from "@/data/demo";
import { useDemoQuote } from "./DemoQuoteContext";

type SortMode = "default" | "name-asc" | "featured";

export default function DemoProductsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { openQuoteModal } = useDemoQuote();

  const urlCategory = searchParams.get("category") || "all";
  const urlQuery = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState<string>(urlCategory);
  const [keyword, setKeyword] = useState<string>(urlQuery);
  const [sortBy, setSortBy] = useState<SortMode>("default");
  const [quickViewProduct, setQuickViewProduct] = useState<DemoProduct | null>(null);

  useEffect(() => {
    setSelectedCategory(urlCategory);
  }, [urlCategory]);

  useEffect(() => {
    setKeyword(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuickViewProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quickViewProduct]);

  const updateUrl = (nextCategory: string, nextQuery: string) => {
    const params = new URLSearchParams();
    if (nextCategory && nextCategory !== "all") {
      params.set("category", nextCategory);
    }
    if (nextQuery.trim()) {
      params.set("q", nextQuery.trim());
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    updateUrl(slug, keyword);
  };

  const handleKeywordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUrl(selectedCategory, keyword);
  };

  const handleResetFilters = () => {
    setSelectedCategory("all");
    setKeyword("");
    setSortBy("default");
    router.replace(pathname, { scroll: false });
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: DEMO_PRODUCTS.length };
    for (const cat of DEMO_CATEGORIES) {
      counts[cat.slug] = DEMO_PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const list = DEMO_PRODUCTS.filter((prod) => {
      const matchesCategory =
        selectedCategory === "all" || prod.categorySlug === selectedCategory;
      const matchesQuery =
        !q ||
        prod.name.toLowerCase().includes(q) ||
        prod.sku.toLowerCase().includes(q) ||
        prod.material.toLowerCase().includes(q) ||
        prod.categoryName.toLowerCase().includes(q) ||
        prod.shortSpec.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name, "vi"));
    }
    if (sortBy === "featured") {
      return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [selectedCategory, keyword, sortBy]);

  const activeCategoryObj = DEMO_CATEGORIES.find((c) => c.slug === selectedCategory);
  const hasActiveFilter = selectedCategory !== "all" || keyword.trim().length > 0;

  return (
    <div className="bg-[#f5f5f5] py-10 sm:py-14">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col lg:flex-row gap-7 items-start">
          {/* Left WooCommerce-style Sidebar (lg:w-1/4) */}
          <aside className="w-full lg:w-1/4 space-y-6 shrink-0">
            {/* Search Box Widget */}
            <div className="rounded-[3px] border border-slate-200 bg-white shadow-[1px_1px_10px_rgba(0,0,0,0.06)] overflow-hidden">
              <div className="bg-[#003388] px-4 py-3 text-xs font-bold uppercase tracking-wide text-white flex items-center gap-2">
                <Search className="h-4 w-4 text-[#ed3833]" />
                <span>TÌM KIẾM SẢN PHẨM</span>
              </div>
              <form onSubmit={handleKeywordSubmit} className="p-4 space-y-2.5">
                <div className="relative">
                  <input
                    type="text"
                    value={keyword}
                    onChange={(e) => {
                      const val = e.target.value;
                      setKeyword(val);
                      if (!val.trim()) updateUrl(selectedCategory, "");
                    }}
                    placeholder="Tên, SKU, vật liệu..."
                    className="w-full rounded-[3px] border border-slate-300 pr-9 pl-3 py-2 text-sm text-slate-900 focus:border-[#003388] focus:outline-none"
                  />
                  {keyword && (
                    <button
                      type="button"
                      onClick={() => {
                        setKeyword("");
                        updateUrl(selectedCategory, "");
                      }}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                      aria-label="Xóa từ khóa"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full rounded-[3px] bg-[#003388] py-2 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#002366] transition-colors"
                >
                  Tìm kiếm
                </button>
              </form>
            </div>

            {/* Category Filter Widget */}
            <div className="rounded-[3px] border border-slate-200 bg-white shadow-[1px_1px_10px_rgba(0,0,0,0.06)] overflow-hidden">
              <div className="bg-[#003388] px-4 py-3 text-xs font-bold uppercase tracking-wide text-white flex items-center gap-2">
                <Layers className="h-4 w-4 text-sky-300" />
                <span>DANH MỤC SẢN PHẨM</span>
              </div>
              <ul className="divide-y divide-slate-100 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategoryChange("all")}
                    className={`flex w-full items-center justify-between px-4 py-2.5 text-left transition-colors ${
                      selectedCategory === "all"
                        ? "bg-[#f1f5fb] font-bold text-[#ed3833]"
                        : "text-slate-700 hover:bg-slate-50 hover:text-[#003388]"
                    }`}
                  >
                    <span>Tất cả sản phẩm</span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
                      {categoryCounts.all}
                    </span>
                  </button>
                </li>
                {DEMO_CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat.slug;
                  return (
                    <li key={cat.id}>
                      <button
                        type="button"
                        onClick={() => handleCategoryChange(cat.slug)}
                        className={`flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left transition-colors ${
                          isActive
                            ? "bg-[#f1f5fb] font-bold text-[#ed3833]"
                            : "text-slate-700 hover:bg-slate-50 hover:text-[#003388]"
                        }`}
                      >
                        <span className="truncate">{cat.name}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                            isActive
                              ? "bg-[#ed3833] text-white"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {categoryCounts[cat.slug] ?? 0}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Quick Support / Hotline Sidebar Widget */}
            <div className="rounded-[3px] border border-[#003388]/20 bg-white shadow-[1px_1px_10px_rgba(0,0,0,0.06)] overflow-hidden">
              <div className="bg-[#0b668f] px-4 py-3 text-xs font-bold uppercase tracking-wide text-white">
                HỖ TRỢ KỸ THUẬT & BÁO GIÁ
              </div>
              <div className="p-4 space-y-3 text-sm">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Chưa tìm thấy đúng quy cách? Gửi bản vẽ CAD/STEP hoặc mẫu thực tế để kỹ sư gia công theo yêu cầu.
                </p>
                <a
                  href={DEMO_BRAND.hotlineHref}
                  className="flex items-center gap-2.5 rounded-[3px] border border-[#ed3833]/30 bg-red-50/70 p-2.5 text-[#ed3833] hover:bg-red-50 transition-colors"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ed3833] text-white">
                    <PhoneCall className="h-4 w-4" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[10px] font-bold uppercase text-slate-500">
                      Hotline tư vấn
                    </div>
                    <div className="text-sm font-bold">{DEMO_BRAND.hotlineDisplay}</div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => openQuoteModal({ mode: "quote" })}
                  className="flex w-full items-center justify-center gap-2 rounded-[3px] bg-[#003388] py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#002366] transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  <span>Yêu cầu báo giá bản vẽ</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Right Product Grid (lg:w-3/4) */}
          <div className="w-full lg:w-3/4 space-y-5">
            {/* Top Toolbar */}
            <div className="rounded-[3px] border border-slate-200 bg-white px-4 py-3.5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-700">
                <span>
                  Hiển thị <strong className="text-[#003388]">{filteredProducts.length}</strong> /{" "}
                  {DEMO_PRODUCTS.length} sản phẩm
                </span>

                {activeCategoryObj && (
                  <span className="inline-flex items-center gap-1 rounded-[2px] bg-[#f1f5fb] border border-[#003388]/20 px-2.5 py-0.5 text-xs font-bold text-[#003388]">
                    <span>Danh mục: {activeCategoryObj.name}</span>
                    <button
                      type="button"
                      onClick={() => handleCategoryChange("all")}
                      className="text-slate-500 hover:text-[#ed3833]"
                      aria-label="Xóa bộ lọc danh mục"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}

                {keyword.trim() && (
                  <span className="inline-flex items-center gap-1 rounded-[2px] bg-red-50 border border-[#ed3833]/25 px-2.5 py-0.5 text-xs font-bold text-[#ed3833]">
                    <span>Từ khóa: &ldquo;{keyword.trim()}&rdquo;</span>
                    <button
                      type="button"
                      onClick={() => {
                        setKeyword("");
                        updateUrl(selectedCategory, "");
                      }}
                      className="hover:text-slate-900"
                      aria-label="Xóa từ khóa tìm kiếm"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}

                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#ed3833] underline"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Đặt lại</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <SlidersHorizontal className="h-4 w-4 text-slate-500" />
                <label htmlFor="demo-product-sort" className="text-xs font-medium text-slate-600">
                  Sắp xếp:
                </label>
                <select
                  id="demo-product-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  className="rounded-[3px] border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-[#003388] focus:outline-none"
                >
                  <option value="default">Mặc định</option>
                  <option value="name-asc">Tên A - Z</option>
                  <option value="featured">Sản phẩm nổi bật</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="rounded-[3px] border border-slate-200 bg-white p-10 text-center shadow-sm space-y-4">
                <p className="text-base font-bold text-[#003388]">
                  Không tìm thấy sản phẩm phù hợp với điều kiện lọc hiện tại.
                </p>
                <p className="text-sm text-slate-600">
                  Quý khách có thể đặt lại bộ lọc hoặc gửi bản vẽ gia công theo yêu cầu riêng.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="rounded-[3px] bg-[#003388] px-5 py-2 text-xs font-bold uppercase text-white hover:bg-[#002366]"
                  >
                    Xem tất cả sản phẩm
                  </button>
                  <button
                    type="button"
                    onClick={() => openQuoteModal({ mode: "quote" })}
                    className="rounded-[3px] bg-[#ed3833] px-5 py-2 text-xs font-bold uppercase text-white hover:bg-[#d62c27]"
                  >
                    Gửi bản vẽ báo giá
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-[3px] border border-slate-200 bg-white shadow-[1px_1px_10px_rgba(0,0,0,0.08)] hover:border-[#003388]/50 transition-all"
                  >
                    {/* Optional Corner Ribbon */}
                    {product.ribbon && (
                      <div className="absolute top-3 right-0 z-10 bg-[#ed3833] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm rounded-l-[2px]">
                        {product.ribbon}
                      </div>
                    )}

                    <div>
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#f8fafc] border-b border-slate-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      <div className="p-4 space-y-2">
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span className="rounded-[2px] bg-[#f1f5fb] px-2 py-0.5 font-bold text-[#003388] truncate">
                            {product.categoryName}
                          </span>
                          <span className="font-mono font-bold text-slate-400 shrink-0">
                            {product.sku}
                          </span>
                        </div>

                        <h3 className="text-sm sm:text-[15px] font-bold text-[#003388] group-hover:text-[#ed3833] transition-colors leading-snug min-h-[2.6rem]">
                          {product.name}
                        </h3>

                        <div className="text-xs text-slate-600 space-y-1 pt-1 border-t border-slate-100">
                          <div className="truncate">
                            <span className="font-medium text-slate-500">Vật liệu:</span>{" "}
                            {product.material}
                          </div>
                          <div className="truncate">
                            <span className="font-medium text-slate-500">Thông số:</span>{" "}
                            {product.shortSpec}
                          </div>
                          <div className="pt-1 flex items-center justify-between">
                            <span className="text-[11px] text-slate-500">
                              Tiến độ: {product.leadTime}
                            </span>
                            <span className="text-xs font-bold text-[#ed3833]">
                              {product.priceDisplay}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 px-4 pb-4 pt-1">
                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(product)}
                        className="inline-flex items-center justify-center gap-1 rounded-[2px] border border-slate-300 bg-white py-2 text-xs font-bold uppercase text-slate-700 hover:border-[#003388] hover:text-[#003388] transition-colors"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Xem chi tiết</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openQuoteModal({ product, mode: "order" })}
                        className="inline-flex items-center justify-center gap-1 rounded-[2px] bg-[#003388] py-2 text-xs font-bold uppercase text-white hover:bg-[#002366] transition-colors"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" />
                        <span>ĐẶT HÀNG</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Quick-View Specification Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 p-4"
          onClick={() => setQuickViewProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-label={quickViewProduct.name}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[3px] bg-white shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between bg-[#003388] px-5 py-3.5 text-white">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
                <span>CHI TIẾT KỸ THUẬT SẢN PHẨM • {quickViewProduct.sku}</span>
              </div>
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                className="p-1 text-white/80 hover:text-white"
                aria-label="Đóng chi tiết sản phẩm"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-5 rounded-[3px] border border-slate-200 bg-[#f8fafc] overflow-hidden aspect-[4/3]">
                  <img
                    src={quickViewProduct.image}
                    alt={quickViewProduct.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="md:col-span-7 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-[2px] bg-[#f1f5fb] px-2.5 py-1 text-xs font-bold text-[#003388]">
                      {quickViewProduct.categoryName}
                    </span>
                    <span className="font-mono text-xs text-slate-500">
                      SKU: {quickViewProduct.sku}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#003388] leading-snug">
                    {quickViewProduct.name}
                  </h3>

                  <div className="text-sm font-bold text-[#ed3833]">
                    Đơn giá: {quickViewProduct.priceDisplay}
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {quickViewProduct.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                    <div className="rounded-[2px] bg-[#f5f5f5] p-2.5">
                      <span className="text-slate-500 block">Dung sai chuẩn:</span>
                      <strong className="text-[#003388]">{quickViewProduct.tolerance}</strong>
                    </div>
                    <div className="rounded-[2px] bg-[#f5f5f5] p-2.5">
                      <span className="text-slate-500 block">Hoàn thiện bề mặt:</span>
                      <strong className="text-[#003388]">{quickViewProduct.surfaceFinish}</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Specs Table */}
              <div className="overflow-hidden rounded-[3px] border border-slate-200">
                <div className="bg-[#f1f5fb] px-4 py-2 text-xs font-bold uppercase text-[#003388] border-b border-slate-200">
                  Bảng thông số gia công
                </div>
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-slate-200">
                    {quickViewProduct.specs.map((spec, sIdx) => (
                      <tr key={sIdx} className="bg-white">
                        <td className="py-2.5 px-4 font-semibold text-slate-700 w-2/5 bg-slate-50">
                          {spec.label}
                        </td>
                        <td className="py-2.5 px-4 text-slate-800">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Applications */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase text-[#003388]">Ứng dụng phổ biến</h4>
                <ul className="space-y-1.5 text-sm text-slate-700">
                  {quickViewProduct.applications.map((app, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Bar */}
              <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setQuickViewProduct(null)}
                  className="rounded-[3px] border border-slate-300 px-4 py-2 text-xs font-bold uppercase text-slate-700 hover:bg-slate-50"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = quickViewProduct;
                    setQuickViewProduct(null);
                    openQuoteModal({ product: target, mode: "order" });
                  }}
                  className="inline-flex items-center gap-2 rounded-[3px] bg-[#ed3833] px-5 py-2.5 text-xs font-bold uppercase text-white hover:bg-[#d62c27]"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>ĐẶT HÀNG / BÁO GIÁ NGAY</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
