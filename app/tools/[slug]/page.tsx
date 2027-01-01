import type { Metadata } from "next";
import { notFound } from "next/navigation";
import UlGuideLayout from "@/components/UlGuideLayout";
import GlacierSpots from "@/components/tools/GlacierSpots";
import RunSheet from "@/components/tools/RunSheet";
import RoomPlanner from "@/components/tools/RoomPlanner";
import DateCard from "@/components/tools/DateCard";
import { toolPageMap, toolPages } from "@/lib/tools/pages";

const BASE = "https://microweddingmontana.com";
const TOOLS: Record<string, React.ReactNode> = {
  "glacier-wedding-location-finder": <GlacierSpots />,
  "wedding-weekend-timeline-builder": <RunSheet />,
  "wedding-guest-room-planner": <RoomPlanner />,
  "whitefish-wedding-weather-by-date": <DateCard />,
};

export function generateStaticParams() {
  return toolPages.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = toolPageMap[slug];
  if (!page) return {};
  const url = `${BASE}/tools/${slug}`;
  return {
    title: page.seoTitle,
    description: page.description,
    alternates: { canonical: url },
    openGraph: { title: page.seoTitle, description: page.description, url, siteName: "Montana Micro Wedding", images: [{ url: "/social/guides.jpg", width: 1200, height: 630, alt: page.title }], type: "website" },
    twitter: { card: "summary_large_image", title: page.seoTitle, description: page.description, images: ["/social/guides.jpg"] },
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = toolPageMap[slug];
  if (!page) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${BASE}/tools/${slug}#app`,
    name: page.title,
    url: `${BASE}/tools/${slug}`,
    description: page.description,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": `${BASE}/#organization` },
    isPartOf: { "@id": `${BASE}/#website` },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <UlGuideLayout guide={page} back={{ href: "/tools", label: "Wedding planning tools" }} tool={TOOLS[slug]} />
    </>
  );
}
