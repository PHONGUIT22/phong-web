import type { Metadata } from "next";
import DemoHomeClient from "@/components/demo/DemoHomeClient";

export const metadata: Metadata = {
  title: "Trang chủ • Cơ Khí Chính Xác Bến Thành",
};

export default function DemoHomePage() {
  return <DemoHomeClient />;
}
