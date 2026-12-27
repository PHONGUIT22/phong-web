import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  alternates: {
    canonical: "./",
  },
  title: "Hạc Phong (Nguyễn Hạc Phong) • Systems Engineer & AI Infrastructure",
  description:
    "Official portfolio and entity home of Nguyễn Hạc Phong (Hạc Phong), a Systems & AI Infrastructure Engineer in Ho Chi Minh City (UIT - VNU-HCM, Class of June 2026). Building Phonix v2.1, NostrPulse MCP, UK open-data engines, and Godot 4 WebGL2 projects.",
  keywords: [
    "Hạc Phong",
    "Nguyễn Hạc Phong",
    "Nguyen Hac Phong",
    "Nguyen Hạc Phong",
    "Phong Hạc",
    "PHONGUIT22",
    "KoVN-s",
    "Nguyen Phong",
    "UIT VNU-HCM",
    "Phonix v2.1",
    "G-MMU",
    "Model Context Protocol",
    "MCP",
    "NostrPulse",
    "Cashu eCash",
    "Nostr NIP-61",
    "AI Agents",
    "CheckDamp UK",
    "WaterHardness.uk",
    "CouncilTaxCost.co.uk",
    "Winter Fold",
    "Programmatic SEO",
    "Systems Engineer",
  ],
  authors: [{ name: "Nguyễn Hạc Phong", url: "https://hacphong.com/about" }],
  creator: "Nguyễn Hạc Phong",
  openGraph: {
    title: "Hạc Phong (Nguyễn Hạc Phong) • Systems Engineer & AI Infrastructure",
    description:
      "Official portfolio of Nguyễn Hạc Phong (Hạc Phong): Systems & AI Infrastructure Engineer (UIT - VNU-HCM, June 2026), specializing in Context MMU gateways, MCP payment rails, UK open-data platforms, and Godot 4.",
    url: "https://hacphong.com",
    siteName: "Hạc Phong Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nguyễn Hạc Phong — Systems & AI Infrastructure Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hạc Phong (Nguyễn Hạc Phong) • Systems & AI Infrastructure Engineer",
    description:
      "Official portfolio of Nguyễn Hạc Phong (Hạc Phong): Systems & AI Infrastructure Engineer (UIT - VNU-HCM, June 2026).",
    creator: "@PHONGUIT22",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/avatar.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/avatar.png", sizes: "512x512", type: "image/png" }],
  },
};

export default function PortfolioLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-700 font-sans selection:bg-brand-100 selection:text-brand-900">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
