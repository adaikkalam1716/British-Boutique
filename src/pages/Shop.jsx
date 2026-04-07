import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { ProductSkeleton } from '../components/ProductSkeleton';
import { SearchAndFilter } from '../components/SearchAndFilter';
import { categories, products } from '../data/products';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const safeCategory = categories.includes(initialCategory) ? initialCategory : 'all';

  const [category, setCategory] = useState(safeCategory);
  const [searchText, setSearchText] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 450);
    return () => clearTimeout(timer);
  }, [category, searchText]);

  useEffect(() => {
    const nextCategory = categories.includes(initialCategory) ? initialCategory : 'all';
    setCategory(nextCategory);
  }, [initialCategory]);

  useEffect(() => {
    if (category === 'all') {
      setSearchParams({});
      return;
    }
    setSearchParams({ category });
  }, [category, setSearchParams]);

  const visibleProducts = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory = category === 'all' ? true : product.category === category;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.tag.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  }, [category, searchText]);

  return (
    <section className="px-4 pb-10 pt-32 md:px-8 md:pt-40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <p className="section-kicker">Shop</p>
          <h1 className="section-title !text-4xl md:!text-6xl">Find your next favorite look</h1>
          <p className="section-subtitle">Use filters and live search to discover styles tailored to your vibe.</p>
        </motion.div>

        <SearchAndFilter
          searchText={searchText}
          onSearchText={setSearchText}
          category={category}
          onCategoryChange={setCategory}
          count={visibleProducts.length}
        />

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 6 }).map((_, index) => <ProductSkeleton key={index} />)
            : visibleProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  className={`${index % 3 === 1 ? 'editorial-offset-a' : ''} ${index % 3 === 2 ? 'editorial-offset-b' : ''}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
        </div>

        {!isLoading && visibleProducts.length === 0 && (
          <div className="mt-10 border-y border-black/10 py-8 text-center text-sm text-muted dark:border-white/15">
            No products match your search. Try a different keyword.
          </div>
        )}
      </div>
    </section>
  );
}
