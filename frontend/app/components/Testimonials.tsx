'use client';

import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

interface Testimonial {
  text: string;
  author: string;
  country: string;
  flag: string;
  initials: string;
  rating: number;
  accentColor: string;
  accentBg: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    text: "Xudoyorxon saroyiga kirganimda — vaqt to'xtagandek bo'ldi. Har bir koshin o'z hikoyasini aytib turibdi. Bunday tajribani umrim bo'yi unutmayman.",
    author: 'Emma Larsson',
    country: 'Shvetsiya',
    flag: '🇸🇪',
    initials: 'EL',
    rating: 5,
    accentColor: '#F0A500',
    accentBg: 'rgba(240,165,0,0.10)',
  },
  {
    text: "Qo'qon — Farg'ona vodiysining yashirin tojidir. Mahalliy oshpazlar, hunarmandlar va mehmondo'st insonlar bizni o'z oilamizdek qabul qilishdi.",
    author: 'Kenji Watanabe',
    country: 'Yaponiya',
    flag: '🇯🇵',
    initials: 'KW',
    rating: 5,
    accentColor: '#10856A',
    accentBg: 'rgba(10,94,74,0.10)',
  },
];

export function Testimonials() {
  return (
    <section
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: '#F6EBD4' }}
    >
      {/* Subtle geometric overlay */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #061035 1px, transparent 0)',
          backgroundSize: '30px 30px',
        }}
      />

      {/* Decorative color blobs */}
      <div aria-hidden className="absolute -left-24 top-1/4 w-72 h-72 rounded-full blur-3xl pointer-events-none opacity-25" style={{ background: 'radial-gradient(circle, #F0A500, transparent)' }} />
      <div aria-hidden className="absolute -right-24 bottom-1/4 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-20" style={{ background: 'radial-gradient(circle, #0A5E4A, transparent)' }} />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">

        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="label-eyebrow justify-center">Tashrif buyurganlar</span>
          <h2 className="heading-display font-bold leading-[1.1] text-4xl md:text-5xl lg:text-[3.25rem]">
            Sayohatchilar{' '}
            <em className="not-italic gradient-text-accent">fikrlari</em>
          </h2>
          <div className="section-divider-center" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.author}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative rounded-3xl p-7 sm:p-9 card-hover border ${i === 1 ? 'md:translate-y-10' : ''}`}
              style={{
                background: 'rgba(255,255,255,0.72)',
                backdropFilter: 'blur(20px)',
                borderColor: 'rgba(255,255,255,0.7)',
                boxShadow: '0 4px 16px rgba(6,16,53,0.06), 0 16px 48px -8px rgba(6,16,53,0.10)',
              }}
            >
              {/* Top accent bar */}
              <div
                className="absolute top-0 left-8 right-8 h-0.5 rounded-full"
                style={{ background: `linear-gradient(90deg, transparent, ${t.accentColor}, transparent)` }}
              />

              {/* Quote icon */}
              <div
                className="absolute top-6 right-6 w-11 h-11 grid place-items-center rounded-2xl"
                style={{ background: t.accentBg }}
              >
                <Quote size={20} style={{ color: t.accentColor }} className="fill-current opacity-80" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} size={15} className="fill-[#F0A500] text-[#F0A500]" />
                ))}
              </div>

              {/* Quote text */}
              <blockquote className="font-display italic text-lg sm:text-xl leading-relaxed pr-8" style={{ color: '#12100A' }}>
                "{t.text}"
              </blockquote>

              {/* Author */}
              <figcaption className="mt-8 flex items-center gap-4 pt-6 border-t" style={{ borderColor: 'rgba(6,16,53,0.08)' }}>
                <div className="relative flex-shrink-0">
                  <div
                    className="w-14 h-14 rounded-full grid place-items-center font-display font-bold text-lg text-white ring-2 ring-offset-2"
                    style={{ background: `linear-gradient(135deg, ${t.accentColor}, #061035)`, ringColor: t.accentColor }}
                  >
                    {t.initials}
                  </div>
                  <span className="absolute -bottom-1 -right-1 text-base">{t.flag}</span>
                </div>
                <div>
                  <p className="font-semibold" style={{ color: '#12100A' }}>{t.author}</p>
                  <p className="text-sm" style={{ color: '#6E6448' }}>{t.country}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Social proof row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <div className="flex -space-x-2.5">
            {[
              ['#F0A500', '#8A6200', 'AK'],
              ['#10856A', '#0A5E4A', 'ML'],
              ['#B5441A', '#8A2D0A', 'RS'],
              ['#1A3480', '#061035', 'JD'],
              ['#F0A500', '#8A6200', 'PW'],
            ].map(([from, to, init]) => (
              <div
                key={init}
                className="w-9 h-9 rounded-full grid place-items-center text-[11px] font-bold text-white ring-2"
                style={{ background: `linear-gradient(135deg, ${from}, ${to})`, ringColor: '#F6EBD4' }}
              >
                {init}
              </div>
            ))}
          </div>
          <p className="text-sm" style={{ color: '#6E6448' }}>
            <span className="font-bold" style={{ color: '#12100A' }}>1,200+</span> sayohatchi bizga ishonadi
          </p>
        </motion.div>
      </div>
    </section>
  );
}
