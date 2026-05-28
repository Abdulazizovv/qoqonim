'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { api } from '@/lib/api';
import { StatsBanner } from './StatsBanner';

const FALLBACK_HERO_IMAGE = '/images/jome.jpg';

export function HeroSection() {
  const [heroImage, setHeroImage] = useState(FALLBACK_HERO_IMAGE);

  useEffect(() => {
    let cancelled = false;

    api.attractions
      .featured()
      .then((items) => {
        const image = items.find((item) => item.image)?.image;
        if (!cancelled && image) {
          setHeroImage(image);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="relative w-full min-h-[760px] md:min-h-screen overflow-hidden bg-primary">
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center scale-105 will-change-transform"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-primary/55 via-primary/15 to-surface"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 pt-32 pb-12 md:pt-44 md:pb-40 flex flex-col items-center text-center min-h-[760px] md:min-h-screen justify-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block px-4 sm:px-5 py-2 mb-6 sm:mb-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-[0.68rem] sm:text-xs font-semibold tracking-[0.22em] sm:tracking-[0.3em] uppercase"
        >
          O'zbekiston · Farg'ona vodiysi
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-bold text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] leading-[1.05] tracking-tight max-w-5xl text-balance"
        >
          Qo'qon - <span className="italic text-secondary-container">2200</span>{' '}
          yillik tarix
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-5 sm:mt-6 max-w-2xl text-white/85 text-sm sm:text-base md:text-lg leading-relaxed"
        >
          Saroylar, masjidlar, madrasalar va Ipak yo'li merosi bilan tanishing.
          Qo'qonning diqqatga sazovor joylari, xaritasi va sayohat xizmatlari
          bir joyda jamlangan.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto"
        >
          <Link href="/attractions" className="btn-primary group">
            Joylarni ko'rish
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
          <Link href="/map" className="btn-ghost-light group">
            <Play size={18} className="fill-current" />
            Xaritadan boshlash
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 w-full max-w-5xl md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-0 md:translate-y-1/2 md:w-[min(100%-3rem,64rem)]"
        >
          <StatsBanner />
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute bottom-44 left-10 text-white/60 text-xs tracking-[0.3em] rotate-[-90deg] origin-bottom-left"
      >
        SCROLL
      </motion.div>
    </section>
  );
}
