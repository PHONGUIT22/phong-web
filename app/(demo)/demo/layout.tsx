import type { Metadata } from "next";
import { DemoQuoteProvider } from "@/components/demo/DemoQuoteContext";
import DemoHeader from "@/components/demo/DemoHeader";
import DemoFooter from "@/components/demo/DemoFooter";
import DemoFloatingWidgets from "@/components/demo/DemoFloatingWidgets";
import DemoQuoteModal from "@/components/demo/DemoQuoteModal";
import DemoWelcomeModal from "@/components/demo/DemoWelcomeModal";

export const metadata: Metadata = {
  title: {
    default: "Mẫu Website Xưởng Cơ Khí CNC (Demo) • Cơ Khí Minh Phát",
    template: "%s • Demo Website Cơ Khí",
  },
  description:
    "Bản demo giao diện website B2B giới thiệu xưởng gia công cơ khí chính xác CNC, cắt Laser Fiber và kim loại tấm (thông tin giả định để trình diễn).",
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='12' fill='%23003388'/><circle cx='50' cy='50' r='28' fill='none' stroke='%23ffffff' stroke-width='6' stroke-dasharray='10 6'/><circle cx='50' cy='50' r='14' fill='%23ed3833'/></svg>",
  },
};

export default function DemoLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <DemoQuoteProvider>
      <div
        className="flex min-h-screen flex-col bg-white text-[#333333] font-roboto selection:bg-[#003388]/15 selection:text-[#003388]"
        style={{ fontFamily: "var(--font-roboto), sans-serif" }}
      >
        <DemoHeader />
        <main className="flex-1">{children}</main>
        <DemoFooter />
        <DemoFloatingWidgets />
        <DemoQuoteModal />
        <DemoWelcomeModal />
      </div>
    </DemoQuoteProvider>
  );
}
