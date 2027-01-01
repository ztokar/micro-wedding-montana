import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { guides, type Guide } from "@/lib/guides";

// The homepage guide library as an accordion (his ask 2026-12-10: "too many sections of guides ... make them
// accordion-style"). Native <details>: every link stays in the HTML for readers and search engines; the groups
// just start closed so the section takes one screen instead of thirty cards.
const GROUPS: { title: string; note: string; slugs: string[] }[] = [
  {
    title: "Venues, lodging and packages",
    note: "Compare venues, prices and what a package really includes.",
    slugs: [
      "whitefish-wedding-venues", "small-wedding-venues-in-montana", "montana-wedding-venues-with-lodging",
      "wedding-venues-near-glacier-national-park", "kalispell-wedding-venues", "flathead-lake-wedding-venues",
      "all-inclusive-micro-wedding-packages-montana", "montana-wedding-venue-cost", "questions-to-ask-a-wedding-venue",
      "airbnb-wedding", "whitefish-montana-micro-wedding",
    ],
  },
  {
    title: "Glacier, elopements and the license",
    note: "Park permits and sites, eloping, and getting legally married in Montana.",
    slugs: [
      "glacier-national-park-micro-wedding", "lake-mcdonald-wedding", "montana-elopement", "montana-elopement-packages",
      "elopement-ideas", "elopement-vs-micro-wedding", "montana-marriage-license", "self-solemnization-montana",
    ],
  },
  {
    title: "Planning the micro wedding",
    note: "What a micro wedding is, the checklist, the weekend, the season and the budget.",
    slugs: [
      "what-is-a-micro-wedding", "montana-micro-wedding-planning-timeline", "montana-micro-wedding-itinerary",
      "best-time-of-year-for-montana-micro-wedding", "montana-micro-wedding-cost", "micro-wedding-ideas",
      "wedding-welcome-bag-ideas", "how-much-does-a-small-wedding-cost", "who-pays-for-a-destination-wedding",
      "outdoor-wedding-rain-plan", "wedding-insurance-montana", "how-to-tell-family-about-a-small-wedding",
    ],
  },
  {
    title: "Whitefish local guides for guests",
    note: "Travel, things to do, dinners and local vendors.",
    slugs: [],
  },
];

function grouped(): { title: string; note: string; items: Guide[] }[] {
  const bySlug = new Map(guides.map((g) => [g.slug, g]));
  const used = new Set<string>();
  const out = GROUPS.map((group) => {
    const items = group.slugs.map((s) => bySlug.get(s)).filter((g): g is Guide => Boolean(g));
    items.forEach((g) => used.add(g.slug));
    return { title: group.title, note: group.note, items };
  });
  // Any guide not named above lands in the local group (category "local") or the planning group, so none is ever dropped.
  for (const g of guides) {
    if (used.has(g.slug)) continue;
    (g.category === "local" ? out[3] : out[2]).items.push(g);
  }
  return out.filter((group) => group.items.length > 0);
}

export default function GuidesSection() {
  const groups = grouped();
  return (
    <section id="guides" className="bg-cream py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 grid gap-8 border-b border-earth-300 pb-10 md:grid-cols-[0.8fr_1.2fr]">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sage-700">Plan With Clear Answers</p>
          <div>
            <h2 className="max-w-3xl text-4xl font-light leading-tight md:text-6xl">Montana micro wedding guides for the decisions that shape the whole trip.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-earth-700">
              {guides.length} guides in four groups. Open the one you need, or browse the{" "}
              <Link href="/guides" className="font-medium text-sage-800 underline decoration-sage-400 underline-offset-4">full guide library</Link>.
            </p>
          </div>
        </div>
        <div className="border-t border-earth-300">
          {groups.map((group) => (
            <details key={group.title} className="group border-b border-earth-300">
              <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block font-display text-2xl font-light leading-tight text-earth-900 md:text-3xl">{group.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-earth-700">{group.note}</span>
                </span>
                <span className="flex shrink-0 items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-sage-700">
                  {group.items.length} guides
                  <ChevronDown aria-hidden="true" className="h-5 w-5 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" />
                </span>
              </summary>
              <ul className="grid gap-x-12 pb-8 pt-1 md:grid-cols-2">
                {group.items.map((guide) => (
                  <li key={guide.slug} className="border-t border-earth-200 first:border-t-0 md:[&:nth-child(2)]:border-t-0">
                    <Link href={`/guides/${guide.slug}`} className="block py-4 hover:text-sage-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-700">
                      <span className="block font-display text-xl leading-snug text-earth-900">{guide.title}</span>
                      <span className="mt-1 block text-sm leading-6 text-earth-800">{guide.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
