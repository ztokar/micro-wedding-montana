import Link from "next/link";
import { moneyLinks, ranchLinks, toolLinks } from "@/lib/nav";

const item = "transition-colors hover:text-earth-200";

export default function SiteHeader() {
  const extra = [
    { href: "/guides", short: "Guides" },
    ...(toolLinks.length ? [{ href: "/tools", short: "Tools" }] : []),
    ...(ranchLinks.length ? [{ href: "/about", short: "About" }] : []),
  ];
  const all = [...moneyLinks.map(({ href, short }) => ({ href, short })), ...extra];
  return (
    <header className="absolute inset-x-0 top-0 z-30 border-b border-white/20 bg-earth-900/30 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3 font-display text-xl font-medium tracking-wide">
          <img src="/brand/logo-mark.png" alt="" className="h-9 w-9 rounded-sm" />
          <span className="hidden sm:inline">Montana Micro Wedding</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 text-xs font-medium uppercase tracking-[0.14em]">
          <ul className="hidden items-center gap-6 xl:flex">
            {all.map((l) => (
              <li key={l.href}><Link href={l.href} className={item}>{l.short}</Link></li>
            ))}
          </ul>
          <Link href="/#contact" className="inline-flex min-h-[44px] items-center border border-white/60 px-4 transition-colors hover:bg-white hover:text-earth-900">
            Inquire
          </Link>
          <details className="site-menu relative xl:hidden">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center px-1 [&::-webkit-details-marker]:hidden">Menu</summary>
            <ul className="absolute right-0 top-full mt-3 w-64 space-y-1 border border-white/20 bg-earth-900 p-3 normal-case tracking-normal shadow-xl">
              {all.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block px-3 py-3 text-base font-normal text-cream hover:bg-earth-800">{l.short}</Link>
                </li>
              ))}
            </ul>
          </details>
        </nav>
      </div>
    </header>
  );
}
