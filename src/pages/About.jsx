import { motion } from 'framer-motion';
import { storeInfo } from '../data/storeInfo';

const storyImages = [
  'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1200&q=80',
];

const values = [
  'Craft with Purpose',
  'Inclusive Fashion',
  'Local Pride, Global Style',
];

export default function About() {
  return (
    <section className="px-4 pb-12 pt-32 md:px-8 md:pt-40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <p className="section-kicker">About Us</p>
          <h1 className="section-title">The story behind {storeInfo.name}</h1>
          <p className="section-subtitle">
            Rooted in Namakkal and inspired by global fashion editorials, our collections blend craftsmanship, comfort, and a modern silhouette.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.article
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-display text-5xl font-semibold leading-none text-main md:text-6xl">Our Brand Story</h2>
            <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
              What began as a neighborhood fashion dream in Namakkal evolved into a premium destination for families across Tamil Nadu. At {storeInfo.name}, we focus on elevated everyday wear, festive edits, and trend-aware pieces that remain timeless.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
              We believe great style should feel effortless. Every collection is handpicked so customers can build complete looks with confidence.
            </p>

            <div className="mt-10 space-y-3 border-t border-black/10 pt-6 dark:border-white/15">
              {values.map((value) => (
                <p key={value} className="text-sm font-semibold uppercase tracking-[0.2em] text-main">
                  {value}
                </p>
              ))}
            </div>
          </motion.article>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {storyImages.map((image, index) => (
              <motion.div
                key={image}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="cinematic-wrap"
              >
                <img
                  src={image}
                  alt={`${storeInfo.name} store visual`}
                  loading="lazy"
                  className="cinematic-media h-56 w-full object-cover sm:h-64"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
