'use client';

import Link from 'next/link';
import { Instagram, Facebook, Youtube, Send, MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';

const DISCOVER = [
  { href: '/attractions', label: 'Tarixiy joylar' },
  { href: '/events', label: 'Tadbirlar' },
  { href: '/map', label: 'Interaktiv xarita' },
];

const PLAN = [
  { href: '/stay', label: 'Mehmonxonalar' },
  { href: '/stay', label: 'Restoranlar' },
  { href: '/stay', label: 'Tur paketlari' },
  { href: '/contact', label: 'Aloqa' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: '#040D2A' }}>

      {/* Top gradient border */}
      <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #F0A500 25%, #10856A 50%, #B5441A 75%, transparent)' }} />

      {/* Background decorations */}
      <div aria-hidden className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #F0A500 1px, transparent 0)', backgroundSize: '32px 32px' }} />
      <div aria-hidden className="absolute bottom-0 right-0 w-[400px] h-[300px] rounded-full blur-[80px] opacity-08 pointer-events-none" style={{ background: 'radial-gradient(circle, #F0A500, transparent)' }} />
      <div aria-hidden className="absolute top-0 left-0 w-[300px] h-[300px] rounded-full blur-[70px] opacity-06 pointer-events-none" style={{ background: 'radial-gradient(circle, #0A5E4A, transparent)' }} />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 pt-16 sm:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2 mb-1 group">
              <span className="font-display font-bold text-3xl tracking-[0.2em] text-white group-hover:text-[#F0A500] transition-colors">QOQON</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wider uppercase" style={{ background: 'rgba(240,165,0,0.15)', color: '#F0A500', border: '1px solid rgba(240,165,0,0.2)' }}>turizm</span>
            </Link>
            <p className="text-[#F0A500] text-[10px] tracking-[0.25em] font-semibold uppercase mb-5">Rasmiy portal</p>
            <p className="text-white/50 leading-relaxed text-sm max-w-xs">
              Qo'qon shahar hokimligining rasmiy turizm portali. Buyuk Ipak yo'li shahriga sayohatingiz uchun ishonchli hamroh.
            </p>

            {/* Contact */}
            <div className="mt-6 space-y-3">
              {[
                { Icon: Phone, text: '+998 73 542 12 34', href: 'tel:+998735421234', color: '#F0A500' },
                { Icon: Mail, text: 'info@qoqon-tourism.uz', href: 'mailto:info@qoqon-tourism.uz', color: '#10856A' },
                { Icon: MapPin, text: "Istiqlol ko'chasi 1, Qo'qon", href: '/map', color: '#B5441A' },
              ].map(({ Icon, text, href, color }) => (
                <a key={text} href={href} className="flex items-center gap-3 text-white/50 hover:text-white transition-colors text-sm group">
                  <div className="w-7 h-7 rounded-lg grid place-items-center flex-shrink-0 transition-colors" style={{ background: `${color}18` }}>
                    <Icon size={13} style={{ color }} />
                  </div>
                  {text}
                </a>
              ))}
            </div>

            {/* Social */}
            <div className="mt-7 flex items-center gap-2">
              {[
                { Icon: Instagram, href: '#', label: 'Instagram', color: '#B5441A' },
                { Icon: Facebook, href: '#', label: 'Facebook', color: '#1A3480' },
                { Icon: Youtube, href: '#', label: 'YouTube', color: '#B5441A' },
              ].map(({ Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 grid place-items-center rounded-xl border text-white/50 transition-all duration-200 hover:scale-110"
                  style={{ borderColor: 'rgba(255,255,255,0.10)' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = `${color}20`;
                    (e.currentTarget as HTMLElement).style.borderColor = `${color}40`;
                    (e.currentTarget as HTMLElement).style.color = color;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.10)';
                    (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.50)';
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Discover */}
          <div className="lg:col-span-3 lg:pl-6">
            <h4 className="text-[#F0A500] text-[10px] font-bold uppercase tracking-[0.25em] mb-6">Kashf eting</h4>
            <ul className="space-y-3.5">
              {DISCOVER.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="flex items-center justify-between text-white/55 hover:text-white transition-colors text-sm group">
                    <span className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#F0A500]/50 group-hover:bg-[#F0A500] transition-colors" />
                      {l.label}
                    </span>
                    <ArrowUpRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: '#F0A500' }} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Plan */}
          <div className="lg:col-span-2">
            <h4 className="text-[#10856A] text-[10px] font-bold uppercase tracking-[0.25em] mb-6">Reja tuzing</h4>
            <ul className="space-y-3.5">
              {PLAN.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="flex items-center justify-between text-white/55 hover:text-white transition-colors text-sm group">
                    <span className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#10856A]/50 group-hover:bg-[#10856A] transition-colors" />
                      {l.label}
                    </span>
                    <ArrowUpRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: '#10856A' }} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h4 className="text-[#B5441A] text-[10px] font-bold uppercase tracking-[0.25em] mb-6">Yangiliklar</h4>
            <p className="text-white/50 text-sm mb-5 leading-relaxed">
              Yangi marshrutlar va tadbirlar haqida birinchi bo'lib bilib oling.
            </p>
            <form className="space-y-2.5" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                required
                placeholder="Email manzilingiz"
                className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none transition-colors"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)' }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(240,165,0,0.4)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'; }}
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm text-primary transition-all hover:scale-[1.02]"
                style={{ background: 'linear-gradient(135deg, #FFD055, #F0A500)', color: '#061035' }}
              >
                <Send size={14} />
                Obuna bo'lish
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <p>© {new Date().getFullYear()} Qo'qon Shahar Hokimligi. Barcha huquqlar himoyalangan.</p>
          <div className="flex items-center gap-5">
            <Link href="/contact" className="hover:text-white transition-colors">Aloqa</Link>
            <Link href="/map" className="hover:text-white transition-colors">Xarita</Link>
            <a href="http://localhost:8000/api/docs/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">API</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
