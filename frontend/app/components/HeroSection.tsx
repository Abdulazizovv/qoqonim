'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Star, Compass } from 'lucide-react';
import { api } from '@/lib/api';
import { StatsBanner } from './StatsBanner';

const FALLBACK_HERO_IMAGE = '/images/jome.jpg';

export function HeroSection() {
  const [heroImage, setHeroImage] = useState(FALLBACK_HERO_IMAGE);

  useEffect(() => {
    let cancelled = false;
    api.attractions.featured()
      .then((items) => {
        const img = items.find((i) => i.image)?.image;
        if (!cancelled && img) setHeroImage(img);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  return (
    <section className="relative w-full min-h-[760px] md:min-h-screen overflow-hidden" style={{ background: '#061035' }}>

      {/* Hero image */}
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center scale-[1.04] will-change-transform"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* Layered overlays for depth */}
      <div aria-hidden className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(6,16,53,0.82) 0%, rgba(6,16,53,0.28) 45%, rgba(250,240,223,1) 100%)' }} />
      <div aria-hidden className="absolute inset-0" style={{ background: 'linear-gradient(105deg, rgba(6,16,53,0.6) 0%, transparent 60%)' }} />

      {/* Warm amber vignette at bottom corners */}
      <div aria-hidden className="absolute bottom-0 left-0 w-[400px] h-[300px] opacity-30 pointer-events-none" style={{ background: 'radial-gradient(ellipse at bottom left, rgba(240,165,0,0.35) 0%, transparent 70%)' }} />
      <div aria-hidden className="absolute top-1/3 right-0 w-[350px] h-[350px] opacity-20 pointer-events-none" style={{ background: 'radial-gradient(ellipse at right, rgba(10,94,74,0.4) 0%, transparent 70%)' }} />

      {/* Decorative dot grid */}
      <div aria-hidden className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #F0A500 1px, transparent 0)', backgroundSize: '36px 36px' }} />

      {/* ── CONTENT ── */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 pt-32 md:pt-44 pb-16 md:pb-44 flex flex-col items-center text-center min-h-[760px] md:min-h-screen justify-center">

        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 mb-8 sm:mb-10 px-5 py-2.5 rounded-full border"
          style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(240,165,0,0.3)', backdropFilter: 'blur(16px)' }}
        >
          <span className="relative flex h-2 w-2 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: '#F0A500' }} />
            <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: '#F0A500' }} />
          </span>
          <span className="text-white/85 text-[0.68rem] sm:text-xs font-bold tracking-[0.28em] uppercase">
            O'zbekiston · Farg'ona vodiysi
          </span>
          <MapPin size={12} style={{ color: '#F0A500' }} />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="font-display font-bold text-white leading-[1.05] tracking-tight max-w-5xl text-balance text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem]"
        >
          Qo'qon —{' '}
          <span className="gradient-text-gold italic">2200</span>{' '}
          <br className="hidden sm:block" />
          yillik tarix
        </motion.h1>

        {/* Ornamental divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-7 flex items-center gap-3"
        >
          <span className="w-12 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(240,165,0,0.6))' }} />
          <Compass size={16} style={{ color: '#F0A500' }} />
          <span className="w-12 h-px" style={{ background: 'linear-gradient(90deg, rgba(240,165,0,0.6), transparent)' }} />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.38 }}
          className="mt-6 max-w-xl text-white/75 text-sm sm:text-base md:text-lg leading-relaxed"
        >
          Saroylar, masjidlar, madrasalar va Ipak yo'li merosi bilan tanishing.
          Sayohat xizmatlari bir joyda jamlangan.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.52 }}
          className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto"
        >
          <Link href="/attractions" className="btn-primary group text-[0.9rem]">
            Joylarni ko'rish
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1.5" />
          </Link>
          <Link href="/map" className="btn-ghost-light text-[0.9rem]">
            <MapPin size={17} />
            Xaritadan boshlash
          </Link>
        </motion.div>

        {/* Floating rating card */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="hidden lg:flex absolute right-10 top-[42%] flex-col items-center gap-2 rounded-2xl px-4 py-3.5 border"
          style={{ background: 'rgba(6,16,53,0.55)', borderColor: 'rgba(240,165,0,0.25)', backdropFilter: 'blur(20px)' }}
        >
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={13} className="fill-[#F0A500] text-[#F0A500]" />
            ))}
          </div>
          <p className="text-white font-bold text-sm">4.9 / 5.0</p>
          <p className="text-white/50 text-[10px] tracking-wide">Sayohatchilar bahosi</p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          aria-hidden
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:flex absolute bottom-52 left-10 flex-col items-center gap-3"
        >
          <div className="w-px h-14 rounded-full" style={{ background: 'linear-gradient(to bottom, rgba(240,165,0,0.6), transparent)' }} />
          <span className="text-[10px] tracking-[0.4em] text-white/40 rotate-[-90deg] origin-center whitespace-nowrap">SCROLL</span>
        </motion.div>

        {/* Stats banner */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.68 }}
          className="mt-14 w-full max-w-5xl md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-0 md:translate-y-1/2 md:w-[min(100%-3rem,64rem)]"
        >
          <StatsBanner />
        </motion.div>
      </div>
    </section>
  );
}
