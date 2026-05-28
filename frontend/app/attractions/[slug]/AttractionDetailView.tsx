'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Star,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  CalendarDays,
  AlertCircle,
} from 'lucide-react';
import { useBooking } from '../../components/booking/BookingContext';

// ─── Types ────────────────────────────────────────────────────────────────────

interface AttractionImage {
  id: number;
  image: string;
  caption: string;
  order: number;
}

interface Review {
  id: number;
  author_name: string;
  country: string;
  rating: number;
  text: string;
  avatar: string | null;
  created_at: string;
}

interface AttractionDetail {
  id: number;
  name: string;
  slug: string;
  short_description: string;
  description: string;
  image: string;
  category: string;
  category_display: string;
  rating: number;
  entrance_fee: string | null;
  opening_hours: string | null;
  address: string | null;
  transport_info: string | null;
  latitude: number | null;
  longitude: number | null;
  is_featured: boolean;
  visit_count: number;
  gallery: AttractionImage[];
  reviews: Review[];
}

interface NearbyAttraction {
  id: number;
  name: string;
  slug: string;
  short_description: string;
  image: string;
  rating: number;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000/api/v1';

// ─── Sub-components ───────────────────────────────────────────────────────────

function InfoRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="material-symbols-outlined text-secondary mt-0.5 shrink-0" style={{ fontSize: 22 }}>
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">{label}</p>
        <p className="text-on-surface mt-0.5">{value}</p>
        {icon === 'location_on' && (
          <Link href="/map" className="inline-flex items-center gap-1 mt-1 text-primary text-sm font-semibold hover:underline">
            Xaritada ochish ↗
          </Link>
        )}
      </div>
    </div>
  );
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5 text-secondary-container">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={14} className={i < rating ? 'fill-current' : 'opacity-30'} />
      ))}
    </div>
  );
}

function ReviewInitials({ name }: { name: string }) {
  const initials = name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  return (
    <div className="w-12 h-12 rounded-full bg-primary text-white grid place-items-center font-display font-bold">
      {initials}
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="pb-32 animate-pulse">
      <div className="w-full h-[420px] sm:h-[520px] lg:h-[618px] bg-surface-container" />
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 pt-10 sm:pt-16 space-y-6">
        <div className="h-8 w-1/3 bg-surface-container rounded-xl" />
        <div className="h-4 w-full bg-surface-container rounded-xl" />
        <div className="h-4 w-5/6 bg-surface-container rounded-xl" />
      </div>
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center px-6">
      <AlertCircle size={48} className="text-error opacity-60" />
      <h2 className="font-display text-2xl font-bold text-on-surface">Ma'lumot yuklanmadi</h2>
      <p className="text-on-surface-variant max-w-md">{message}</p>
      <button type="button" onClick={() => window.location.reload()} className="btn-primary mt-2">
        Qayta urinish
      </button>
    </div>
  );
}

