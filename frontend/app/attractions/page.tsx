import type { Metadata } from 'next';
import { AppShell } from '../components/AppShell';
import { AttractionsHero } from './components/AttractionsHero';
import { AttractionsBrowser } from './components/AttractionsBrowser';

export const metadata: Metadata = {
  title: 'Joylar',
  description: "Qo'qonning eng nodir tarixiy, diniy, tabiiy va gastronomik joylari.",
};

export default function AttractionsPage() {
  return (
    <AppShell bare>
      <AttractionsHero />
      <AttractionsBrowser />
    </AppShell>
  );
}
