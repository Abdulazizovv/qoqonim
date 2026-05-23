import type { Metadata } from 'next';
import { AppShell } from '../components/AppShell';
import { StayView } from './StayView';

export const metadata: Metadata = {
  title: 'Mehmonxonalar va bron',
  description: "Qo'qon shahridagi mehmonxonalar, restoranlar va tur paketlar.",
};

export default function StayPage() {
  return (
    <AppShell>
      <StayView />
    </AppShell>
  );
}
