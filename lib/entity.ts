import { Profile, Project } from "@/types";

export const SITE_URL = "https://hacphong.com";
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const AUTHOR_ID = `${SITE_URL}/#author`;
export const AVATAR_URL = `${SITE_URL}/avatar.png`;
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

export function getAuthorRef() {
  return { "@id": AUTHOR_ID };
}

export function getWebsiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "Hạc Phong (Nguyễn Hạc Phong) Engineering Portfolio",
    description:
      "Official entity home, engineering portfolio, and technical dispatches of Nguyễn Hạc Phong — Full-Stack Systems & AI Infrastructure Engineer.",
    inLanguage: "en-US",
    publisher: getAuthorRef(),
  };
}

export function getAuthorSameAs(profile: Profile): string[] {
  const candidates = [
    profile.links.github,
    profile.links.githubAlt,
    profile.links.linkedin,
    profile.links.facebook,
    profile.links.layers,
    profile.links.hashnode,
    profile.links.youtube,
    profile.links.itchio,
    profile.links.primal,
  ];
  return Array.from(new Set(candidates.filter((u): u is string => Boolean(u))));
}

export function getAuthorPersonJsonLd(profile: Profile) {
  const school =
    profile.education?.school ??
    "University of Information Technology (UIT) - VNU-HCM";
  const schoolUrl = profile.education?.url ?? "https://www.uit.edu.vn";
  const degree =
    profile.education?.degree ?? "Computer Science / Software Engineering";
  const graduationDate = profile.education?.graduationDate ?? "2026-06";
  const graduationLabel =
    profile.education?.graduationLabel ?? "Graduated June 2026";

  return {
    "@type": "Person",
    "@id": AUTHOR_ID,
    name: profile.name,
    givenName: "Phong",
    familyName: "Nguyễn Hạc",
    alternateName: [
      "Hạc Phong",
      "Nguyen Hac Phong",
      "Nguyen Hạc Phong",
      "Phong Hạc",
      "Nguyen Phong",
      "PHONGUIT22",
      "KoVN-s",
    ],
    birthDate: profile.birthDate ?? "2004-11-13",
    nationality: {
      "@type": "Country",
      name: "Vietnam",
    },
    homeLocation: {
      "@type": "Place",
      name: profile.location,
    },
    jobTitle: profile.title,
    description: profile.bio,
    url: SITE_URL,
    mainEntityOfPage: `${SITE_URL}/about`,
    image: {
      "@type": "ImageObject",
      url: AVATAR_URL,
      width: 512,
      height: 512,
      caption: `${profile.name} (${profile.alias})`,
    },
    email: `mailto:${profile.links.email}`,
    sameAs: getAuthorSameAs(profile),
    alumniOf: {
      "@type": "EducationalOrganization",
      name: school,
      alternateName: "UIT",
      url: schoolUrl,
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: `${degree} (${graduationLabel})`,
      credentialCategory: "degree",
      dateCreated: graduationDate,
      recognizedBy: {
        "@type": "EducationalOrganization",
        name: school,
        alternateName: "UIT",
        url: schoolUrl,
      },
    },
    knowsAbout: [
      "AI Infrastructure",
      "Model Context Protocol",
      "AST Context Paging",
      "Z3 Theorem Prover",
      "Cashu Chaumian eCash",
      "Nostr Protocol",
      "Open Data Engineering",
      "Programmatic SEO",
      "Next.js",
      "TypeScript",
      "Python",
      "Godot Engine",
      "WebGL2",
    ],
  };
}

export function getProjectSchemaItem(p: Project) {
  const author = getAuthorRef();
  const url = p.demo || p.github || `${SITE_URL}/projects`;

  if (p.github) {
    return {
      "@type": "SoftwareSourceCode",
      name: p.name,
      description: p.description,
      url,
      codeRepository: p.github,
      programmingLanguage: p.tech,
      author,
      creator: author,
    };
  }

  if (p.category === "Game / Graphics") {
    return {
      "@type": "VideoGame",
      name: p.name,
      description: p.description,
      url,
      gamePlatform: ["Web Browser (WebGL2)", "Windows"],
      applicationCategory: "Game",
      operatingSystem: "All",
      author,
      creator: author,
    };
  }

  return {
    "@type": "WebApplication",
    name: p.name,
    description: p.description,
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author,
    creator: author,
  };
}
