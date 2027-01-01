import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { toolPages } from "@/lib/tools/pages";

const url = "https://microweddingmontana.com/tools";
const title = "Free Montana Wedding Planning Tools | Glacier Sites, Timeline, Rooms and Weather | North Star Ranch";
const description = "Four free planning tools for a small Montana wedding: Glacier National Park ceremony sites, a weekend timeline, a guest room planner and weather by date.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Montana Micro Wedding", images: [{ url: "/social/guides.jpg", width: 1200, height: 630, alt: "Montana wedding planning tools" }], type: "website" },
};

export default function ToolsIndex() {
  return (
    <main className="bg-cream">
      <div className="relative h-[69px] bg-sage-900"><SiteHeader /></div>
      <article className="ul-article">
        <Link className="ul-back" href="/"><span aria-hidden="true">&larr;</span> Montana micro wedding venue</Link>
        <h1>Montana wedding planning tools</h1>
        <div className="ul-prose">
          <p>These four tools answer questions a small Montana wedding raises early: which park sites fit the group, how the weekend runs, who sleeps where and what the weather does on a date. Each one is free, shows its answer on the page and asks for no email.</p>
          <nav className="ul-more ul-more-tools" aria-label="Planning tools">
            <ul>
              {toolPages.map((t) => (
                <li key={t.slug}>
                  <Link href={`/tools/${t.slug}`}>
                    <span><span className="ul-more-t">{t.title}</span><span className="ul-more-d">{t.quickAnswer.split(". ")[0]}.</span></span>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h12M11 5l5 5-5 5" /></svg>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p>We built these for couples planning a wedding at North Star Ranch, our private 40-acre ranch near Whitefish. They work for any small wedding in northwest Montana. See the ranch on our <Link href="/">Montana micro wedding venue</Link> page, or read the <Link href="/guides">planning guides</Link>.</p>
          <p className="ul-call">Questions about your dates? Call North Star Ranch at <a href="tel:+14062257268">(406) 225-7268</a>.</p>
        </div>
      </article>
      <Footer />
    </main>
  );
}
