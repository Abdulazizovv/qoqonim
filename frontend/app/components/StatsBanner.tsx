'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Landmark, MapPin, Users } from 'lucide-react';
import { api } from '@/lib/api';
import { formatSum } from '@/lib/utils';

interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  sublabel: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
  bg: string;
}

function makeItems(years: number, places: number, visits: number): StatItem[] {
  return [
    {
      value: years,
      suffix: '+',
      label: 'Yillik',
      sublabel: 'Tarix',
      Icon: Landmark,
      color: '#F0A500',
      bg: 'rgba(240,165,0,0.12)',
    },
    {
      value: places,
      suffix: '',
      label: 'Tarixiy',
      sublabel: 'Joylar',
      Icon: MapPin,
      color: '#10856A',
      bg: 'rgba(10,94,74,0.12)',
    },
    {
      value: visits,
      suffix: '+',
      label: 'Yillik',
      sublabel: 'Tashrif',
      Icon: Users,
      color: '#B5441A',
      bg: 'rgba(181,68,26,0.12)',
    },
  ];
}

const DEFAULT_ITEMS = makeItems(2200, 0, 0);

function CountUp({ to, duration = 1.8 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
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
    api.stats().then((s) => {
      if (!cancelled) setItems(makeItems(s.years_of_history, s.attractions_count, s.total_visits));
    }).catch(() => {});
    return () => { cancelled = true; };
  }, []);

  return (
    <div
      className="rounded-3xl px-4 sm:px-8 py-6 sm:py-8 grid grid-cols-3 gap-0 border"
      style={{
        background: 'rgba(255,255,255,0.82)',
        backdropFilter: 'blur(24px)',
        borderColor: 'rgba(255,255,255,0.7)',
        boxShadow: '0 4px 24px rgba(6,16,53,0.08), 0 24px 64px -12px rgba(6,16,53,0.16), inset 0 1px 0 rgba(255,255,255,0.9)',
      }}
    >
      {items.map((item, i) => (
        <motion.div
          key={item.sublabel}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className={`relative flex flex-col items-center text-center px-2 sm:px-6 py-2 ${i < items.length - 1 ? 'border-r' : ''}`}
          style={{ borderColor: 'rgba(6,16,53,0.08)' }}
        >
          {/* Icon */}
          <div
            className="hidden sm:grid w-10 h-10 place-items-center rounded-2xl mb-3"
            style={{ background: item.bg }}
          >
            <item.Icon size={18} className="transition-none" style={{ color: item.color } as React.CSSProperties} />
          </div>

          {/* Number */}
          <p className="font-display font-bold text-xl sm:text-3xl md:text-4xl lg:text-[2.75rem] leading-none" style={{ color: '#061035' }}>
            <CountUp to={item.value} />
            {item.suffix && <span style={{ color: item.color }}>{item.suffix}</span>}
          </p>

          {/* Label */}
          <p className="mt-2 text-[0.58rem] sm:text-[0.65rem] md:text-xs font-semibold tracking-widest uppercase" style={{ color: '#6E6448' }}>
            {item.label}
          </p>
          <p className="text-[0.58rem] sm:text-[0.65rem] md:text-xs font-bold tracking-widest uppercase" style={{ color: '#12100A' }}>
            {item.sublabel}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
