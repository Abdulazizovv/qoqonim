'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { CalendarDays, MapPin, Ticket } from 'lucide-react';
import { api } from '@/lib/api';
import type { EventItem } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export function EventsList() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    api.events
      .list({ upcoming: true })
      .then((res) => {
        if (!cancelled) {
          setEvents(res.results);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setEvents([]);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-[28rem] rounded-3xl bg-surface-container animate-pulse" />
        ))}
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="rounded-3xl border border-outline-variant/40 bg-surface-container-low p-10 text-center">
        <h2 className="font-display text-2xl font-bold text-on-surface">
          Hozircha tadbirlar kiritilmagan
        </h2>
        <p className="mt-2 text-on-surface-variant">
          Tadbir qo'shilganda bu sahifa avtomatik yangilanadi.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {events.map((event) => (
        <article
          key={event.slug}
          className="group glass-card overflow-hidden flex flex-col transition-transform hover:-translate-y-2"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-surface-container">
            {event.image && (
              <Image
                src={event.image}
                alt={event.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            )}
            <div className="absolute top-4 right-4 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-secondary-container text-primary text-xs font-bold">
              <Ticket size={12} />
              {event.is_free ? 'Bepul' : `${Number(event.price).toLocaleString('uz-UZ')} so'm`}
            </div>
          </div>
          <div className="p-6 flex flex-col gap-3 flex-1">
            <h3 className="font-display text-2xl font-bold">{event.title}</h3>
            <p className="text-sm text-on-surface-variant flex-1 line-clamp-3">
              {event.description}
            </p>
            <div className="flex flex-col gap-1 pt-3 border-t border-outline-variant/40 text-sm">
              <span className="inline-flex items-center gap-2 text-on-surface-variant">
                <CalendarDays size={14} />
                {formatDate(event.start_date)}
              </span>
              <span className="inline-flex items-center gap-2 text-on-surface-variant">
                <MapPin size={14} />
                {event.location}
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
