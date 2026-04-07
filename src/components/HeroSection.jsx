import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { storeInfo } from '../data/storeInfo';
import { useParallax } from '../hooks/useParallax';

const heroEase = [0.22, 1, 0.36, 1];

const slides = [
  {
    kicker: 'London Edit',
    title: 'Quiet luxury',
    highlight: 'for modern wardrobes',
    subtitle:
      'A cinematic curation of refined silhouettes for men, women, and kids.',
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2200&q=80',
  },
  {
    kicker: 'Runway Mood',
    title: 'Editorial fashion',
    highlight: 'without compromise',
    subtitle:
      'Minimal pieces with elevated textures and timeless tailoring.',
    image:
      'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=2200&q=80',
  },
  {
    kicker: 'Seasonal Drop',
    title: 'Crafted details',
    highlight: 'cinematic presence',
    subtitle:
      'Discover premium looks built for statement days and elegant nights.',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=2200&q=80',
  },
];

export function HeroSection() {
  const parallaxOffset = useParallax(0.2);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5600);

    return () => clearInterval(timer);
  }, []);

  const activeSlide = slides[activeIndex];

  return (
    <section className="relative isolate min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <motion.div
            key={slide.image}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
            animate={{
              opacity: index === activeIndex ? 1 : 0,
              scale: index === activeIndex ? 1.07 : 1.12,
              y: index === activeIndex ? parallaxOffset * -0.04 : 0,
            }}
            transition={{ duration: 1.35, ease: heroEase }}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/35" />
        <div className="hero-noise" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-end px-4 pb-20 pt-32 md:px-8 md:pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.image}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.75, ease: heroEase }}
            className="max-w-3xl text-white"
          >
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/80">
              {activeSlide.kicker} · {storeInfo.city}
            </p>

            <h1 className="hero-slide-title max-w-2xl">
              {activeSlide.title}
              <br />
              <span className="hero-emphasis">{activeSlide.highlight}</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/85 md:text-base">
              {activeSlide.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-micro btn-primary border-white bg-white text-black">
                Shop Collection
              </Link>
              <Link to="/contact" className="btn-micro btn-outline-light">
                Visit Store
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-10 left-4 z-20 flex items-center gap-2 md:left-8">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Show slide ${index + 1}`}
            className={`btn-micro h-[2px] transition ${
              index === activeIndex ? 'w-16 bg-white' : 'w-8 bg-white/45 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
