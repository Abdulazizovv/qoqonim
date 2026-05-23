import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function AppShell({
  children,
  bare = false,
}: {
  children: ReactNode;
  bare?: boolean;
}) {
  return (
    <>
      <Navbar />
      <main className={bare ? '' : 'pt-20'}>{children}</main>
      <Footer />
    </>
  );
}
