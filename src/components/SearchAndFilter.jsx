import { Search } from 'lucide-react';
import { categories } from '../data/products';
import { titleCase } from '../utils/format';

export function SearchAndFilter({ searchText, onSearchText, category, onCategoryChange, count }) {
  return (
    <section className="border-y border-black/10 py-6 dark:border-white/15">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <label className="relative block w-full md:max-w-md">
          <Search size={16} className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchText}
            onChange={(event) => onSearchText(event.target.value)}
            placeholder="Search for blazers, dresses, hoodies..."
            className="w-full border-b border-black/20 bg-transparent py-2 pl-6 pr-0 text-sm text-main outline-none transition placeholder:text-slate-500 focus:border-black dark:border-white/25 dark:focus:border-white"
          />
        </label>

        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-main">{count} products</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-4">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onCategoryChange(item)}
            className={`btn-micro text-xs font-semibold uppercase tracking-[0.18em] ${
              category === item ? 'text-main underline decoration-1 underline-offset-4' : 'text-muted hover:text-main'
            }`}
          >
            {titleCase(item)}
          </button>
        ))}
      </div>
    </section>
  );
}
