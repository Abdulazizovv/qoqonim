'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

interface Testimonial {
  text: string;
  author: string;
  country: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    text:
      "Xudoyorxon saroyiga kirganimda — vaqt to'xtagandek bo'ldi. Har bir koshin o'z hikoyasini aytib turibdi. Bunday tajribani umrim bo'yi unutmayman.",
    author: 'Emma Larsson',
    country: 'Shvetsiya',
    initials: 'EL',
  },
  {
    text:
      "Qo'qon — Farg'ona vodiysining yashirin tojidir. Mahalliy oshpazlar, hunarmandlar va, albatta, mehmondo'st insonlar bizni o'z oilamizdek qabul qilishdi.",
    author: 'Kenji Watanabe',
    country: 'Yaponiya',
    initials: 'KW',
  },
];

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32 bg-surface-container-low">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <span className="label-eyebrow">Tashrif buyurganlar</span>
          <h2 className="heading-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Sayohatchilar nima deyishadi
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative glass-card p-6 sm:p-8 lg:p-10 ${
                i === 1 ? 'md:translate-y-12' : ''
              }`}
            >
              <Quote
                size={48}
                className="absolute top-6 right-6 text-secondary-container/70"
              />
              <blockquote className="font-display italic text-lg sm:text-xl md:text-2xl text-on-surface leading-relaxed">
                "{t.text}"
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary text-white grid place-items-center font-display font-bold text-lg">
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-on-surface">{t.author}</p>
                  <p className="text-sm text-on-surface-variant">{t.country}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
