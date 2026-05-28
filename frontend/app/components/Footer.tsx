'use client';

import Link from 'next/link';
import { Instagram, Facebook, Youtube, Send } from 'lucide-react';

const DISCOVER = [
  { href: '/attractions', label: 'Tarixiy joylar' },
  { href: '/events', label: 'Tadbirlar' },
  { href: '/map', label: 'Xarita' },
];

const PLAN = [
  { href: '/stay', label: 'Mehmonxonalar' },
  { href: '/stay', label: 'Restoranlar' },
  { href: '/stay', label: 'Tur paketlari' },
  { href: '/contact', label: 'Aloqa' },
];

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 sm:pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
        <div>
          <Link
            href="/"
            className="inline-block font-display font-bold text-3xl tracking-[0.2em] mb-5"
          >
            QOQON
          </Link>
          <p className="text-white/70 leading-relaxed text-sm max-w-xs">
            Qo'qon shahar hokimligining rasmiy turizm portali. Buyuk Ipak yo'li
            shahriga sayohatingiz uchun ishonchli hamroh.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[
              { Icon: Instagram, href: '#', label: 'Instagram' },
              { Icon: Facebook, href: '#', label: 'Facebook' },
              { Icon: Youtube, href: '#', label: 'YouTube' },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-10 h-10 grid place-items-center rounded-full border border-white/20 hover:bg-secondary-container hover:text-primary hover:border-secondary-container transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold text-secondary-container mb-5 text-sm uppercase tracking-widest">
            Discover
          </h4>
          <ul className="space-y-3">
            {DISCOVER.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="text-white/80 hover:text-secondary-container transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-secondary-container mb-5 text-sm uppercase tracking-widest">
            Plan
          </h4>
          <ul className="space-y-3">
            {PLAN.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="text-white/80 hover:text-secondary-container transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-secondary-container mb-5 text-sm uppercase tracking-widest">
            Newsletter
          </h4>
          <p className="text-white/70 text-sm mb-4">
            Yangi marshrutlar va tadbirlar haqida birinchi bo'lib bilib oling.
          </p>
          <form
            className="flex items-center gap-2 p-1.5 rounded-full bg-white/10 border border-white/20"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="Email manzilingiz"
              className="flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Obuna bo'lish"
              className="w-10 h-10 grid place-items-center rounded-full bg-secondary-container text-primary hover:scale-105 transition-transform"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 mt-12 sm:mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60 text-center md:text-left">
        <p>© {new Date().getFullYear()} Qo'qon Shahar Hokimligi. Barcha huquqlar himoyalangan.</p>
        <div className="flex items-center gap-6">
          <Link href="/contact" className="hover:text-white">
            Aloqa
          </Link>
          <a
            href="http://localhost:8000/api/docs/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            API
          </a>
        </div>
      </div>
    </footer>
  );
}
