import { useEffect, useState } from 'react';

export function useParallax(multiplier = 0.35) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let animationFrame = 0;

    const handleScroll = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        setOffset(window.scrollY * multiplier);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrame);
    };
  }, [multiplier]);

  return offset;
}
