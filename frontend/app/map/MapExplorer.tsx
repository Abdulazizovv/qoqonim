'use client';

import { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Minus,
  Locate,
  X,
  MapPin,
  Bookmark,
  Star,
  ArrowRight,
} from 'lucide-react';
import { api } from '@/lib/api';
import type { AttractionListItem } from '@/lib/types';
import { cn } from '@/lib/utils';

const LeafletMap = dynamic(() => import('./LeafletMap').then((m) => m.LeafletMap), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center bg-primary-container">
      <p className="text-white/70 text-sm tracking-widest uppercase">Xarita yuklanmoqda...</p>
    </div>
  ),
});

type Filter = 'all' | 'history' | 'religion' | 'nature' | 'food';

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'Hammasi' },
  { key: 'history', label: 'Tarix' },
  { key: 'religion', label: 'Din' },
  { key: 'nature', label: 'Tabiat' },
  { key: 'food', label: 'Taom' },
];

type Poi = AttractionListItem & {
  lat: number;
  lng: number;
};

function toPoi(item: AttractionListItem): Poi | null {
  const lat = Number(item.latitude);
  const lng = Number(item.longitude);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return null;
  }

  return { ...item, lat, lng };
}

export function MapExplorer() {
  const [filter, setFilter] = useState<Filter>('all');
  const [pois, setPois] = useState<Poi[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const res = await api.attractions.list({ ordering: '-rating' });
        const next = res.results.map(toPoi).filter((item): item is Poi => Boolean(item));

        if (!cancelled) {
          setPois(next);
          setActive(next[0]?.slug ?? null);
        }
      } catch {
        if (!cancelled) {
          setPois([]);
          setActive(null);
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

  const visible = useMemo(
    () => (filter === 'all' ? pois : pois.filter((p) => p.category === filter)),
    [filter, pois],
  );

  const activePoi = pois.find((p) => p.slug === active) ?? visible[0] ?? null;

  return (
    <section className="relative w-full h-screen overflow-hidden">
      <LeafletMap pois={visible} activeSlug={activePoi?.slug ?? null} onSelect={setActive} />

      <aside className="absolute left-6 top-6 bottom-6 w-[380px] max-w-[calc(100%-3rem)] hidden md:flex flex-col gap-5 glass-panel p-7 overflow-y-auto scrollbar-hide z-20">
        <header>
          <span className="label-eyebrow">Xarita</span>
          <h2 className="heading-display text-3xl font-bold text-on-surface">
            Qo'qon joylari
          </h2>
          <p className="mt-2 text-on-surface-variant text-sm">
            Joylar backend API'dan olinadi. Marker ustiga bosib batafsil ko'ring.
          </p>
        </header>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={cn(
                'pill !px-4 !py-1.5 text-xs uppercase tracking-wider',
                filter === f.key && 'pill-active',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="bg-primary-container text-white rounded-3xl p-5 space-y-4">
          <p className="text-xs uppercase tracking-widest text-secondary-container font-bold">
            Marshrut
          </p>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-secondary-container">
              location_on
            </span>
            <input
              type="text"
              placeholder="Boshlang'ich nuqta"
              className="flex-1 bg-transparent placeholder:text-white/60 text-sm focus:outline-none border-b border-white/20 pb-1"
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-secondary-container">
              tour
            </span>
            <input
              type="text"
              value={activePoi?.name ?? ''}
              readOnly
              className="flex-1 bg-transparent text-sm focus:outline-none border-b border-white/20 pb-1"
            />
          </div>
          {activePoi ? (
            <a
              href={`https://maps.google.com/?q=${activePoi.lat},${activePoi.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-secondary-container text-primary font-bold py-2.5 rounded-full text-sm tracking-wider text-center hover:scale-[1.02] transition-transform"
            >
              GOOGLE MAPSDA OCHISH
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="w-full bg-secondary-container/60 text-primary font-bold py-2.5 rounded-full text-sm tracking-wider"
            >
              JOY TANLANMAGAN
            </button>
          )}
        </div>

        <div>
          <p className="label-eyebrow !mb-3">Joylar</p>
          {loading && (
            <div className="space-y-3">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="h-24 rounded-2xl bg-surface-container animate-pulse" />
              ))}
            </div>
          )}
          {!loading && visible.length === 0 && (
            <p className="text-sm text-on-surface-variant">
              Bu kategoriya bo'yicha koordinatali joy topilmadi.
            </p>
          )}
          <ul className="space-y-3">
            {visible.map((p) => (
              <li key={p.slug}>
                <button
                  type="button"
                  onClick={() => setActive(p.slug)}
                  className={cn(
                    'flex items-center gap-3 p-2 rounded-2xl w-full text-left transition-colors',
                    activePoi?.slug === p.slug
                      ? 'bg-primary text-white'
                      : 'hover:bg-surface-container',
                  )}
                >
                  <div className="relative w-20 h-20 shrink-0 rounded-2xl overflow-hidden bg-surface-container">
                    {p.image && (
                      <Image src={p.image} alt={p.name} fill sizes="80px" className="object-cover" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold truncate">{p.name}</p>
                    <p className={cn('text-xs', activePoi?.slug === p.slug ? 'text-white/70' : 'text-on-surface-variant')}>
                      {p.category_display}
                    </p>
                    <div className="flex items-center gap-0.5 mt-1 text-secondary-container">
                      {Array.from({ length: Math.max(1, Math.round(Number(p.rating))) }).map((_, i) => (
                        <Star key={i} size={10} className="fill-current" />
                      ))}
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <div className="absolute right-6 top-32 flex flex-col gap-3 z-20">
        {[
          { Icon: Plus, label: 'Kattalashtirish' },
          { Icon: Minus, label: 'Kichraytirish' },
          { Icon: Locate, label: 'Mening joyim' },
        ].map(({ Icon, label }) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            className="w-11 h-11 rounded-full glass-panel grid place-items-center text-primary hover:scale-110 transition-transform"
          >
            <Icon size={18} />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activePoi && (
          <motion.div
            key={activePoi.slug}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.3 }}
            className="absolute right-6 bottom-6 w-[320px] max-w-[calc(100%-3rem)] glass-panel overflow-hidden z-20"
          >
            <div className="relative h-40 bg-surface-container">
              {activePoi.image && (
                <Image
                  src={activePoi.image}
                  alt={activePoi.name}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              )}
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Yopish"
                className="absolute top-3 right-3 w-9 h-9 grid place-items-center rounded-full bg-white/30 backdrop-blur-md text-white hover:bg-white hover:text-primary transition-colors"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold">
                  {activePoi.name}
                </h3>
                <button
                  type="button"
                  aria-label="Saqlash"
                  className="text-on-surface-variant hover:text-primary"
                >
                  <Bookmark size={18} />
                </button>
              </div>
              <p className="text-sm text-on-surface-variant line-clamp-2">
                {activePoi.short_description || activePoi.category_display}
              </p>
              <div className="flex items-center gap-2 pt-2">
                <a
                  href={`https://maps.google.com/?q=${activePoi.lat},${activePoi.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-primary text-white text-xs font-bold tracking-wider py-3 rounded-full inline-flex items-center justify-center gap-1.5 hover:bg-primary-container transition-colors"
                >
                  <MapPin size={14} />
                  YO'L
                </a>
                <a
                  href={`/attractions/${activePoi.slug}`}
                  className="flex-1 border border-primary text-primary text-xs font-bold tracking-wider py-3 rounded-full inline-flex items-center justify-center gap-1.5 hover:bg-primary hover:text-white transition-colors"
                >
                  BATAFSIL
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
