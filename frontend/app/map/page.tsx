import type { Metadata } from 'next';
import { AppShell } from '../components/AppShell';
import { MapExplorer } from './MapExplorer';

export const metadata: Metadata = {
  title: 'Xarita',
  description: "Qo'qon shahrining interaktiv turizm xaritasi.",
};

export default function MapPage() {
  return (
    <AppShell bare>
      <MapExplorer />
    </AppShell>
  );
}
