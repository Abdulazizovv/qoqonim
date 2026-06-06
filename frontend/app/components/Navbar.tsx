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

  // Faqat bosh sahifada shaffof navbar bo'ladi
  const isHome = pathname === '/';
  const isTransparent = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const linkColor = isTransparent ? 'rgba(255,255,255,0.90)' : '#3A3520';
  const activeLinkColor = isTransparent ? '#ffffff' : '#061035';
  const iconColor = isTransparent ? 'rgba(255,255,255,0.80)' : '#3A3520';
  const iconHoverBg = isTransparent ? 'rgba(255,255,255,0.12)' : '#EFE2C6';
  const menuBtnColor = isTransparent ? 'white' : '#061035';

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-500"
      style={
        isTransparent
          ? { background: 'transparent' }
          : {
              background: 'rgba(250,240,223,0.94)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(6,16,53,0.08)',
              boxShadow: '0 1px 20px rgba(6,16,53,0.06)',
            }
      }
    >
      <nav className="mx-auto max-w-7xl h-20 px-6 lg:px-10 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Qo'qon turizm — bosh sahifa"
        >
          <span
            className="font-display font-bold text-2xl tracking-[0.2em] transition-colors duration-300"
            style={{ color: isTransparent ? '#ffffff' : '#061035' }}
          >
            QOQON
          </span>
          <span
            className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wider uppercase transition-all duration-300"
            style={
              isTransparent
                ? { background: 'rgba(240,165,0,0.25)', color: '#FFD055', border: '1px solid rgba(240,165,0,0.4)' }
                : { background: 'rgba(240,165,0,0.15)', color: '#8A6200', border: '1px solid rgba(240,165,0,0.3)' }
            }
          >
            turizm
          </span>
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="relative px-4 py-2 text-sm font-semibold transition-all duration-200 rounded-full hover:opacity-80"
                  style={{ color: isActive ? activeLinkColor : linkColor }}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full"
                      style={{ background: 'linear-gradient(90deg, #F0A500, #B5441A)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop right actions */}
        <div className="hidden lg:flex items-center gap-1.5">
          {[
            { Icon: Search, label: 'Qidiruv' },
            { Icon: Globe, label: 'Til tanlash' },
          ].map(({ Icon, label }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              className="w-10 h-10 grid place-items-center rounded-full transition-all duration-200"
              style={{ color: iconColor }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = iconHoverBg; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              <Icon size={18} />
            </button>
          ))}

          <button
            type="button"
            onClick={() => openBooking({ type: 'excursion' })}
            className={cn(
              'ml-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 active:scale-95',
            )}
            style={
              isTransparent
                ? {
                    background: 'linear-gradient(135deg, #FFD055, #F0A500)',
                    color: '#061035',
                    boxShadow: '0 4px 20px rgba(240,165,0,0.4)',
                  }
                : {
                    background: 'linear-gradient(135deg, #FFD055, #F0A500)',
                    color: '#061035',
                    boxShadow: '0 4px 16px rgba(240,165,0,0.35)',
                  }
            }
          >
            Bron qilish
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label="Menyu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden w-10 h-10 grid place-items-center rounded-full transition-all duration-200"
          style={{ color: menuBtnColor }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = iconHoverBg; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-b"
            style={{
              background: 'rgba(250,240,223,0.97)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderBottomColor: 'rgba(6,16,53,0.10)',
            }}
          >
            <ul className="px-6 py-4 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block px-4 py-3 rounded-2xl text-base font-semibold transition-colors"
                      style={
                        isActive
                          ? { background: '#061035', color: 'white' }
                          : { color: '#12100A' }
                      }
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-3">
                <button
                  type="button"
                  onClick={() => { setOpen(false); openBooking({ type: 'excursion' }); }}
                  className="w-full py-3 rounded-full font-semibold text-sm transition-all hover:scale-[1.02]"
                  style={{
                    background: 'linear-gradient(135deg, #FFD055, #F0A500)',
                    color: '#061035',
                    boxShadow: '0 4px 16px rgba(240,165,0,0.35)',
                  }}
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
