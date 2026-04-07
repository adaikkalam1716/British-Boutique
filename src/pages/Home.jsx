import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CategoriesSection } from '../components/CategoriesSection';
import { HeroSection } from '../components/HeroSection';
import { OfferBanner } from '../components/OfferBanner';
import { ProductCard } from '../components/ProductCard';
import { ProductSkeleton } from '../components/ProductSkeleton';
import { RotatingShowcase } from '../components/RotatingShowcase';
import { featuredProducts } from '../data/products';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <HeroSection />
      <OfferBanner />
      <CategoriesSection />
      <RotatingShowcase />

      <section className="px-4 py-10 md:px-8 md:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="section-kicker">Featured Picks</p>
              <h2 className="section-title !mt-1 !text-4xl md:!text-5xl">Fresh arrivals curated for you</h2>
            </div>
            <Link to="/shop" className="premium-link">
              Explore shop
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {isLoading
              ? Array.from({ length: 6 }).map((_, index) => <ProductSkeleton key={index} />)
              : featuredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    className={`${index % 3 === 1 ? 'editorial-offset-a' : ''} ${index % 3 === 2 ? 'editorial-offset-b' : ''}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: index * 0.08, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
          </div>
        </div>
      </section>
    </>
  );
}
