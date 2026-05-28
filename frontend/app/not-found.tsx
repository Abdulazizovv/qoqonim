import Link from 'next/link';
import { AppShell } from './components/AppShell';

export default function NotFound() {
  return (
    <AppShell>
      <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-5 sm:px-6 py-28 sm:py-32">
        <p className="font-display text-8xl sm:text-[9rem] md:text-[12rem] font-black leading-none text-primary/15 select-none">
          404
        </p>
        <span className="label-eyebrow -mt-10">Yo'lda adashdik</span>
        <h1 className="heading-display text-4xl md:text-5xl font-bold max-w-xl">
          Bu sahifa topilmadi
        </h1>
        <p className="mt-5 max-w-md text-on-surface-variant">
          Kerakli sahifa o'chirilgan yoki manzil noto'g'ri kiritilgan bo'lishi mumkin.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link href="/" className="btn-primary">
            Bosh sahifaga qaytish
          </Link>
          <Link href="/attractions" className="btn-ghost">
            Joylarni ko'rish
          </Link>
        </div>
      </section>
    </AppShell>
  );
}
