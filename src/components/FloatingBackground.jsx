import { motion } from 'framer-motion';

const orbs = [
  {
    className: 'h-28 w-28 bg-orange-300/60 top-20 left-6 md:h-40 md:w-40 md:left-20',
    duration: 8,
  },
  {
    className: 'h-24 w-24 bg-rose-300/50 top-1/3 right-8 md:h-36 md:w-36',
    duration: 10,
  },
  {
    className: 'h-20 w-20 bg-pink-400/45 bottom-24 left-1/4 md:h-28 md:w-28',
    duration: 7,
  },
  {
    className: 'h-32 w-32 bg-amber-200/55 -bottom-10 right-1/3 md:h-44 md:w-44',
    duration: 11,
  },
];

export function FloatingBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {orbs.map((orb) => (
        <motion.div
          key={orb.className}
          className={`floating-orb ${orb.className}`}
          animate={{ y: [0, -20, 0], x: [0, 12, 0] }}
          transition={{ duration: orb.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
