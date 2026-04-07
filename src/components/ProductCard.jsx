import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR, titleCase } from '../utils/format';

const springConfig = { stiffness: 170, damping: 18, mass: 0.45 };

export function ProductCard({ product }) {
  const { addToCart } = useCart();

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(45);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlareOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const glareOpacity = useSpring(rawGlareOpacity, { ...springConfig, stiffness: 120 });

  const glare = useMotionTemplate`radial-gradient(circle at ${mouseX}% ${mouseY}%, rgba(255,255,255,0.36), transparent 58%)`;

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawRotateX.set((py - 0.5) * -9);
    rawRotateY.set((px - 0.5) * 10);
    rawGlareOpacity.set(1);
    mouseX.set(px * 100);
    mouseY.set(py * 100);
  };

  const resetTilt = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawGlareOpacity.set(0);
    mouseX.set(50);
    mouseY.set(45);
  };

  return (
    <article className="group">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        style={{
          transformStyle: 'preserve-3d',
          rotateX,
          rotateY,
          willChange: 'transform',
        }}
        whileHover={{ y: -5, scale: 1.01 }}
        transition={{ type: 'spring', stiffness: 170, damping: 18 }}
        className="cinematic-wrap relative overflow-hidden"
      >
        <motion.div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{ background: glare, opacity: glareOpacity }}
        />

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="cinematic-media h-[26rem] w-full object-cover"
        />

        <span className="absolute left-4 top-4 z-[3] text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
          {product.tag}
        </span>
      </motion.div>

      <div className="mt-4 border-b border-black/15 pb-5 dark:border-white/20">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
          {titleCase(product.category)}
        </p>
        <h3 className="mt-2 font-display text-3xl font-semibold leading-none text-main">{product.name}</h3>

        <div className="mt-3 flex items-center justify-between">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-main">{formatINR(product.price)}</p>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="btn-micro inline-flex items-center gap-2 border-b border-transparent text-xs font-semibold uppercase tracking-[0.16em] text-main hover:border-black dark:hover:border-white"
          >
            <ShoppingCart size={14} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
