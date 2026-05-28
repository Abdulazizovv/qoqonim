'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, ArrowUpRight, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AttractionListItem, Paginated } from '@/lib/types';

type Category = 'all' | 'history' | 'religion' | 'nature' | 'food';

const FILTERS: { key: Category; label: string }[] = [
  { key: 'all', label: 'Hammasi' },
  { key: 'history', label: 'Tarix' },
  { key: 'religion', label: 'Din' },
  { key: 'nature', label: 'Tabiat' },
  { key: 'food', label: 'Taom' },
];

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000/api/v1';
const ASPECTS = ['aspect-[4/5]', 'aspect-[3/4]', 'aspect-square'] as const;

function getAspect(index: number) {
  return ASPECTS[index % ASPECTS.length];
}

export function AttractionsBrowser() {
  const [active, setActive] = useState<Category>('all');
  const [places, setPlaces] = useState<AttractionListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams({ ordering: '-rating' });

    if (active !== 'all') {
      params.set('category', active);
    }

    async function loadPlaces() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`${API_URL}/attractions/?${params.toString()}`, {
          headers: { Accept: 'application/json' },
          cache: 'no-store',
        });

        if (!res.ok) {
          throw new Error(`API ${res.status}`);
        }

        const json = (await res.json()) as Paginated<AttractionListItem> | AttractionListItem[];
        const results = Array.isArray(json) ? json : json.results;

        if (!cancelled) {
          setPlaces(results ?? []);
        }
      } catch (err) {
        if (!cancelled) {
          setPlaces([]);
          setError(err instanceof Error ? err.message : "Ma'lumot yuklanmadi");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPlaces();

    return () => {
      cancelled = true;
    };
  }, [active]);

  const filtered = useMemo(() => places, [places]);

  return (
    <>
      <div className="sticky top-20 z-30 bg-background/85 backdrop-blur-lg border-b border-outline-variant/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-5 flex items-center gap-3 overflow-x-auto scrollbar-hide">
          {FILTERS.map((f) => {
            const isActive = active === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setActive(f.key)}
                className={cn('pill whitespace-nowrap', isActive && 'pill-active')}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 py-10 sm:py-16">
        {error && (
          <div className="mb-8 flex items-center gap-3 rounded-2xl border border-error/20 bg-error/5 px-5 py-4 text-error">
            <AlertCircle size={18} />
            <p>Joylar API'dan yuklanmadi: {error}</p>
          </div>
        )}

        {loading && (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 lg:gap-8 [column-fill:_balance]">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  'mb-6 lg:mb-8 break-inside-avoid rounded-3xl bg-surface-container animate-pulse',
                  getAspect(i),
                )}
              />
            ))}
          </div>
        )}

        {!loading && (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 lg:gap-8 [column-fill:_balance]">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.article
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  className="mb-6 lg:mb-8 break-inside-avoid group relative overflow-hidden rounded-3xl"
                >
                  <Link href={`/attractions/${p.slug}`}>
                    <div className={cn('relative overflow-hidden bg-surface-container', getAspect(i))}>
                      {p.image ? (
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-surface-container-high" />
                      )}

                      <div className="absolute top-4 left-4 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-secondary-container text-primary text-xs font-bold shadow-md">
                        <Star size={12} className="fill-current" />
                        {Number(p.rating).toFixed(1)}
                      </div>

                      <div className="absolute inset-x-0 bottom-0 p-5 lg:p-7 bg-gradient-to-t from-primary/95 via-primary/70 to-transparent opacity-100 translate-y-0 md:opacity-0 md:translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                        <p className="text-xs font-semibold tracking-widest text-secondary-container uppercase mb-2">
                          {p.category_display}
                        </p>
                        <h3 className="font-display text-2xl lg:text-3xl font-bold text-white">
                          {p.name}
                        </h3>
                        <p className="mt-2 text-white/80 text-sm line-clamp-2">
                          {p.short_description}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-2 text-secondary-container text-sm font-semibold">
                          Ko'rish
                          <ArrowUpRight size={16} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <p className="text-center text-on-surface-variant py-20">
            Bu kategoriya bo'yicha joylar topilmadi.
          </p>
        )}
      </section>
    </>
  );
}
