import type { ReactNode } from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { renderRichText } from "@/components/GuideLayout";
import type { Guide } from "@/lib/guides";
import { guideMap } from "@/lib/guides";

// The Unfair Links article layout (house style section 6, set 2026-12-02): back link, H1, banner card,
// one text column, the closing call line. No contents box, no FAQ block, no source list, no photo breaks.

// "**Name** rest of the item": bold only on a list item's name.
function richItem(text: string, key: string): ReactNode[] {
  const m = text.match(/^\*\*([^*]+)\*\*\s*(.*)$/);
  if (!m) return renderRichText(text, key);
  const sep = /^[,.;:]/.test(m[2]) ? "" : " ";
  return [<strong key={`${key}-b`}>{m[1]}</strong>, sep, ...renderRichText(m[2], key)];
}

type Back = { href: string; label: string };

export default function UlGuideLayout({ guide, back, tool, children }: { guide: Guide; back?: Back; tool?: ReactNode; children?: ReactNode }) {
  const b = back ?? { href: "/guides", label: "Montana micro wedding guides" };
  const related = guide.related.map((slug) => guideMap[slug]).filter(Boolean);
  return (
    <main className="bg-cream">
      {/* The site header is white text over a photo; on this light layout it sits on a dark band of its own height. */}
      <div className="relative h-[69px] bg-sage-900">
        <SiteHeader />
      </div>
      <article className="ul-article">
        <Link className="ul-back" href={b.href}><span aria-hidden="true">&larr;</span> {b.label}</Link>
        <h1>{guide.title}</h1>
{!tool && (
        <figure className="ul-cover">
          <div className="ul-cover-t" aria-hidden="true">
            <span className="r" />
            <p className="k">{guide.eyebrow}</p>
            <p className="ct" data-t={guide.title} />
            <p className="b">North Star Ranch, Whitefish, Montana</p>
          </div>
          <img src={guide.hero} alt={guide.heroAlt} width={800} height={800} fetchPriority="high" decoding="async" />
        </figure>
        )}
        <div className="ul-prose">
          {guide.quickAnswer && <p>{renderRichText(guide.quickAnswer, "lead")}</p>}
          {tool}
          {guide.sections.map((section) => (
            <section key={section.id} id={section.id} className="ul-sec">
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((p) => <p key={p.slice(0, 40)}>{renderRichText(p, p.slice(0, 24))}</p>)}
              {section.bullets && (
                <ul>{section.bullets.map((b) => <li key={b.slice(0, 40)}>{richItem(b, b.slice(0, 24))}</li>)}</ul>
              )}
              {section.steps && (
                <ol>{section.steps.map((s) => <li key={s.slice(0, 40)}>{richItem(s, s.slice(0, 24))}</li>)}</ol>
              )}
              {section.table && (
                <div className="ul-tw">
                  <table className="ul-table">
                    <thead>
                      <tr className="h">{section.table.headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row.join("|").slice(0, 60)}>
                          {row.map((cell, i) => (
                            <td key={i} data-l={i > 0 ? section.table!.headers[i] : undefined}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.figure && (
                <figure className="ul-fig">
                  <picture>
                    {section.figure.mobileSrc && <source media="(max-width: 640px)" srcSet={section.figure.mobileSrc} />}
                    <img src={section.figure.src} alt={section.figure.alt} width={section.figure.width} height={section.figure.height} loading="lazy" decoding="async" />
                  </picture>
                </figure>
              )}
              {section.more?.paragraphs.map((p) => <p key={p.slice(0, 40)}>{renderRichText(p, p.slice(0, 24))}</p>)}
            </section>
          ))}
          {children}
          {related.length > 0 && (
            <nav className="ul-more" aria-label="Keep planning">
              <p className="ul-more-k">Keep planning</p>
              <ul>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/guides/${r.slug}`}><span>{r.title}</span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h12M11 5l5 5-5 5" /></svg></Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {(!back || tool) ? (
            <p className="ul-call">
              Written by North Star Ranch near Whitefish, Montana. Read <Link href="/about">about North Star Ranch</Link> or call <a href="tel:+14062257268">(406) 225-7268</a>.
            </p>
          ) : (
            <p className="ul-call">
              Questions about your dates? Call North Star Ranch at <a href="tel:+14062257268">(406) 225-7268</a>.
            </p>
          )}
        </div>
      </article>
      <Footer />
    </main>
  );
}
