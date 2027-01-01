'use client';

import { Heart } from 'lucide-react';
import Link from 'next/link';
import { moneyLinks, moreMoneyLinks, ranchLinks, toolLinks } from '@/lib/nav';

export default function Footer() {
  return (
    <footer className="bg-earth-900 text-cream py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid gap-12 mb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-display font-light mb-4 flex items-center gap-2">
              Montana Micro Wedding
              <Heart className="w-5 h-5 text-terracotta" />
            </h3>
            <p className="text-earth-300 leading-relaxed">
              A private 40-acre retreat near Whitefish with onsite lodging and easy access to Glacier National Park.
            </p>
          </div>

          {/* Venue pages */}
          <div>
            <h4 className="text-lg font-medium mb-4 text-cream">Venues and packages</h4>
            <ul className="space-y-0">
              {[...moneyLinks, ...moreMoneyLinks].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-[44px] items-center text-earth-300 hover:text-cream transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Planning */}
          <div>
            <h4 className="text-lg font-medium mb-4 text-cream">Plan the wedding</h4>
            <ul className="space-y-0">
              <li>
                <Link href="/guides" className="inline-flex min-h-[44px] items-center text-earth-300 hover:text-cream transition-colors">Planning guides</Link>
              </li>
              {toolLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-[44px] items-center text-earth-300 hover:text-cream transition-colors">{l.label}</Link>
                </li>
              ))}
              {ranchLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-[44px] items-center text-earth-300 hover:text-cream transition-colors">{l.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/#contact" className="inline-flex min-h-[44px] items-center text-earth-300 hover:text-cream transition-colors">Check availability</Link>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div>
            <h4 className="text-lg font-medium mb-4 text-cream">North Star Ranch</h4>
            <p className="text-earth-300 leading-relaxed">355 Beaver Lake Rd<br />Whitefish, MT 59937<br />(406) 225-7268</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-earth-800 pt-8 text-sm text-earth-300">
          <p>© {new Date().getFullYear()} Montana Micro Wedding. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
