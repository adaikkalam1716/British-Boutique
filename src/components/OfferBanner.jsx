import { motion } from 'framer-motion';

const lines = ['Flat 50% Off On Select Styles', 'Buy 2 Get 1 On New Season Fits'];

export function OfferBanner() {
  return (
    <section className="border-b border-black/10 px-4 py-14 dark:border-white/15 md:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="section-kicker"
        >
          Current Offers
        </motion.p>

        <div className="mt-5 space-y-2">
          {lines.map((line, index) => (
            <motion.h3
              key={line}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: index * 0.08, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl font-semibold leading-none text-main sm:text-4xl md:text-5xl"
            >
              {line}
            </motion.h3>
          ))}
        </div>
      </div>
    </section>
  );
}
