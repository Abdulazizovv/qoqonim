'use client';

import { motion } from 'framer-motion';

export function AttractionsHero() {
  return (
    <section className="relative w-full h-[500px] sm:h-[600px] lg:h-[707px] overflow-hidden bg-primary">
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=2400&q=80')",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/20 to-surface"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 h-full flex flex-col justify-end pb-16 sm:pb-24 lg:pb-32">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="label-eyebrow !text-secondary-container"
        >
          Joylar to'plami
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-bold text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5rem] leading-[1.05] max-w-4xl text-balance"
        >
          Farg'ona vodiysining qalbi
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-5 sm:mt-6 max-w-2xl text-white/85 text-sm sm:text-base md:text-lg leading-relaxed"
        >
          Saroylar, masjidlar, madrasalar, ipak fabrikalari va xon
          dahmalari — har bir joy o'z hikoyasini sizga aytib beradi.
        </motion.p>
      </div>
    </section>
  );
}
