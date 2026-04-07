import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const categories = [
  {
    title: 'Men',
    query: 'men',
    image:
      'https://images.unsplash.com/photo-1610652492500-ded49ceeb378?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Women',
    query: 'women',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Kids',
    query: 'kids',
    image:
      'https://images.unsplash.com/photo-1519238359922-989348752efb?auto=format&fit=crop&w=1400&q=80',
  },
];

export function CategoriesSection() {
  return (
    <section className="px-4 py-14 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="section-title !text-4xl md:!text-5xl">Shop by Category</h2>
          <Link to="/shop" className="premium-link">
            View all
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {categories.map((category, index) => (
            <motion.article
              key={category.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link to={`/shop?category=${category.query}`} className="group block">
                <div className="cinematic-wrap overflow-hidden">
                  <img
                    src={category.image}
                    alt={`${category.title} fashion`}
                    loading="lazy"
                    className="cinematic-media h-[26rem] w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between border-b border-black/15 pb-3 dark:border-white/20">
                  <h3 className="font-display text-3xl font-semibold text-main">{category.title}</h3>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-main">Explore</span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
