"use client";

import React, { useState, useEffect } from "react";
import { X, Plus, Minus, CheckCircle2, PhoneCall, FileText, AlertCircle } from "lucide-react";
import { DEMO_BRAND } from "@/data/demo";
import { useDemoQuote } from "./DemoQuoteContext";

export default function DemoQuoteModal() {
  const { isOpen, options, closeQuoteModal } = useDemoQuote();

  const [quantity, setQuantity] = useState(1);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setError("");
      setSubmittedRef(null);
      setNote(
        options.initialNote ||
          (options.serviceName ? `Yêu cầu tư vấn & báo giá dịch vụ: ${options.serviceName}` : "")
      );
    }
  }, [isOpen, options]);

  if (!isOpen) return null;

  const isProductOrder = Boolean(options.product);
  const modalTitle = isProductOrder
    ? "ĐẶT HÀNG & YÊU CẦU BÁO GIÁ SẢN PHẨM"
    : "YÊU CẦU BÁO GIÁ GIA CÔNG / BẢN VẼ";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[\s.-]/g, "");

    if (!trimmedName) {
      setError("Vui lòng nhập họ và tên người liên hệ.");
      return;
    }
    if (!/^[0-9+]{9,13}$/.test(cleanedPhone)) {
      setError("Vui lòng nhập số điện thoại hợp lệ (9–12 chữ số).");
      return;
    }

    setError("");
    const ticket = `BG-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(ticket);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-[2px]"
      onClick={closeQuoteModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-quote-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-[3px] bg-white shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Navy Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between bg-[#003388] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-[#ed3833]" />
            <h3 id="demo-quote-modal-title" className="text-base sm:text-lg font-bold uppercase tracking-wide">
              {modalTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={closeQuoteModal}
            className="rounded-[3px] p-1 text-white/80 hover:bg-white/15 hover:text-white transition-colors"
            aria-label="Đóng cửa sổ"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {submittedRef ? (
            <div className="py-6 text-center space-y-5">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div className="space-y-2">
                <span className="inline-block rounded-[3px] bg-[#f1f5fb] px-3 py-1 text-xs font-bold text-[#003388]">
                  MÃ YÊU CẦU: {submittedRef}
                </span>
                <h4 className="text-xl font-bold text-[#003388]">
                  Đã tiếp nhận yêu cầu báo giá thành công!
                </h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Cảm ơn Quý khách <strong>{fullName}</strong>. Đây là màn hình mô phỏng ở{" "}
                  <strong>chế độ Demo</strong> — khi bàn giao website chính thức, thông tin cùng số{" "}
                  <strong className="text-[#ed3833]">{phone}</strong> sẽ được gửi thẳng về Email &
                  Zalo của chủ xưởng.
                </p>
              </div>

              {options.product && (
                <div className="mx-auto max-w-md rounded-[3px] border border-slate-200 bg-[#f5f5f5] p-3 text-left text-xs text-slate-700 space-y-1">
                  <div>
                    <span className="font-semibold">Sản phẩm:</span> {options.product.name} ({options.product.sku})
                  </div>
                  <div>
                    <span className="font-semibold">Số lượng dự kiến:</span> {quantity} bộ / chi tiết
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="rounded-[3px] border border-[#003388] px-5 py-2 text-xs font-bold uppercase text-[#003388] hover:bg-[#f1f5fb] transition-colors"
                >
                  Gửi thêm yêu cầu
                </button>
                <button
                  type="button"
                  onClick={closeQuoteModal}
                  className="rounded-[3px] bg-[#003388] px-6 py-2 text-xs font-bold uppercase text-white hover:bg-[#002366] transition-colors"
                >
                  Đóng cửa sổ
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Product Summary Table when ordered */}
              {options.product && (
                <div className="overflow-hidden rounded-[3px] border border-slate-200">
                  <div className="bg-[#f1f5fb] px-4 py-2 text-xs font-bold uppercase text-[#003388] border-b border-slate-200">
                    Thông tin sản phẩm đã chọn
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                        <tr>
                          <th className="py-2.5 px-3 font-semibold">Sản phẩm</th>
                          <th className="py-2.5 px-3 font-semibold">Mã SKU</th>
                          <th className="py-2.5 px-3 font-semibold">Số lượng</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Đơn giá</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-white">
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={options.product.image}
                                alt={options.product.name}
                                className="h-12 w-14 shrink-0 rounded-[2px] border border-slate-200 object-cover bg-slate-50"
                              />
                              <div>
                                <div className="font-bold text-slate-900 text-xs sm:text-sm">
                                  {options.product.name}
                                </div>
                                <div className="text-[11px] text-slate-500">
                                  Vật liệu: {options.product.material}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3 font-mono text-xs text-slate-700 whitespace-nowrap">
                            {options.product.sku}
                          </td>
                          <td className="py-3 px-3">
                            <div className="inline-flex items-center border border-slate-300 rounded-[3px]">
                              <button
                                type="button"
                                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                className="px-2 py-1 text-slate-600 hover:bg-slate-100"
                                aria-label="Giảm số lượng"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-9 text-center text-xs font-bold text-slate-900">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQuantity((q) => q + 1)}
                                className="px-2 py-1 text-slate-600 hover:bg-slate-100"
                                aria-label="Tăng số lượng"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                          <td className="py-3 px-3 text-right text-xs font-bold text-[#ed3833] whitespace-nowrap">
                            {options.product.priceDisplay}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Service highlight when opened from service card */}
              {!options.product && options.serviceName && (
                <div className="rounded-[3px] border-l-4 border-[#003388] bg-[#f1f5fb] px-4 py-3 text-sm text-slate-800">
                  Dịch vụ quan tâm: <strong className="text-[#003388]">{options.serviceName}</strong>
                </div>
              )}

              <div className="rounded-[3px] border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs text-amber-900">
                <strong>Chế độ Demo:</strong> Biểu mẫu chỉ mô phỏng trải nghiệm đặt hàng / báo giá của khách hàng (không lưu hay gửi dữ liệu thật).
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
                    placeholder="Nguyễn Văn A"
                    className="w-full rounded-[3px] border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#003388] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Số điện thoại <span className="text-[#ed3833]">*</span>
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0900 000 000"
                    className="w-full rounded-[3px] border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#003388] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Email nhận báo giá
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="muahang@congty.vn"
                    className="w-full rounded-[3px] border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#003388] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Công ty / Địa chỉ giao hàng
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="KCN Sóng Thần / Bình Dương"
                    className="w-full rounded-[3px] border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#003388] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Nội dung / Yêu cầu kỹ thuật & vật liệu
                </label>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Mô tả vật liệu (Inox 304, Nhôm 6061, Thép SS400...), dung sai, số lượng hoặc tiến độ cần hàng..."
                  className="w-full rounded-[3px] border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#003388] focus:outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <a
                  href={DEMO_BRAND.hotlineHref}
                  className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#ed3833]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ed3833] text-white">
                    <PhoneCall className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    Tư vấn gấp: <strong className="text-[#ed3833]">{DEMO_BRAND.hotlineDisplay}</strong>
                  </span>
                </a>

                <div className="flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={closeQuoteModal}
                    className="rounded-[3px] border border-slate-300 px-4 py-2.5 text-xs font-bold uppercase text-slate-600 hover:bg-slate-50"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="rounded-[3px] bg-[#003388] px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-white shadow-sm hover:bg-[#002366] transition-colors"
                  >
                    {isProductOrder ? "GỬI ĐƠN ĐẶT HÀNG" : "GỬI YÊU CẦU BÁO GIÁ"}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
