export function ProductSkeleton() {
  return (
    <article>
      <div className="shimmer-surface h-[26rem] w-full bg-slate-300/40 dark:bg-slate-700/35" />
      <div className="mt-4 space-y-3 border-b border-black/10 pb-5 dark:border-white/15">
        <div className="shimmer-surface h-3 w-1/3 bg-slate-300/35 dark:bg-slate-700/35" />
        <div className="shimmer-surface h-6 w-4/5 bg-slate-300/35 dark:bg-slate-700/35" />
        <div className="shimmer-surface h-4 w-2/5 bg-slate-300/35 dark:bg-slate-700/35" />
      </div>
    </article>
  );
}
