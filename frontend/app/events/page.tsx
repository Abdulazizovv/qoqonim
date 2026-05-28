import type { Metadata } from 'next';
import { AppShell } from '../components/AppShell';
import { EventsList } from './EventsList';

export const metadata: Metadata = {
  title: 'Tadbirlar',
  description: "Qo'qondagi madaniy tadbirlar, festivallar va konsertlar.",
};

export default function EventsPage() {
  return (
    <AppShell>
      <section className="pt-28 sm:pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
          <div className="max-w-3xl mb-14">
            <span className="label-eyebrow">Kalendar</span>
            <h1 className="heading-display text-4xl md:text-5xl lg:text-6xl font-bold">
              Madaniy tadbirlar
            </h1>
            <p className="mt-5 text-on-surface-variant text-base sm:text-lg">
              Tadbirlar ro'yxati backend API'dan olinadi.
            </p>
          </div>

          <EventsList />
        </div>
      </section>
    </AppShell>
  );
}
