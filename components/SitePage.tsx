import type { Metadata } from "next";
import UlGuideLayout from "@/components/UlGuideLayout";
import { sitePageMap } from "@/lib/pages";

const BASE = "https://microweddingmontana.com";

export function sitePageMetadata(slug: string): Metadata {
  const page = sitePageMap[slug];
  const url = `${BASE}/${slug}`;
  return {
    title: page.seoTitle,
    description: page.description,
    alternates: { canonical: url },
    openGraph: { title: page.seoTitle, description: page.description, url, siteName: "Montana Micro Wedding", images: [{ url: "/social/home.jpg", width: 1200, height: 630, alt: page.seoTitle }], type: "website" },
    twitter: { card: "summary_large_image", title: page.seoTitle, description: page.description, images: ["/social/home.jpg"] },
  };
}

export default function SitePage({ slug }: { slug: string }) {
  const page = sitePageMap[slug];
  const schema = {
    "@context": "https://schema.org",
    "@type": slug === "about" ? "AboutPage" : "WebPage",
    "@id": `${BASE}/${slug}#webpage`,
    url: `${BASE}/${slug}`,
    name: page.title,
    description: page.description,
    dateModified: "2027-01-01",
    isPartOf: { "@id": `${BASE}/#website` },
    about: { "@id": `${BASE}/#organization` },
    ...(slug === "about" ? { mainEntity: { "@id": `${BASE}/#organization` } } : {}),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <UlGuideLayout guide={page} back={{ href: "/", label: "Montana micro wedding venue" }} />
    </>
  );
}
