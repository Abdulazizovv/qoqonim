import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: {
    default: "Qo'qon — 2200 yillik tarix",
    template: "%s | Qo'qon Turizm",
  },
  description:
    "Qo'qon shahar hokimligining rasmiy turizm portali. Tarixiy joylar, mehmonxonalar, marshrutlar, tadbirlar va xarita.",
  keywords: [
    "Qo'qon",
    'Kokand',
    'turizm',
    "O'zbekiston",
    "Farg'ona vodiysi",
    'Xudoyorxon saroyi',
    'Jome masjidi',
  ],
  openGraph: {
    title: "Qo'qon — 2200 yillik tarix",
    description: "Farg'ona vodiysining qalbi — Qo'qon shahriga sayohat",
    locale: 'uz_UZ',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined"
        />
      </head>
      <body className="min-h-screen bg-background text-on-surface antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
