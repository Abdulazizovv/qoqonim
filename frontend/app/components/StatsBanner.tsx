'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { api } from '@/lib/api';
import { formatSum } from '@/lib/utils';

interface StatItem {
  value: number;
  suffix?: string;
  label: string;
}

const DEFAULT_ITEMS: StatItem[] = [
  { value: 2200, suffix: '+', label: 'Yillik tarix' },
  { value: 0, suffix: '', label: 'Joylar' },
  { value: 0, suffix: '+', label: 'Tashriflar' },
];

function CountUp({ to, duration = 1.6 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return <span ref={ref}>{formatSum(value)}</span>;
}

export function StatsBanner() {
  const [items, setItems] = useState<StatItem[]>(DEFAULT_ITEMS);

  useEffect(() => {
    let cancelled = false;

    api
      .stats()
      .then((stats) => {
        if (cancelled) return;
        setItems([
          { value: stats.years_of_history, suffix: '+', label: 'Yillik tarix' },
          { value: stats.attractions_count, suffix: '', label: 'Joylar' },
          { value: stats.total_visits, suffix: '+', label: 'Tashriflar' },
        ]);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="glass-panel px-5 sm:px-10 py-5 sm:py-8 grid grid-cols-3 gap-2 sm:gap-2">
      {items.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="text-center border-r last:border-r-0 border-outline-variant/40"
        >
          <p className="font-display font-bold text-xl sm:text-3xl md:text-4xl lg:text-5xl text-primary">
            <CountUp to={item.value} />
            {item.suffix && (
              <span className="text-secondary">{item.suffix}</span>
            )}
          </p>
          <p className="mt-1 text-on-surface-variant text-[0.62rem] sm:text-xs md:text-sm font-medium tracking-wide sm:tracking-wider uppercase">
            {item.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
