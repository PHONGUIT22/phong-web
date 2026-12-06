import type { Metadata } from "next";
import DemoContactClient from "@/components/demo/DemoContactClient";

export const metadata: Metadata = {
  title: "Liên hệ & Báo giá (Demo)",
  description:
    "Trang liên hệ mẫu của website xưởng cơ khí CNC (thông tin giả định để trình diễn giao diện).",
};

export default function DemoContactPage() {
  return <DemoContactClient />;
}
