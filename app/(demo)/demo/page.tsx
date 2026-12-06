import type { Metadata } from "next";
import DemoHomeClient from "@/components/demo/DemoHomeClient";

export const metadata: Metadata = {
  title: "Trang chủ Demo • Mẫu Website Xưởng Cơ Khí CNC",
};

export default function DemoHomePage() {
  return <DemoHomeClient />;
}
