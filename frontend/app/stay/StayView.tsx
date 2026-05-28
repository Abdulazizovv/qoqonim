'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Star, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import { api, ApiError } from '@/lib/api';
import type { Hotel, TouristRoute } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useBooking } from '../components/booking/BookingContext';

type Tab = 'hotels' | 'restaurants' | 'tours';

const TABS: { key: Tab; label: string }[] = [
  { key: 'hotels', label: 'Mehmonxonalar' },
  { key: 'restaurants', label: 'Restoran' },
  { key: 'tours', label: 'Turlar' },
];

function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-outline-variant/40 bg-surface-container-low p-10 text-center">
      <h2 className="font-display text-2xl font-bold text-on-surface">{title}</h2>
      <p className="mt-2 text-on-surface-variant">{text}</p>
    </div>
  );
}

function LoadingGrid({ count = 2 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="h-[28rem] rounded-3xl bg-surface-container animate-pulse" />
      ))}
    </div>
  );
}

function HotelsList() {
  const { open } = useBooking();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    api.hotels
      .list({ ordering: '-rating' })
      .then((res) => {
        if (!cancelled) setHotels(res.results);
      })
      .catch(() => {
        if (!cancelled) setHotels([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <LoadingGrid />;
  if (hotels.length === 0) {
    return (
      <EmptyState
        title="Mehmonxonalar kiritilmagan"
        text="Admin panel orqali mehmonxona qo'shilsa, bu ro'yxat avtomatik chiqadi."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
      {hotels.map((h, i) => (
        <motion.article
          key={h.slug}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          whileHover={{ y: -8 }}
          className="group glass-card overflow-hidden"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-surface-container">
            {h.image && (
              <Image
                src={h.image}
                alt={h.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            )}
            <div className="absolute top-4 left-4 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-secondary-container text-primary text-xs font-bold">
              <Star size={12} className="fill-current" />
              {Number(h.rating).toFixed(1)}
            </div>
          </div>
          <div className="p-6 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-2xl font-bold">{h.name}</h3>
              <div className="text-right shrink-0">
                <p className="font-display font-bold text-2xl text-primary">
                  ${Number(h.price_from).toLocaleString('en-US')}
                </p>
                <p className="text-xs text-on-surface-variant">dan boshlab</p>
              </div>
            </div>
            <p className="text-sm text-on-surface-variant line-clamp-2">{h.description}</p>
            <div className="flex items-center gap-2 text-sm text-on-surface-variant">
              <MapPin size={14} />
              <span className="line-clamp-1">{h.address}</span>
              <span className="ml-auto flex items-center gap-0.5 text-secondary-container">
                {Array.from({ length: h.stars }).map((_, idx) => (
                  <Star key={idx} size={12} className="fill-current" />
                ))}
              </span>
            </div>
            <button
              type="button"
              onClick={() => open({ type: 'hotel', itemName: h.name })}
              className="btn-primary !py-2.5 !px-6 text-sm w-full mt-3"
            >
              Bron qilish
            </button>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

function RestaurantBooking() {
  const [guests, setGuests] = useState(4);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setLoading(true);

    try {
      await api.bookings.create({
        booking_type: 'restaurant',
        item_name: String(fd.get('restaurant') ?? "Qo'qon restorani"),
        customer_name: String(fd.get('customer_name') ?? '').trim(),
        email: String(fd.get('email') ?? '').trim(),
        phone: String(fd.get('phone') ?? '').trim(),
        booking_date: String(fd.get('booking_date') ?? ''),
        booking_time: String(fd.get('booking_time') ?? '') || null,
        guests,
        notes: '',
      });
      toast.success("Stol bron qilindi. Tez orada siz bilan bog'lanamiz.");
      form.reset();
    } catch (err) {
      const msg =
        err instanceof ApiError
          ? 'Bron yaratishda xatolik.'
          : "Serverga ulanish yo'q. Backend ishlayotganini tekshiring.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden border border-outline-variant/40">
      <div className="bg-primary text-white p-6 sm:p-10 lg:p-14">
        <span className="label-eyebrow !text-secondary-container">Restoran</span>
        <h3 className="heading-display !text-white text-3xl lg:text-4xl font-bold mt-2">
          Stol bron qilish
        </h3>
        <p className="mt-5 text-white/80 leading-relaxed">
          Sana, vaqt va mehmonlar sonini kiriting. Buyurtma backendga bron
          sifatida yuboriladi.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-10 lg:p-14 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Ism</span>
            <input name="customer_name" required className="mt-2 w-full border border-outline-variant rounded-full px-4 py-3 text-sm bg-transparent focus:outline-none focus:border-primary" />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Email</span>
            <input name="email" type="email" required className="mt-2 w-full border border-outline-variant rounded-full px-4 py-3 text-sm bg-transparent focus:outline-none focus:border-primary" />
          </label>
        </div>
        <label className="block">
          <span className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Telefon</span>
          <input name="phone" type="tel" className="mt-2 w-full border border-outline-variant rounded-full px-4 py-3 text-sm bg-transparent focus:outline-none focus:border-primary" />
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Sana</span>
            <div className="mt-2 flex items-center gap-2 border border-outline-variant rounded-full px-4 py-3 focus-within:border-primary">
              <Calendar size={16} className="text-on-surface-variant" />
              <input name="booking_date" type="date" required className="flex-1 bg-transparent text-sm focus:outline-none min-w-0" />
            </div>
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Vaqt</span>
            <div className="mt-2 flex items-center gap-2 border border-outline-variant rounded-full px-4 py-3 focus-within:border-primary">
              <Clock size={16} className="text-on-surface-variant" />
              <input name="booking_time" type="time" required defaultValue="19:00" className="flex-1 bg-transparent text-sm focus:outline-none min-w-0" />
            </div>
          </label>
        </div>

        <label className="block">
          <span className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Restoran</span>
          <input name="restaurant" defaultValue="Qo'qon restorani" className="mt-2 w-full border border-outline-variant rounded-full px-4 py-3 text-sm bg-transparent focus:outline-none focus:border-primary" />
        </label>

        <div>
          <p className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold mb-3">
            <Users size={14} className="inline mr-1" /> Mehmonlar
          </p>
          <div className="flex gap-2">
            {[2, 4, 6].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setGuests(n)}
                className={cn('pill flex-1 justify-center !py-2', guests === n && 'pill-active')}
              >
                {n === 6 ? '6+' : n}
              </button>
            ))}
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full mt-3 disabled:opacity-60 disabled:cursor-wait">
          {loading ? 'Yuborilmoqda...' : 'Stolni bron qilish'}
        </button>
      </form>
    </div>
  );
}

function ToursGrid() {
  const { open } = useBooking();
  const [routes, setRoutes] = useState<TouristRoute[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    api.routes
      .list()
      .then((res) => {
        if (!cancelled) setRoutes(res.results);
      })
      .catch(() => {
        if (!cancelled) setRoutes([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <LoadingGrid count={3} />;
  if (routes.length === 0) {
    return (
      <EmptyState
        title="Tur paketlari kiritilmagan"
        text="Admin panelda marshrut qo'shilsa, bu yerda avtomatik ko'rinadi."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
      {routes.map((route, i) => (
        <motion.article
          key={route.slug}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          whileHover={{ y: -8 }}
          className="group glass-card overflow-hidden flex flex-col"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-surface-container">
            {route.image && (
              <Image
                src={route.image}
                alt={route.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            )}
          </div>
          <div className="p-6 flex-1 flex flex-col gap-3">
            <p className="text-xs uppercase tracking-widest text-secondary font-bold">
              {route.duration_hours} soat · {route.distance_km} km
            </p>
            <h3 className="font-display text-2xl font-bold">{route.name}</h3>
            <p className="text-sm text-on-surface-variant flex-1 line-clamp-3">
              {route.description}
            </p>
            <div className="flex items-center justify-between mt-2 pt-3 border-t border-outline-variant/40">
              <p>
                <span className="font-display font-bold text-xl text-primary">
                  ${Number(route.price_per_person).toLocaleString('en-US')}
                </span>
                <span className="text-xs text-on-surface-variant ml-1">/kishi</span>
              </p>
              <button
                type="button"
                onClick={() => open({ type: 'tour', itemName: route.name })}
                className="btn-primary !py-2.5 !px-5 text-xs"
              >
                Buyurtma
              </button>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

export function StayView() {
  const [tab, setTab] = useState<Tab>('hotels');

  return (
    <div className="pt-28 sm:pt-32 pb-20 sm:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="label-eyebrow">Sayohat rejasi</span>
          <h1 className="heading-display text-4xl md:text-5xl lg:text-6xl font-bold">
            Bron va marshrutlar
          </h1>
          <p className="mt-5 text-on-surface-variant text-base sm:text-lg">
            Mehmonxona va tur ro'yxatlari backend API'dan olinadi. Restoran
            bo'limi bron yuborish uchun ishlaydi.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-3xl sm:rounded-full bg-surface-container">
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={cn(
                  'px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all',
                  tab === t.key
                    ? 'bg-primary text-white shadow'
                    : 'text-on-surface-variant hover:text-primary',
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {tab === 'hotels' && <HotelsList />}
        {tab === 'restaurants' && <RestaurantBooking />}
        {tab === 'tours' && <ToursGrid />}
      </div>
    </div>
  );
}
