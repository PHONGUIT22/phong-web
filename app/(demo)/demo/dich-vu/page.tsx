import React, { Suspense } from "react";
import type { Metadata } from "next";
import { DemoTemplateABanner } from "@/components/demo/DemoSharedBlocks";
import DemoServicesClient from "@/components/demo/DemoServicesClient";

export const metadata: Metadata = {
  title: "Dịch vụ gia công cơ khí",
  description:
    "Dịch vụ gia công CNC 3-4-5 trục, cắt Laser Fiber CNC 6kW, chấn dập thủy lực và hàn kết cấu công nghiệp theo bản vẽ.",
};

export default function DemoServicesPage() {
  return (
    <div>
      <DemoTemplateABanner title="DỊCH VỤ" current="Dịch vụ" />
      <Suspense
        fallback={
          <div className="bg-[#f1f5fb] py-16 text-center text-sm text-slate-600">
            Đang tải thông tin dịch vụ gia công...
          </div>
        }
      >
        <DemoServicesClient />
      </Suspense>
    </div>
  );
}
