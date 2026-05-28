'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '@/lib/api';

export function ContactView() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setLoading(true);
    try {
      await api.contact.send({
        name: String(fd.get('name') ?? ''),
        email: String(fd.get('email') ?? ''),
        phone: String(fd.get('phone') ?? ''),
        subject: String(fd.get('subject') ?? ''),
        message: String(fd.get('message') ?? ''),
      });
      toast.success("Murojaatingiz qabul qilindi. Tez orada javob beramiz.");
      form.reset();
    } catch (err) {
      toast.error("Yuborishda xatolik. Iltimos, qaytadan urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="pt-28 sm:pt-32 pb-20 sm:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="label-eyebrow">Aloqa</span>
          <h1 className="heading-display text-4xl md:text-5xl lg:text-6xl font-bold">
            Biz bilan bog'laning
          </h1>
          <p className="mt-5 text-on-surface-variant text-base sm:text-lg">
            Sayohatingiz haqida savol bormi? Yozing — 24 soat ichida javob beramiz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            {[
              {
                Icon: Mail,
                label: 'Email',
                value: 'info@qoqon-tourism.uz',
                href: 'mailto:info@qoqon-tourism.uz',
              },
              {
                Icon: Phone,
                label: 'Telefon',
                value: '+998 73 542 12 34',
                href: 'tel:+998735421234',
              },
              {
                Icon: MapPin,
                label: 'Manzil',
                value: "Istiqlol ko'chasi 1, Qo'qon shahri",
                href: '/map',
              },
            ].map(({ Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="block glass-card p-6 hover:shadow-glass transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary text-white grid place-items-center shrink-0">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">
                      {label}
                    </p>
                    <p className="font-display text-lg font-semibold mt-0.5">{value}</p>
                  </div>
                </div>
              </a>
            ))}
          </motion.aside>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass-card p-5 sm:p-8 lg:p-10 space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field name="name" label="Ismingiz" required />
              <Field name="email" label="Email" type="email" required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field name="phone" label="Telefon" type="tel" />
              <Field name="subject" label="Mavzu" required />
            </div>
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">
                Xabar *
              </span>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Sayohat rejangiz haqida..."
                className="mt-2 w-full border border-outline-variant rounded-3xl px-5 py-4 text-sm bg-white/40 focus:outline-none focus:border-primary placeholder:text-on-surface-variant/60"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-60 disabled:cursor-wait"
            >
              {loading ? 'Yuborilmoqda…' : (
                <>
                  Yuborish
                  <Send size={16} />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = 'text',
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">
        {label} {required ? '*' : ''}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full border border-outline-variant rounded-full px-5 py-3 text-sm bg-white/40 focus:outline-none focus:border-primary"
      />
    </label>
  );
}
