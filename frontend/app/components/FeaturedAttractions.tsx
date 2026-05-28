'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import { api } from '@/lib/api';
import type { AttractionListItem } from '@/lib/types';

export function FeaturedAttractions() {
  const [items, setItems] = useState<AttractionListItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const featured = await api.attractions.featured();
        const data =
          featured.length > 0
            ? featured
            : (await api.attractions.list({ ordering: '-rating' })).results;

        if (!cancelled) {
          setItems(data.slice(0, 3));
        }
      } catch {
        if (!cancelled) {
          setItems([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <span className="label-eyebrow">Tavsiya etilgan joylar</span>
          <h2 className="heading-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Qo'qonning ko'riladigan maskanlari
          </h2>
          <p className="mt-5 text-on-surface-variant text-lg leading-relaxed">
            Bu bo'lim admin panelga kiritilgan joylardan avtomatik yangilanadi.
          </p>
        </div>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-[24rem] sm:h-[30rem] rounded-3xl bg-surface-container animate-pulse"
              />
            ))}
          </div>
        )}

        {!loading && items.length === 0 && (
          <div className="rounded-3xl border border-outline-variant/40 bg-surface-container-low p-10 text-center text-on-surface-variant">
            Hozircha tavsiya etilgan joylar kiritilmagan.
          </div>
        )}

        {!loading && items.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {items.map((card, idx) => (
              <motion.article
                key={card.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -16 }}
                className="group glass-card overflow-hidden p-5 pb-7 transition-shadow hover:shadow-glass"
              >
                <Link href={`/attractions/${card.slug}`} className="block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] clip-arch bg-surface-container">
                    {card.image && (
                      <Image
                        src={card.image}
                        alt={card.name}
                        fill
                        sizes="(max-width: 768px) 90vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    )}
                    <div className="absolute top-4 right-4 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-secondary-container text-primary text-xs font-bold shadow-md">
                      <Star size={12} className="fill-current" />
                      {Number(card.rating).toFixed(1)}
                    </div>
                  </div>

                  <div className="pt-6 px-1 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">
                        {card.name}
                      </h3>
                      <p className="mt-2 text-sm text-on-surface-variant">
                        {card.short_description || card.category_display}
                      </p>
                    </div>
                    <span className="shrink-0 w-10 h-10 grid place-items-center rounded-full bg-primary text-white transition-transform group-hover:rotate-45">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}

        <div className="mt-14 text-center">
          <Link href="/attractions" className="btn-ghost">
            Barcha joylarni ko'rish
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
