export function LoadingFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4">
      <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-main">
        <div className="flex items-center gap-1.5">
          <span className="loader-dot h-2 w-2 rounded-full bg-black/75 dark:bg-white" />
          <span className="loader-dot h-2 w-2 rounded-full bg-black/75 dark:bg-white" />
          <span className="loader-dot h-2 w-2 rounded-full bg-black/75 dark:bg-white" />
        </div>
        Loading
      </div>
    </div>
  );
}
