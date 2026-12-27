import type { Metadata } from "next";
import { getAllProjects, getProfile } from "@/lib/markdown";
import {
  SITE_URL,
  WEBSITE_ID,
  getAuthorPersonJsonLd,
  getAuthorRef,
  getProjectSchemaItem,
} from "@/lib/entity";
import ProjectsDirectory from "@/components/ProjectsDirectory";
import JsonLd from "@/components/JsonLd";
import { Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "Projects & Systems Catalog • Nguyễn Hạc Phong",
  description:
    "Open-source software, AST context paging gateways (Phonix v2.1), Model Context Protocol implementations (NostrPulse MCP), UK open-data engines, and Godot 4 WebGL2 builds.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects & Systems Catalog • Nguyễn Hạc Phong",
    description:
      "Open-source software, AST context paging gateways, Model Context Protocol implementations, programmatic web engines, and Godot 4 builds.",
    url: `${SITE_URL}/projects`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nguyễn Hạc Phong — Projects & Systems Catalog",
      },
    ],
  },
};

export default function ProjectsPage() {
  const projects = getAllProjects();
  const profile = getProfile();

  const projectsJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/projects/#webpage`,
        url: `${SITE_URL}/projects`,
        isPartOf: { "@id": WEBSITE_ID },
        author: getAuthorRef(),
        name: "Projects & Systems Catalog • Nguyễn Hạc Phong",
        description:
          "Comprehensive directory of open-source architectures, autonomous AI agents, Model Context Protocol servers, organic traffic micro-SaaS engines, and Godot 4 graphics builds.",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((p, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: getProjectSchemaItem(p),
          })),
        },
      },
      getAuthorPersonJsonLd(profile),
    ],
  };

  return (
    <>
      <JsonLd data={projectsJsonLd} />
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-14 space-y-10">
        {/* Editorial Header */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 sm:p-10 shadow-sm space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            <Layers className="h-3.5 w-3.5 text-brand-600" />
            <span>System Catalog</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
            Projects & Engineering Systems
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Comprehensive directory of open-source architectures, autonomous AI agents, Model Context Protocol servers, and organic traffic micro-SaaS engines.
          </p>
        </div>

        {/* Directory with Interactive Filter */}
        <ProjectsDirectory initialProjects={projects} />
      </div>
    </>
  );
}
