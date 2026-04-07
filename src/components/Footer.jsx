import { Link } from 'react-router-dom';
import { storeInfo } from '../data/storeInfo';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-black/10 px-4 pb-8 pt-14 dark:border-white/15 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-main font-display text-4xl font-semibold">{storeInfo.name}</h3>
          <p className="mt-2 text-sm text-muted">
            Premium fashion destination in {storeInfo.city}, {storeInfo.state}. Curated styles for every season.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-main">Quick Links</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-muted">
            <Link to="/" className="premium-link !text-sm !font-medium !tracking-[0.04em]">Home</Link>
            <Link to="/shop" className="premium-link !text-sm !font-medium !tracking-[0.04em]">Shop</Link>
            <Link to="/about" className="premium-link !text-sm !font-medium !tracking-[0.04em]">About Us</Link>
            <Link to="/contact" className="premium-link !text-sm !font-medium !tracking-[0.04em]">Contact</Link>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-main">Contact</h4>
          <div className="mt-3 space-y-2 text-sm text-muted">
            <p>{storeInfo.address}</p>
            <a href={`tel:${storeInfo.phone}`} className="block transition hover:translate-x-1 hover:text-main dark:hover:text-white">
              {storeInfo.phone}
            </a>
            <a href={`mailto:${storeInfo.email}`} className="block transition hover:translate-x-1 hover:text-main dark:hover:text-white">
              {storeInfo.email}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-black/10 pt-4 text-xs text-muted dark:border-white/15">
        © {new Date().getFullYear()} {storeInfo.name}. All rights reserved.
      </div>
    </footer>
  );
}