function DescriptionGallery({
  name,
  paragraphs,
  gallery,
}: {
  name: string;
  paragraphs: string[];
  gallery: AttractionImage[];
}) {
  const images = [...gallery].sort((a, b) => a.order - b.order);
  const maxItems = Math.max(paragraphs.length, images.length);

  return (
    <div className="space-y-8">
      {Array.from({ length: maxItems }).map((_, i) => (
        <div key={i} className="space-y-6">
          {paragraphs[i] && (
            <p className="text-on-surface text-lg leading-relaxed">
              {paragraphs[i]}
            </p>
          )}
          {images[i] && (
            <figure className="overflow-hidden rounded-3xl bg-surface-container">
              <div className="relative aspect-[4/3] sm:aspect-[16/10]">
                <Image
                  src={images[i].image}
                  alt={images[i].caption || `${name} rasmi ${i + 1}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
              {images[i].caption && (
                <figcaption className="px-5 py-3 text-sm text-on-surface-variant">
                  {images[i].caption}
                </figcaption>
              )}
            </figure>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

interface Props {
  slug: string;
}

export function AttractionDetailView({ slug }: Props) {
  const [data, setData] = useState<AttractionDetail | null>(null);
  const [nearby, setNearby] = useState<NearbyAttraction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const { open: openBooking } = useBooking();

  // Fetch main attraction
  useEffect(() => {
    if (!slug) return;
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_BASE}/attractions/${slug}/`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json: AttractionDetail = await res.json();
        if (!cancelled) setData(json);

        // Increment visit count
        fetch(`${API_BASE}/attractions/${slug}/increment_visit/`, { method: 'POST' }).catch(() => {});
      } catch (err: any) {
        if (!cancelled) setError(err.message ?? 'Xatolik yuz berdi');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [slug]);

  // Fetch nearby attractions
  useEffect(() => {
    if (!data?.category) return;
    fetch(`${API_BASE}/attractions/?category=${data.category}&ordering=-rating`)
      .then((r) => r.json())
      .then((json) => {
        const results: NearbyAttraction[] = Array.isArray(json) ? json : json.results ?? [];
        setNearby(results.filter((a) => a.slug !== slug).slice(0, 3));
      })
      .catch(() => {});
  }, [data?.category, slug]);

  if (loading) return <LoadingSkeleton />;
  if (error || !data) return <ErrorState message={error ?? 'Joy topilmadi'} />;

  const infoRows = [
    data.opening_hours && { icon: 'schedule', label: 'Ish vaqti', value: data.opening_hours },
    { icon: 'payments', label: 'Kirish', value: data.entrance_fee ?? 'Bepul' },
    data.address && { icon: 'location_on', label: 'Manzil', value: data.address },
    data.transport_info && { icon: 'directions_bus', label: 'Transport', value: data.transport_info },
  ].filter(Boolean) as { icon: string; label: string; value: string }[];

  const paragraphs = data.description
    ? data.description.split(/\n\n+/).filter(Boolean)
    : [data.short_description];

  return (
    <article className="pb-32">
      {/* ── Hero ── */}
      <section className="relative w-full h-[420px] sm:h-[520px] lg:h-[618px] overflow-hidden bg-primary">
        {data.image && (
          <Image src={data.image} alt={data.name} fill priority sizes="100vw" className="object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-transparent to-surface" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 h-full flex flex-col justify-end pb-10 sm:pb-16">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="label-eyebrow !text-secondary-container"
              >
                {data.category_display}
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-display font-bold text-white text-3xl sm:text-5xl md:text-6xl lg:text-7xl max-w-3xl leading-tight"
              >
                {data.name}
              </motion.h1>
              <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-white/85 text-sm sm:text-base">
                <Star size={16} className="text-secondary-container fill-current" />
                <span className="font-semibold">{Number(data.rating).toFixed(1)}</span>
                <span className="text-white/50">·</span>
                <span>{data.reviews.length} ta izoh</span>
                <span className="text-white/50">·</span>
                <span>{(data.visit_count ?? 0).toLocaleString()} tashrif</span>
              </div>
            </div>
            <Link
              href="/attractions"
              aria-label="Ortga"
              className="w-12 h-12 grid place-items-center rounded-full bg-white/15 border border-white/30 text-white backdrop-blur-md hover:bg-white hover:text-primary transition-colors"
            >
              <ArrowLeft size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Body ── */}
      <section className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 pt-10 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-8 space-y-12">
          {/* Audio guide */}
          <div className="glass-card p-5 lg:p-6 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="shrink-0 w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-gold-gradient grid place-items-center text-primary">
              <span className="material-symbols-outlined" style={{ fontSize: 32 }}>headphones</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-display font-semibold text-on-surface text-lg lg:text-xl truncate">
                {data.name}: Audio qo'llanma
              </p>
              <p className="text-xs text-on-surface-variant mt-1">12-bo'lim · 04:25 / 12:30</p>
              <div className="mt-3 h-1.5 w-full rounded-full bg-outline-variant/40 overflow-hidden">
                <div className="h-full w-1/3 bg-primary rounded-full" />
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 shrink-0 w-full sm:w-auto">
              <button type="button" aria-label="Oldingi" className="w-10 h-10 grid place-items-center rounded-full hover:bg-surface-container text-primary">
                <SkipBack size={18} />
              </button>
              <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? 'Pauza' : 'Eshitish'} className="w-12 h-12 grid place-items-center rounded-full bg-primary text-white hover:scale-105 transition-transform">
                {playing ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
              </button>
              <button type="button" aria-label="Keyingi" className="w-10 h-10 grid place-items-center rounded-full hover:bg-surface-container text-primary">
                <SkipForward size={18} />
              </button>
            </div>
          </div>

          {/* Description + Gallery */}
          <DescriptionGallery
            name={data.name}
            paragraphs={paragraphs}
            gallery={data.gallery}
          />
        </div>

        {/* ── Sidebar ── */}
        <aside className="lg:col-span-4">
          <div className="glass-card p-6 lg:p-7 lg:sticky lg:top-28 space-y-5">
            <h3 className="font-display text-2xl font-bold text-on-surface">Tashrif ma'lumotlari</h3>
            <div className="space-y-4">
              {infoRows.map((row) => (
                <InfoRow key={row.label} {...row} />
              ))}
            </div>
            {data.latitude && data.longitude ? (
              <Link
                href={`https://maps.google.com/?q=${data.latitude},${data.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-primary text-white px-6 py-4 rounded-full font-bold tracking-wider hover:bg-primary-container transition-colors text-center block"
              >
                YO'L KO'RSATISH
              </Link>
            ) : (
              <button type="button" className="w-full bg-primary text-white px-6 py-4 rounded-full font-bold tracking-wider hover:bg-primary-container transition-colors">
                YO'L KO'RSATISH
              </button>
            )}
          </div>
        </aside>
      </section>

      {/* ── Nearby ── */}
      {nearby.length > 0 && (
        <section className="mt-24 bg-surface-container-low py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="label-eyebrow">Yaqin atrofda</span>
                <h2 className="heading-display text-3xl lg:text-4xl font-bold">Shu kategoriyadan boshqa joylar</h2>
              </div>
              <Link href="/attractions" className="hidden md:inline-flex btn-ghost !py-2.5 !px-6 text-sm">Hammasi</Link>
            </div>
            <div className="flex gap-6 overflow-x-auto snap-x scrollbar-hide pb-2">
              {nearby.map((n) => (
                <Link key={n.slug} href={`/attractions/${n.slug}`} className="min-w-[260px] sm:min-w-[320px] snap-start group glass-card overflow-hidden p-4">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container">
                    {n.image && (
                      <Image src={n.image} alt={n.name} fill sizes="320px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    )}
                    <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary-container text-primary text-xs font-bold">
                      <Star size={11} className="fill-current" />
                      {Number(n.rating).toFixed(1)}
                    </div>
                  </div>
                  <div className="pt-4 px-1">
                    <p className="font-display text-xl font-semibold">{n.name}</p>
                    <p className="text-sm text-on-surface-variant mt-1 line-clamp-2">{n.short_description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Reviews ── */}
      {data.reviews.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="label-eyebrow">Izohlar</span>
              <h2 className="heading-display text-3xl lg:text-4xl font-bold">Tashrif buyurganlar nima deydi</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {data.reviews.map((r) => (
              <div key={r.id} className="glass-card p-7">
                <div className="flex items-center gap-4">
                  {r.avatar ? (
                    <div className="w-12 h-12 rounded-full overflow-hidden relative">
                      <Image src={r.avatar} alt={r.author_name} fill className="object-cover" />
                    </div>
                  ) : (
                    <ReviewInitials name={r.author_name} />
                  )}
                  <div>
                    <p className="font-semibold">{r.author_name}</p>
                    <p className="text-sm text-on-surface-variant">{r.country}</p>
                  </div>
                  <div className="ml-auto"><StarRow rating={r.rating} /></div>
                </div>
                <p className="mt-5 italic text-on-surface leading-relaxed">"{r.text}"</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Floating CTA ── */}
      <div className="fixed bottom-5 sm:bottom-8 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] sm:w-auto">
        <button
          type="button"
          onClick={() => openBooking({ type: 'excursion', itemName: data.name })}
          className="btn-primary !py-3.5 sm:!py-4 !px-5 sm:!px-8 shadow-2xl shadow-primary/30 flex items-center gap-3 w-full sm:w-auto text-sm sm:text-base"
        >
          <CalendarDays size={18} />
          EKSKURSIYA BRON QILISH
        </button>
      </div>
    </article>
  );
}
