import { motion } from 'framer-motion';
import { MapPin, MessageCircleMore, Phone, Store } from 'lucide-react';
import { storeInfo } from '../data/storeInfo';

export default function Contact() {
  return (
    <section className="px-4 pb-12 pt-32 md:px-8 md:pt-40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <p className="section-kicker">Contact</p>
          <h1 className="section-title">Visit {storeInfo.name}</h1>
          <p className="section-subtitle">Drop by our Namakkal store or connect instantly on WhatsApp.</p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.aside
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-display text-5xl font-semibold leading-none text-main">Let&apos;s connect</h2>
            <div className="mt-6 space-y-4 text-sm text-muted">
              <p className="flex items-center gap-2"><Store size={16} /> {storeInfo.name}</p>
              <p className="flex items-start gap-2"><MapPin size={16} className="mt-0.5" /> {storeInfo.address}</p>
              <p className="flex items-center gap-2"><Phone size={16} /> {storeInfo.phone}</p>
            </div>

            <a
              href={`https://wa.me/${storeInfo.whatsapp}?text=Hi%2C%20I%20want%20to%20visit%20your%20store.`}
              target="_blank"
              rel="noreferrer"
              className="btn-micro mt-8 inline-flex items-center gap-2 border border-black bg-black px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white dark:border-white dark:bg-white dark:text-black"
            >
              <MessageCircleMore size={15} /> Chat on WhatsApp
            </a>

            <p className="mt-6 text-xs uppercase tracking-[0.16em] text-muted">
              Store Hours: Mon - Sat, 10:00 AM - 9:30 PM
            </p>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="border border-black/10 p-2 dark:border-white/15"
          >
            <iframe
              src={storeInfo.googleMapsEmbed}
              title={`${storeInfo.name} location in Namakkal`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[500px] w-full border-0"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
