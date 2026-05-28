'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, User, Mail, Phone, Users, CheckCircle2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '@/lib/api';
import { ApiError } from '@/lib/api';
import { cn } from '@/lib/utils';
import type { OpenBookingArgs } from './BookingContext';

interface Props {
  args: OpenBookingArgs | null;
  onClose: () => void;
}

const TITLES: Record<string, { eyebrow: string; title: string; subtitle: string }> = {
  hotel: {
    eyebrow: 'Mehmonxona',
    title: 'Xona bron qilish',
    subtitle: "Tanlangan mehmonxonaga to'g'ridan-to'g'ri bron yuboring.",
  },
  tour: {
    eyebrow: 'Tur paketi',
    title: 'Turga yozilish',
    subtitle: "Joyni band qiling — biz tasdiqlash xabarini email orqali yuboramiz.",
  },
  restaurant: {
    eyebrow: 'Restoran',
    title: 'Stol bron qilish',
    subtitle: "Joyingizni oldindan zahirlab qo'ying.",
  },
  excursion: {
    eyebrow: 'Ekskursiya',
    title: 'Gid bilan ekskursiya',
    subtitle: 'Shaxsiy gid bilan ekskursiya buyurtma qiling.',
  },
};

const tomorrowIso = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
};

export function BookingDialog({ args, onClose }: Props) {
  const open = args !== null;
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    if (!open) {
      setDone(false);
      setLoading(false);
      setGuests(2);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!args && !open) return null;

  const headerCfg = args ? TITLES[args.type] : null;
  const showTime = args?.type === 'restaurant';

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!args) return;
    const form = e.currentTarget;
    const fd = new FormData(form);

    const payload = {
      booking_type: args.type,
      item_name: args.itemName ?? '',
      customer_name: String(fd.get('customer_name') ?? '').trim(),
      email: String(fd.get('email') ?? '').trim(),
      phone: String(fd.get('phone') ?? '').trim(),
      booking_date: String(fd.get('booking_date') ?? ''),
      booking_time: showTime
        ? String(fd.get('booking_time') ?? '') || null
        : null,
      guests,
      notes: String(fd.get('notes') ?? ''),
    };

    if (!payload.customer_name || !payload.email || !payload.booking_date) {
      toast.error("Iltimos, majburiy maydonlarni to'ldiring.");
      return;
    }

    setLoading(true);
    try {
      await api.bookings.create(payload);
      setDone(true);
      toast.success("Bron qabul qilindi. Tasdiq email manzilingizga yuboriladi.");
    } catch (err) {
      const message =
        err instanceof ApiError
          ? "Yuborishda xatolik. Iltimos, qayta urinib ko'ring."
          : "Serverga ulanish yo'q. Backend ishlayotganini tekshiring.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {open && args && headerCfg && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] grid place-items-center px-4 py-6 bg-primary/55 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ y: 30, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className="relative w-full max-w-2xl max-h-[calc(100vh-2rem)] bg-surface rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative p-5 sm:p-7 pr-14 bg-primary text-white">
              <button
                type="button"
                aria-label="Yopish"
                onClick={onClose}
                className="absolute top-5 right-5 w-10 h-10 grid place-items-center rounded-full bg-white/15 border border-white/20 hover:bg-white hover:text-primary transition-colors"
              >
                <X size={18} />
              </button>
              <p className="text-xs font-bold tracking-[0.3em] text-secondary-container uppercase">
                {args.title ?? headerCfg.eyebrow}
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold mt-2">
                {done ? 'Bron tasdiqlandi' : headerCfg.title}
              </h2>
              {args.itemName && !done && (
                <p className="mt-2 text-white/80 text-sm">
                  → <span className="font-semibold">{args.itemName}</span>
                </p>
              )}
              {!args.itemName && !done && (
                <p className="mt-2 text-white/70 text-sm">
                  {args.subtitle ?? headerCfg.subtitle}
                </p>
              )}
            </div>

            {done ? (
              <div className="p-10 text-center space-y-5">
                <CheckCircle2
                  size={56}
                  className="mx-auto text-secondary-container"
                  strokeWidth={1.5}
                />
                <p className="font-display text-xl font-bold">
                  Rahmat! Bronni qabul qildik.
                </p>
                <p className="text-on-surface-variant max-w-md mx-auto">
                  24 soat ichida xodimlarimiz siz bilan email yoki telefon
                  orqali bog'lanib, tafsilotlarni tasdiqlaydi.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-primary mt-4"
                >
                  Yopish
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-5 sm:p-7 space-y-4 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <IconField
                    Icon={User}
                    name="customer_name"
                    label="Ismingiz"
                    required
                  />
                  <IconField
                    Icon={Mail}
                    name="email"
                    type="email"
                    label="Email"
                    required
                  />
                </div>
                <IconField
                  Icon={Phone}
                  name="phone"
                  type="tel"
                  label="Telefon"
                  placeholder="+998 90 123 45 67"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <IconField
                    Icon={Calendar}
                    name="booking_date"
                    type="date"
                    label="Sana"
                    defaultValue={tomorrowIso()}
                    required
                  />
                  {showTime && (
                    <IconField
                      Icon={Clock}
                      name="booking_time"
                      type="time"
                      label="Vaqt"
                      defaultValue="19:00"
                    />
                  )}
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold mb-2 flex items-center gap-1.5">
                    <Users size={14} /> Mehmonlar
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {[1, 2, 4, 6, 8].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setGuests(n)}
                        className={cn(
                          'pill !px-5 !py-2',
                          guests === n && 'pill-active',
                        )}
                      >
                        {n === 8 ? '8+' : n}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="block">
                  <span className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">
                    Qo'shimcha izoh
                  </span>
                  <textarea
                    name="notes"
                    rows={3}
                    placeholder="Maxsus talablar (ixtiyoriy)…"
                    className="mt-2 w-full border border-outline-variant rounded-2xl px-4 py-3 text-sm bg-white/60 focus:outline-none focus:border-primary"
                  />
                </label>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-ghost flex-1 sm:flex-none"
                  >
                    Bekor qilish
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary flex-1 disabled:opacity-60 disabled:cursor-wait"
                  >
                    {loading ? 'Yuborilmoqda…' : 'Bronni tasdiqlash'}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function IconField({
  Icon,
  name,
  label,
  type = 'text',
  required,
  defaultValue,
  placeholder,
}: {
  Icon: LucideIcon;
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">
        {label} {required ? '*' : ''}
      </span>
      <div className="mt-2 flex items-center gap-2 border border-outline-variant rounded-full px-4 py-2.5 bg-white/60 focus-within:border-primary transition-colors">
        <Icon size={16} className="text-on-surface-variant shrink-0" />
        <input
          name={name}
          type={type}
          required={required}
          defaultValue={defaultValue}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm focus:outline-none min-w-0"
        />
      </div>
    </label>
  );
}
