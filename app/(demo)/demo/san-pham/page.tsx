import React, { Suspense } from "react";
import type { Metadata } from "next";
import { DemoTemplateABanner } from "@/components/demo/DemoSharedBlocks";
import DemoProductsClient from "@/components/demo/DemoProductsClient";

export const metadata: Metadata = {
  title: "Sản phẩm cơ khí chính xác",
  description:
    "Danh mục chi tiết máy CNC, khuôn mẫu đồ gá, gia công kim loại tấm, băng tải và phụ tùng công nghiệp theo yêu cầu.",
};

export default function DemoProductsPage() {
  return (
    <div>
      <DemoTemplateABanner title="SẢN PHẨM" current="Sản phẩm" />
      <Suspense
        fallback={
          <div className="bg-[#f5f5f5] py-16 text-center text-sm text-slate-600">
            Đang tải danh mục sản phẩm...
          </div>
        }
      >
        <DemoProductsClient />
      </Suspense>
    </div>
  );
}
