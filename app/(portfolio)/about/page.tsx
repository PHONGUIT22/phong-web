import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Code2,
  ExternalLink,
  GraduationCap,
  MapPin,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { getAllPosts, getAllProjects, getProfile } from "@/lib/markdown";
import {
  AUTHOR_ID,
  SITE_URL,
  WEBSITE_ID,
  getAuthorPersonJsonLd,
  getAuthorRef,
  getProjectSchemaItem,
} from "@/lib/entity";
import JsonLd from "@/components/JsonLd";
import NostrCard from "@/components/NostrCard";

export const metadata: Metadata = {
  title: "About Nguyễn Hạc Phong (Hạc Phong) • Official Entity Profile",
  description:
    "Verified biography, education (UIT - VNU-HCM, graduated June 2026), birth date (November 13, 2004), GitHub identities (@PHONGUIT22, @KoVN-s), and official profiles of Nguyễn Hạc Phong.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Nguyễn Hạc Phong (Hạc Phong) • Official Entity Profile",
    description:
      "Official biography, education (UIT - VNU-HCM, June 2026), verified external profiles, and engineering catalog of Nguyễn Hạc Phong.",
    url: `${SITE_URL}/about`,
    type: "profile",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nguyễn Hạc Phong — Official Entity Profile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Nguyễn Hạc Phong (Hạc Phong) • Official Entity Profile",
    description:
      "Official biography, education (UIT - VNU-HCM, June 2026), and verified profiles of Nguyễn Hạc Phong.",
    creator: "@PHONGUIT22",
    images: ["/og-image.png"],
  },
};

