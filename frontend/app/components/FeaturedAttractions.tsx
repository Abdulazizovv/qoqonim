'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Star, Clock } from 'lucide-react';
import { api } from '@/lib/api';
import type { AttractionListItem } from '@/lib/types';

const ACCENT_COLORS = [
  { bar: '#F0A500', bg: 'rgba(240,165,0,0.12)', text: '#8A6200' },
  { bar: '#10856A', bg: 'rgba(10,94,74,0.12)', text: '#0A5E4A' },
  { bar: '#B5441A', bg: 'rgba(181,68,26,0.12)', text: '#8A2D0A' },
];

export function FeaturedAttractions() {
  const [items, setItems] = useState<AttractionListItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const featured = await api.attractions.featured();
        const data = featured.length > 0
          ? featured
          : (await api.attractions.list({ ordering: '-rating' })).results;
        if (!cancelled) setItems(data.slice(0, 3));
      } catch {
        if (!cancelled) setItems([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden" style={{ background: '#FAF0DF' }}>
      {/* Decorative large background text */}
      <div
        aria-hidden
        className="absolute -top-6 right-0 font-display font-bold select-none pointer-events-none whitespace-nowrap"
        style={{ fontSize: 'clamp(8rem, 18vw, 18rem)', lineHeight: 1, color: 'rgba(6,16,53,0.03)', letterSpacing: '-0.05em' }}
      >
        QOQON
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">

        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <span className="label-eyebrow">Tavsiya etilgan joylar</span>
            <h2 className="heading-display font-bold leading-[1.1] text-4xl md:text-5xl lg:text-[3.25rem]">
              Ko'riladigan{' '}
              <em className="not-italic" style={{ color: '#0A5E4A' }}>maskanlari</em>
            </h2>
            <div className="section-divider" />
          </div>
          <Link
            href="/attractions"
            className="hidden md:inline-flex items-center gap-2 font-semibold text-sm transition-colors hover:opacity-70"
            style={{ color: '#061035' }}
          >
            Barchasini ko'rish
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className={`rounded-3xl animate-pulse ${i === 0 ? 'h-[36rem] md:h-full md:row-span-2' : 'h-[18rem]'}`} style={{ background: '#EFE2C6' }} />
            ))}
          </div>
        )}

        {!loading && items.length === 0 && (
          <div className="rounded-3xl border p-10 text-center" style={{ borderColor: '#BFB49A', background: '#F6EBD4' }}>
            <p style={{ color: '#3A3520' }}>Hozircha tavsiya etilgan joylar kiritilmagan.</p>
          </div>
        )}

        {/* Bento grid */}
        {!loading && items.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-5 lg:gap-6 auto-rows-[20rem]">
            {items.map((card, idx) => {
              const accent = ACCENT_COLORS[idx % ACCENT_COLORS.length];
              const isFeatured = idx === 0;
              return (
                <motion.article
                  key={card.slug}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className={`group relative overflow-hidden rounded-3xl cursor-pointer ${isFeatured ? 'md:col-span-2 md:row-span-2' : ''}`}
                  style={{ background: '#EFE2C6' }}
                >
                  <Link href={`/attractions/${card.slug}`} className="absolute inset-0 z-10" aria-label={card.name} />

                  {/* Image */}
                  {card.image && (
                    <Image
                      src={card.image}
                      alt={card.name}
                      fill
                      sizes={isFeatured ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
                      className="object-cover transition-transform duration-700 group-hover:scale-108"
                      style={{ transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)' }}
                    />
                  )}

                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500"
                    style={{ background: 'linear-gradient(180deg, rgba(6,16,53,0.0) 30%, rgba(6,16,53,0.88) 100%)' }}
                  />

                  {/* Colour top-bar accent */}
                  <div className="absolute top-0 left-0 right-0 h-1 z-20" style={{ background: `linear-gradient(90deg, ${accent.bar}, transparent)` }} />

                  {/* Top badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
                    <span className="badge-gold">
                      <Star size={11} className="fill-current" />
                      {Number(card.rating).toFixed(1)}
                    </span>
                    {card.category_display && (
                      <span className="badge-glass">{card.category_display}</span>
                    )}
                  </div>

                  {/* Bottom content */}
                  <div className="absolute inset-x-0 bottom-0 p-5 lg:p-7 z-20">
                    <h3
                      className={`font-display font-bold text-white leading-tight ${isFeatured ? 'text-3xl lg:text-[2rem]' : 'text-xl lg:text-2xl'}`}
                    >
                      {card.name}
                    </h3>

                    {isFeatured && (
                      <p className="mt-2 text-white/70 text-sm leading-relaxed line-clamp-2">
                        {card.short_description || card.category_display}
                      </p>
                    )}

                    <div className="mt-4 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-white/50 text-xs">
                        <Clock size={12} />
                        2–3 soat
                      </span>
                      <span
                        className="flex items-center gap-1.5 text-xs font-bold group-hover:gap-2.5 transition-all"
                        style={{ color: accent.bar }}
                      >
                        Ko'rish
                        <span
                          className="w-6 h-6 grid place-items-center rounded-full group-hover:rotate-45 transition-transform duration-300"
                          style={{ background: accent.bar, color: '#061035' }}
                        >
                          <ArrowUpRight size={12} />
                        </span>
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Mobile CTA */}
        <div className="mt-10 text-center md:hidden">
          <Link href="/attractions" className="btn-ghost">
            Barcha joylarni ko'rish
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
