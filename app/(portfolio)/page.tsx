import Link from "next/link";
import { ArrowRight, Layers, FileText } from "lucide-react";
import HeroBio from "@/components/HeroBio";
import ProjectCard from "@/components/ProjectCard";
import BlogTimeline from "@/components/BlogTimeline";
import NostrCard from "@/components/NostrCard";
import JsonLd from "@/components/JsonLd";
import { getProfile, getFeaturedProjects, getAllPosts } from "@/lib/markdown";
import {
  AUTHOR_ID,
  SITE_URL,
  WEBSITE_ID,
  getAuthorPersonJsonLd,
  getAuthorRef,
  getProjectSchemaItem,
  getWebsiteNode,
} from "@/lib/entity";

export default function HomePage() {
  const profile = getProfile();
  const featuredProjects = getFeaturedProjects();
  const recentPosts = getAllPosts().slice(0, 3);

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      getWebsiteNode(),
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "Hạc Phong (Nguyễn Hạc Phong) • Systems Engineer & AI Infrastructure",
        isPartOf: { "@id": WEBSITE_ID },
        about: getAuthorRef(),
        mainEntity: { "@id": AUTHOR_ID },
        inLanguage: "en-US",
      },
      getAuthorPersonJsonLd(profile),
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#featured-systems`,
        name: "Featured Production Systems",
        itemListElement: featuredProjects.map((p, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: getProjectSchemaItem(p),
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={homeJsonLd} />
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-14 space-y-16 sm:space-y-20">
        {/* 1. Hero Bio Status Card */}
        <HeroBio
          headline={profile.headline}
          subtitle={profile.subtitle}
          status={profile.status}
          location={profile.location}
        />

        {/* 2. Pinned Projects Grid */}
        <section className="space-y-6">
          <div className="flex items-end justify-between border-b border-slate-200/80 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-700">
                <Layers className="h-4 w-4" />
                <span>Selected Work</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 mt-1">
                Featured Engineering
              </h2>
            </div>
            <Link
              href="/projects"
              className="group flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-brand-700 transition-colors"
            >
              <span>View all systems</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* 3. Recent Transmission Logs */}
        <section className="space-y-6">
          <div className="flex items-end justify-between border-b border-slate-200/80 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-700">
                <FileText className="h-4 w-4" />
                <span>Dispatches & Case Studies</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 mt-1">
                Recent Transmission Logs
              </h2>
            </div>
            <Link
              href="/blog"
              className="group flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-brand-700 transition-colors"
            >
              <span>Browse archive</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <BlogTimeline posts={recentPosts} />
        </section>

        {/* 4. Nostr & Lightning Protocol Dispatch Card */}
        <NostrCard />
      </div>
    </>
  );
}