export default function AboutPage() {
  const profile = getProfile();
  const projects = getAllProjects();
  const posts = getAllPosts();

  const verifiedProfiles = [
    {
      label: "GitHub (Primary)",
      handle: "@PHONGUIT22",
      url: profile.links.github,
      note: "Primary open-source & AI infrastructure account (Phonix, NostrPulse MCP).",
    },
    {
      label: "GitHub (Secondary)",
      handle: "@KoVN-s",
      url: profile.links.githubAlt,
      note: "Secondary GitHub profile belonging to the same author (Nguyễn Hạc Phong).",
    },
    {
      label: "LinkedIn",
      handle: "Nguyễn Phong",
      url: profile.links.linkedin,
      note: "Professional profile & engineering background.",
    },
    {
      label: "Hashnode",
      handle: "@phong11112",
      url: profile.links.hashnode,
      note: "Cross-posted systems & AI engineering articles.",
    },
    {
      label: "YouTube",
      handle: "@hacphonghorror",
      url: profile.links.youtube,
      note: "Retro PS1 graphics experiments & Winter Fold devlog Shorts.",
    },
    {
      label: "itch.io",
      handle: "hacphong",
      url: profile.links.itchio,
      note: "Published Godot 4 WebGL2 & Windows indie game builds (Winter Fold).",
    },
    {
      label: "Layers",
      handle: "np798573l7ecnk8fcs",
      url: profile.links.layers,
      note: "UI & interactive engineering showcases.",
    },
    {
      label: "Facebook",
      handle: "phong.nguyen.916206",
      url: profile.links.facebook,
      note: "Personal social profile.",
    },
    {
      label: "Nostr (Primal)",
      handle: profile.nostr.nip05,
      url: profile.links.primal,
      note: "Cryptographically verified NIP-05 identity bound to hacphong.com.",
    },
  ].filter((item): item is typeof item & { url: string } => Boolean(item.url));

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/about/#webpage`,
        url: `${SITE_URL}/about`,
        name: "About Nguyễn Hạc Phong (Hạc Phong) • Official Entity Profile",
        description: profile.bio,
        isPartOf: { "@id": WEBSITE_ID },
        about: getAuthorRef(),
        mainEntity: { "@id": AUTHOR_ID },
        inLanguage: "en-US",
      },
      getAuthorPersonJsonLd(profile),
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/about/#projects`,
        name: "Systems & Projects Created by Nguyễn Hạc Phong",
        itemListElement: projects.map((p, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: getProjectSchemaItem(p),
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/about/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About",
            item: `${SITE_URL}/about`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={aboutJsonLd} />
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14 space-y-10">
        {/* Identity Header */}
        <section className="rounded-3xl border border-slate-200/80 bg-white p-8 sm:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <img
              src="/avatar.png"
              alt="Nguyễn Hạc Phong (Hạc Phong) monogram avatar"
              width={112}
              height={112}
              className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl border border-slate-200 shadow-sm shrink-0 object-cover"
            />
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 border border-brand-200/70 px-3 py-1 text-xs font-medium text-brand-800">
                <UserCheck className="h-3.5 w-3.5 text-brand-600" />
                <span>Official Entity Home • Verified Identity</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
                {profile.name}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 font-medium">
                {profile.title} • Also known as{" "}
                <span className="text-slate-900">{profile.alias}</span>
              </p>
            </div>
          </div>
        </section>

        {/* Quick Facts Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
              <Calendar className="h-3.5 w-3.5 text-brand-600" />
              <span>Date of Birth</span>
            </div>
            <p className="text-sm font-semibold text-slate-900">
              November 13, 2004
            </p>
            <p className="text-xs font-mono text-slate-500">13/11/2004</p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
              <MapPin className="h-3.5 w-3.5 text-brand-600" />
              <span>Base</span>
            </div>
            <p className="text-sm font-semibold text-slate-900">
              {profile.location}
            </p>
            <p className="text-xs text-slate-500">Nationality: Vietnam</p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
              <GraduationCap className="h-3.5 w-3.5 text-brand-600" />
              <span>Education</span>
            </div>
            <a
              href={profile.education?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-slate-900 hover:text-brand-700 transition-colors inline-flex items-center gap-1"
            >
              <span>UIT – VNU-HCM</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <p className="text-xs text-slate-500">
              {profile.education?.graduationLabel ?? "Graduated June 2026"}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
              <Code2 className="h-3.5 w-3.5 text-brand-600" />
              <span>GitHub Handles</span>
            </div>
            <p className="text-sm font-semibold text-slate-900 font-mono">
              @PHONGUIT22
            </p>
            <p className="text-xs font-mono text-slate-500">
              Also: @KoVN-s (same author)
            </p>
          </div>
        </section>

        {/* Canonical Biography */}
        <section className="rounded-3xl border border-slate-200/80 bg-white p-8 sm:p-10 shadow-sm space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-slate-900">
            Biography
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">
            {profile.bio}
          </p>
          <p className="text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
            <strong className="text-slate-900">Tóm tắt (VI):</strong> Nguyễn Hạc
            Phong (Hạc Phong, sinh ngày 13/11/2004) là kỹ sư hệ thống, hạ tầng AI
            và dữ liệu tại TP. Hồ Chí Minh, tốt nghiệp Trường Đại học Công nghệ
            Thông tin – ĐHQG TP.HCM (UIT) vào tháng 6/2026. Anh phát triển các hệ
            thống gateway định tuyến ngữ cảnh AI (Phonix v2.1), giao thức thanh
            toán/tín nhiệm cho AI Agent qua MCP (NostrPulse MCP), nền tảng dữ
            liệu mở UK (CheckDamp UK, WaterHardness.uk, CouncilTaxCost.co.uk) và
            dự án đồ họa retro Godot 4 WebGL2 (Winter Fold: The Black Bell).
          </p>
          <div className="flex flex-wrap gap-3 pt-2 text-xs text-slate-500 font-mono">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
              Degree: {profile.education?.degree}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
              Graduation: June 2026
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
              Email: {profile.links.email}
            </span>
          </div>
        </section>

        {/* Verified External Profiles */}
        <section className="rounded-3xl border border-slate-200/80 bg-white p-8 sm:p-10 shadow-sm space-y-6">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-700">
              <ShieldCheck className="h-4 w-4" />
              <span>Entity Reconciliation</span>
            </div>
            <h2 className="font-serif text-2xl font-semibold text-slate-900">
              Verified Official Profiles
            </h2>
            <p className="text-sm text-slate-600">
              All external profiles below belong to the same individual (Nguyễn
              Hạc Phong), including both GitHub handles{" "}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                @PHONGUIT22
              </code>{" "}
              and{" "}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                @KoVN-s
              </code>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {verifiedProfiles.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer me"
                className="group flex items-start justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 hover:bg-white hover:border-slate-300 hover:shadow-sm transition-all"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900 group-hover:text-brand-700 transition-colors">
                      {item.label}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {item.handle}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.note}
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-brand-600 shrink-0 mt-0.5" />
              </a>
            ))}
          </div>
        </section>

        {/* Authored Systems & Publications */}
        <section className="rounded-3xl border border-slate-200/80 bg-white p-8 sm:p-10 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-slate-900">
                Selected Systems & Works
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Production platforms, open-source repositories, and published
                technical case studies.
              </p>
            </div>
            <Link
              href="/projects"
              className="text-xs font-semibold text-brand-700 hover:underline inline-flex items-center gap-1"
            >
              <span>Full catalog ({projects.length})</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-mono uppercase tracking-wider text-slate-400">
                  <th className="pb-2.5 pr-4">Project</th>
                  <th className="pb-2.5 pr-4">Category</th>
                  <th className="pb-2.5 pr-4">Status</th>
                  <th className="pb-2.5 text-right">Link</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => {
                  const target = p.demo || p.github;
                  return (
                    <tr
                      key={p.id}
                      className="border-b border-slate-100 last:border-0"
                    >
                      <td className="py-3 pr-4">
                        <p className="font-semibold text-slate-900">{p.name}</p>
                        <p className="text-xs text-slate-500">{p.tagline}</p>
                      </td>
                      <td className="py-3 pr-4 text-xs font-medium text-slate-700 whitespace-nowrap">
                        {p.category}
                      </td>
                      <td className="py-3 pr-4 text-[11px] font-mono text-slate-500 whitespace-nowrap">
                        {p.status}
                      </td>
                      <td className="py-3 text-right whitespace-nowrap">
                        {target && (
                          <a
                            href={target}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline"
                          >
                            <span>Visit</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 font-mono">
                Recent Technical Case Studies
              </h3>
              <Link
                href="/blog"
                className="text-xs font-semibold text-brand-700 hover:underline"
              >
                All logs ({posts.length})
              </Link>
            </div>
            <ul className="space-y-1.5 text-sm">
              {posts.slice(0, 4).map((post) => (
                <li
                  key={post.slug}
                  className="flex items-baseline justify-between gap-4"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-slate-700 hover:text-brand-700 hover:underline truncate"
                  >
                    {post.title}
                  </Link>
                  <span className="text-xs font-mono text-slate-400 shrink-0">
                    {post.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cryptographic Ownership Proof */}
        <NostrCard />
      </div>
    </>
  );
}
