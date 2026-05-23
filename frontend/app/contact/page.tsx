import type { Metadata } from 'next';
import { AppShell } from '../components/AppShell';
import { ContactView } from './ContactView';

export const metadata: Metadata = {
  title: 'Aloqa',
  description: "Qo'qon turizm xizmati bilan bog'lanish.",
};

export default function ContactPage() {
  return (
    <AppShell>
      <ContactView />
    </AppShell>
  );
}
