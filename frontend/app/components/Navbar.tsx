'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, Search, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useBooking } from './booking/BookingContext';

const NAV_LINKS = [
  { href: '/', label: 'Bosh sahifa' },
  { href: '/attractions', label: 'Joylar' },
  { href: '/stay', label: 'Mehmonxonalar' },
  { href: '/map', label: 'Xarita' },
  { href: '/events', label: 'Tadbirlar' },
  { href: '/contact', label: 'Aloqa' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { open: openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-surface/85 backdrop-blur-xl border-b border-outline-variant/40 shadow-sm'
          : 'bg-transparent',
      )}
    >
      <nav className="mx-auto max-w-7xl h-20 px-6 lg:px-10 flex items-center justify-between">
        <Link
          href="/"
          className="font-display font-bold text-primary text-2xl tracking-[0.2em] hover:opacity-80 transition-opacity"
          aria-label="Qo'qon turizm — bosh sahifa"
        >
          QOQON
        </Link>

        <ul className="hidden lg:flex items-center gap-2">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'relative px-4 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'text-primary'
                      : 'text-on-surface-variant hover:text-primary',
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-secondary-container"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:flex items-center gap-2">
          <button
            type="button"
            aria-label="Qidiruv"
            className="w-10 h-10 grid place-items-center rounded-full text-on-surface-variant hover:bg-surface-container transition-colors"
          >
            <Search size={18} />
          </button>
          <button
            type="button"
            aria-label="Til tanlash"
            className="w-10 h-10 grid place-items-center rounded-full text-on-surface-variant hover:bg-surface-container transition-colors"
          >
            <Globe size={18} />
          </button>
          <button
            type="button"
            onClick={() => openBooking({ type: 'excursion' })}
            className="btn-primary !py-2.5 !px-6 text-sm"
          >
            Bron qilish
          </button>
        </div>

        <button
          type="button"
          aria-label="Menyu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden w-10 h-10 grid place-items-center rounded-full text-primary hover:bg-surface-container"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-surface/95 backdrop-blur-xl border-b border-outline-variant/40"
          >
            <ul className="px-6 py-4 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        'block px-4 py-3 rounded-2xl text-base font-medium transition-colors',
                        isActive
                          ? 'bg-primary text-white'
                          : 'text-on-surface hover:bg-surface-container',
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openBooking({ type: 'excursion' });
                  }}
                  className="btn-primary w-full"
                >
                  Bron qilish
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
