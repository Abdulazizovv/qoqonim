'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { api } from '@/lib/api';
import type { AttractionListItem } from '@/lib/types';

export function MapPreview() {
  const [items, setItems] = useState<AttractionListItem[]>([]);

  useEffect(() => {
    let cancelled = false;

    api.attractions
      .list({ ordering: '-rating' })
      .then((res) => {
        if (!cancelled) {
          setItems(res.results.slice(0, 2));
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const previewImage = items.find((item) => item.image)?.image ?? '/images/jome.jpg';

  return (
    <section className="relative py-24 lg:py-32 bg-primary-container text-white overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/20 group bg-primary"
        >
          <Image
            src={previewImage}
            alt="Qo'qon xaritasi uchun joy rasmi"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-container/85 via-transparent to-transparent" />

          {items.map((item, i) => (
            <motion.div
              key={item.slug}
              animate={{ y: [0, i === 0 ? -8 : -6, 0] }}
              transition={{ duration: i === 0 ? 3 : 2.6, repeat: Infinity, delay: i * 0.35 }}
              className={i === 0 ? 'absolute top-[35%] left-[40%]' : 'absolute top-[60%] left-[65%]'}
            >
              <div className="w-12 h-12 rounded-full bg-secondary-container shadow-gold grid place-items-center ring-4 ring-white/30">
                <MapPin size={20} className="text-primary" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="label-eyebrow !text-secondary-container">
            Interaktiv xarita
          </span>
          <h2 className="heading-display !text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Joylarni xaritada ko'ring
          </h2>
          <p className="mt-5 text-white/75 text-lg leading-relaxed max-w-xl">
            Xaritadagi markerlar admin panelga kiritilgan joylar koordinatalari
            asosida chiqadi. Hozir bazada {items.length} ta joy ko'rsatilmoqda.
          </p>
          <Link href="/map" className="btn-primary mt-10 group">
            Xaritani ochish
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
