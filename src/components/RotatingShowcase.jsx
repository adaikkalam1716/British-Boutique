import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export function RotatingShowcase() {
  return (
    <section className="px-4 py-14 md:px-8 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <p className="section-kicker">Editorial Story</p>
          <h2 className="section-title">British tailoring, contemporary attitude.</h2>
          <p className="section-subtitle !mt-0 max-w-lg">
            Inspired by Westside, Zara, and H&amp;M visual language: minimal, strong, and image-led.
          </p>
          <Link to="/shop" className="premium-link inline-block">
            Discover the collection
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.1, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-4 sm:grid-cols-2"
        >
          <div className="cinematic-wrap">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80"
              alt="Editorial fashion model"
              loading="lazy"
              className="cinematic-media h-[30rem] w-full object-cover"
            />
          </div>
          <div className="cinematic-wrap sm:mt-10">
            <img
              src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=1200&q=80"
              alt="Premium fashion lookbook"
              loading="lazy"
              className="cinematic-media h-[30rem] w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
