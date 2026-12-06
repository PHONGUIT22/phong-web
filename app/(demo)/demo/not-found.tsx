import Link from "next/link";
import { ArrowLeft, Wrench } from "lucide-react";

export default function DemoNotFound() {
  return (
    <div className="bg-[#f5f5f5] py-20 px-4">
      <div className="mx-auto max-w-lg rounded-[3px] border border-slate-200 bg-white p-8 sm:p-12 text-center shadow-[1px_1px_10px_rgba(0,0,0,0.08)] space-y-5">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f1f5fb] text-[#003388]">
          <Wrench className="h-7 w-7" />
        </div>
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-[#ed3833]">
            Lỗi 404 • Không tìm thấy trang
          </div>
          <h1 className="text-2xl font-bold uppercase text-[#003388]">
            Trang không tồn tại
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Đường dẫn quý khách yêu cầu hiện không khả dụng hoặc đã được chuyển sang mục khác.
          </p>
        </div>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/demo"
            className="inline-flex items-center gap-2 rounded-[3px] bg-[#003388] px-5 py-2.5 text-xs font-bold uppercase text-white hover:bg-[#002366] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Về trang chủ</span>
          </Link>
          <Link
            href="/demo/san-pham"
            className="inline-flex items-center gap-2 rounded-[3px] border border-[#003388] px-5 py-2.5 text-xs font-bold uppercase text-[#003388] hover:bg-[#f1f5fb] transition-colors"
          >
            <span>Xem sản phẩm</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
