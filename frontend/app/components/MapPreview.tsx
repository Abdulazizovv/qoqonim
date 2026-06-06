'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Navigation, Layers } from 'lucide-react';
import { api } from '@/lib/api';
import type { AttractionListItem } from '@/lib/types';

export function MapPreview() {
  const [items, setItems] = useState<AttractionListItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    api.attractions.list({ ordering: '-rating' }).then((res) => {
      if (!cancelled) setItems(res.results.slice(0, 2));
    }).catch(() => {});
    return () => { cancelled = true; };
  }, []);

  const previewImage = items.find((item) => item.image)?.image ?? '/images/jome.jpg';

  return (
    <section
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #061035 0%, #0B1F5A 50%, #061035 100%)' }}
    >
      {/* Decorative elements */}
      <div aria-hidden className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)', backgroundSize: '22px 22px' }} />
      <div aria-hidden className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full blur-[90px] opacity-12 pointer-events-none" style={{ background: 'radial-gradient(circle, #F0A500, transparent)' }} />
      <div aria-hidden className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full blur-[80px] opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, #0A5E4A, transparent)' }} />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Left: Image */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div
            className="relative aspect-[4/3] rounded-3xl overflow-hidden group border"
            style={{ background: '#061035', borderColor: 'rgba(240,165,0,0.20)', boxShadow: '0 24px 80px -20px rgba(0,0,0,0.6)' }}
          >
            <Image
              src={previewImage}
              alt="Qo'qon xaritasi"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to top right, rgba(6,16,53,0.75) 0%, transparent 60%)' }}
            />

            {/* Floating map pins */}
            {items.map((item, i) => (
              <motion.div
                key={item.slug}
                animate={{ y: [0, i === 0 ? -8 : -6, 0] }}
                transition={{ duration: i === 0 ? 3.2 : 2.8, repeat: Infinity, delay: i * 0.4 }}
                className={i === 0 ? 'absolute top-[35%] left-[40%]' : 'absolute top-[58%] left-[62%]'}
              >
                <div className="relative group/pin cursor-pointer">
                  <div
                    className="w-12 h-12 rounded-full grid place-items-center ring-4 shadow-lg"
                    style={{ background: '#F0A500', ringColor: 'rgba(240,165,0,0.25)', boxShadow: '0 4px 20px rgba(240,165,0,0.5)' }}
                  >
                    <MapPin size={20} style={{ color: '#061035' }} />
                  </div>
                  {item.name && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 rounded-xl text-[10px] font-bold whitespace-nowrap opacity-0 group-hover/pin:opacity-100 transition-opacity pointer-events-none shadow-lg" style={{ background: 'white', color: '#061035' }}>
                      {item.name}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent" style={{ borderTopColor: 'white' }} />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Bottom label */}
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl px-3 py-2 border" style={{ background: 'rgba(6,16,53,0.7)', backdropFilter: 'blur(12px)', borderColor: 'rgba(255,255,255,0.12)' }}>
              <Navigation size={12} style={{ color: '#F0A500' }} />
              <span className="text-white text-xs font-semibold">{items.length} ta joy</span>
            </div>
          </div>

          {/* Outer glow ring */}
          <div
            aria-hidden
            className="absolute -inset-3 rounded-[2.5rem] pointer-events-none"
            style={{ border: '1px solid rgba(240,165,0,0.08)' }}
          />
        </motion.div>

        {/* Right: Content */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <span className="label-eyebrow-light">Interaktiv xarita</span>

          <h2 className="font-display font-bold text-white leading-[1.1] text-4xl md:text-5xl lg:text-[3.25rem]">
            Joylarni{' '}
            <span className="gradient-text-gold italic">xaritada</span>{' '}
            ko'ring
          </h2>

          <p className="mt-6 text-white/60 text-lg leading-relaxed max-w-md">
            Admin panelga kiritilgan joylar koordinatalari asosida xaritada
            chiqadi. Har bir markerga bosib, batafsil ma'lumot oling.
          </p>

          {/* Features list */}
          <ul className="mt-9 space-y-4">
            {[
              { label: 'Barcha tarixiy joylar', icon: MapPin, color: '#F0A500' },
              { label: "Mehmonxona va restoranlar ko'rinishi", icon: Layers, color: '#10856A' },
              { label: 'GPS navigatsiya imkoniyati', icon: Navigation, color: '#B5441A' },
            ].map(({ label, icon: Icon, color }) => (
              <li key={label} className="flex items-center gap-3.5">
                <div
                  className="w-8 h-8 rounded-xl grid place-items-center flex-shrink-0 border"
                  style={{ background: `${color}18`, borderColor: `${color}25` }}
                >
                  <Icon size={14} style={{ color }} />
                </div>
                <span className="text-white/75 text-sm font-medium">{label}</span>
              </li>
            ))}
          </ul>

          <Link href="/map" className="btn-primary mt-11 group inline-flex">
            Xaritani ochish
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
