'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useBooking } from './booking/BookingContext';

export function CTABanner() {
  const { open } = useBooking();
  return (
    <section className="relative py-20 lg:py-28 bg-primary-container text-white overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #FCD400 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />
      <div
        aria-hidden
        className="absolute -top-32 -right-32 w-96 h-96 bg-secondary-container/20 rounded-full blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -left-32 w-96 h-96 bg-primary/40 rounded-full blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-4xl px-5 sm:px-6 lg:px-10 text-center"
      >
        <Sparkles className="mx-auto mb-6 text-secondary-container" size={36} />
        <h2 className="heading-display !text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
          Sayohatigizni boshlashga tayyormisiz?
        </h2>
        <p className="mt-6 text-white/80 text-lg max-w-2xl mx-auto">
          Bizning ekspertlarimiz siz uchun shaxsiy ekskursiya marshrutini
          tuzib beradi — Qo'qonning eng yorqin lahzalarini xotirangizga
          muhrlang.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            type="button"
            onClick={() => open({ type: 'excursion' })}
          className="btn-primary w-full sm:w-auto"
          >
            Hozir bron qilish
          </button>
          <Link href="/contact" className="btn-ghost-light w-full sm:w-auto">
            Biz bilan bog'lanish
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
