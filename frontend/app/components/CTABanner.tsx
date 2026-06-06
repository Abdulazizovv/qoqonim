'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Phone, Shield, Clock, Star } from 'lucide-react';
import { useBooking } from './booking/BookingContext';

const FEATURES = [
  { Icon: Shield, label: 'Rasmiy portal', desc: 'Shahar hokimligi tasdiqida', color: '#F0A500' },
  { Icon: Clock, label: '24 soat javob', desc: "Tez va aniq ma'lumot", color: '#10856A' },
  { Icon: Star, label: 'Eng yaxshi gidlar', desc: '4.9/5 reyting', color: '#B5441A' },
];

export function CTABanner() {
  const { open } = useBooking();

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" style={{ background: '#061035' }}>

      {/* Rich multi-color radial gradients */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full opacity-15 blur-[80px]" style={{ background: 'radial-gradient(circle, #F0A500, transparent)' }} />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full opacity-12 blur-[80px]" style={{ background: 'radial-gradient(circle, #0A5E4A, transparent)' }} />
        <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full opacity-10 blur-[60px]" style={{ background: 'radial-gradient(circle, #B5441A, transparent)' }} />
      </div>

      {/* Dot grid */}
      <div aria-hidden className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #F0A500 1px, transparent 0)', backgroundSize: '28px 28px' }} />

      {/* Decorative rings */}
      <div aria-hidden className="absolute -right-32 -top-32 w-[500px] h-[500px] rounded-full border opacity-10 pointer-events-none" style={{ borderColor: '#F0A500' }} />
      <div aria-hidden className="absolute -right-12 -top-12 w-[280px] h-[280px] rounded-full border opacity-8 pointer-events-none" style={{ borderColor: '#F0A500' }} />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left: Main content */}
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="label-eyebrow-light"
            >
              Sayohat Xizmati
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display font-bold text-white leading-[1.08] text-balance text-4xl md:text-5xl lg:text-[3.25rem]"
            >
              Sayohatigizni{' '}
              <span className="gradient-text-gold italic">boshlashga</span>{' '}
              tayyormisiz?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 text-white/65 text-lg leading-relaxed max-w-lg"
            >
              Ekspertlarimiz shaxsiy ekskursiya marshrutini tuzib beradi —
              Qo'qonning eng yorqin lahzalarini xotirangizga muhrlang.
            </motion.p>

            {/* Feature badges */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              {FEATURES.map(({ Icon, label, desc, color }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border"
                  style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.10)' }}
                >
                  <div
                    className="w-7 h-7 grid place-items-center rounded-xl flex-shrink-0"
                    style={{ background: `${color}20` }}
                  >
                    <Icon size={14} style={{ color }} />
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold">{label}</p>
                    <p className="text-white/45 text-[10px]">{desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <button
                type="button"
                onClick={() => open({ type: 'excursion' })}
                className="btn-primary group"
              >
                <Calendar size={17} />
                Hozir bron qilish
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
              </button>
              <Link href="/contact" className="btn-ghost-light">
                <Phone size={17} />
                Bog'lanish
              </Link>
            </motion.div>
          </div>

          {/* Right: Stats card */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div
              className="rounded-3xl p-7 space-y-4 border"
              style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.10)', backdropFilter: 'blur(12px)' }}
            >
              {/* Top badge */}
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold"
                style={{ background: 'rgba(240,165,0,0.15)', color: '#F0A500', border: '1px solid rgba(240,165,0,0.2)' }}
              >
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#F0A500' }} />
                Faol xizmat
              </div>

              {[
                { emoji: '🏛️', title: 'Tarixiy saroylar', desc: '7 ta saroy va qo\'rg\'on', accent: '#F0A500' },
                { emoji: '🕌', title: 'Muqaddas joylar', desc: '12 ta masjid va madrasa', accent: '#10856A' },
                { emoji: '🛤️', title: 'Ipak yo\'li marshrutlari', desc: '3 ta ekskursiya turi', accent: '#B5441A' },
              ].map(({ emoji, title, desc, accent }) => (
                <div
                  key={title}
                  className="flex items-center gap-4 p-3 rounded-2xl transition-colors"
                  style={{ background: 'rgba(255,255,255,0.04)' }}
                >
                  <div
                    className="w-11 h-11 rounded-2xl grid place-items-center text-xl flex-shrink-0 border"
                    style={{ background: `${accent}15`, borderColor: `${accent}20` }}
                  >
                    {emoji}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{title}</p>
                    <p className="text-white/45 text-xs mt-0.5">{desc}</p>
                  </div>
                  <div className="ml-auto w-1.5 h-8 rounded-full flex-shrink-0" style={{ background: `linear-gradient(to bottom, ${accent}, transparent)` }} />
                </div>
              ))}

              {/* Bottom */}
              <div className="pt-3 border-t flex items-center gap-3" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                <div className="flex -space-x-2">
                  {['#F0A500', '#10856A', '#B5441A'].map((c) => (
                    <div key={c} className="w-7 h-7 rounded-full ring-2 ring-[#061035]" style={{ background: c }} />
                  ))}
                </div>
                <p className="text-white/50 text-xs">
                  <span className="text-white/80 font-semibold">24 soat</span> ichida javob
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
