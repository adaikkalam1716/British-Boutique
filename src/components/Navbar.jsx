import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { storeInfo } from '../data/storeInfo';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const [brandFirst, ...brandRest] = storeInfo.name.split(' ');

  const isHome = location.pathname === '/';
  const baseText = isHome ? 'text-white' : 'text-main';
  const iconStyle = isHome
    ? 'border-white/45 bg-transparent text-white hover:border-white'
    : 'border-black/25 bg-transparent text-main hover:border-black dark:border-white/35 dark:hover:border-white';

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed top-0 z-50 w-full px-4 pt-4 md:px-8 md:pt-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between">
        <Link to="/" className={`${baseText} logo-wordmark text-lg font-semibold md:text-xl`}>
          {brandFirst} <span style={{ color: 'var(--accent)' }}>{brandRest.join(' ')}</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                `relative text-xs font-semibold uppercase tracking-[0.18em] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform ${
                  isActive ? `${baseText} after:scale-x-100` : `${baseText} opacity-85 hover:opacity-100 hover:after:scale-x-100`
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`btn-micro rounded-full border p-2 ${iconStyle}`}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open cart"
            className={`btn-micro relative rounded-full border p-2 ${iconStyle}`}
          >
            <ShoppingBag size={16} />
            {cartCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold text-white" style={{ background: 'var(--accent)' }}>
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className={`btn-micro rounded-full border p-2 md:hidden ${iconStyle}`}
          >
            {isMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="mx-auto mt-4 max-w-7xl border border-white/20 bg-black/85 px-5 py-4 text-white"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={closeMenu}
                  className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                    location.pathname === item.href ? 'text-white' : 'text-white/80'
                  }`}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
