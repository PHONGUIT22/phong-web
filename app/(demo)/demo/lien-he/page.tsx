import type { Metadata } from "next";
import DemoContactClient from "@/components/demo/DemoContactClient";

export const metadata: Metadata = {
  title: "Liên hệ & Báo giá",
  description:
    "Liên hệ Cơ Khí Chính Xác Bến Thành tại KCN Vĩnh Lộc và Văn phòng Quận 10, TP.HCM để nhận tư vấn và báo giá gia công cơ khí.",
};

export default function DemoContactPage() {
  return <DemoContactClient />;
}
