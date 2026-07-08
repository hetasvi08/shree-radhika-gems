export const OrderSkeleton = () => {
  return (
    <div className="space-y-5 rounded-[1.75rem] border border-border bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          <div className="h-3 w-24 animate-pulse rounded-full bg-slate-200" />
          <div className="h-6 w-44 animate-pulse rounded-full bg-slate-200" />
          <div className="h-3 w-36 animate-pulse rounded-full bg-slate-200" />
        </div>
        <div className="h-8 w-24 animate-pulse rounded-full bg-slate-200" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-2xl border border-border bg-ivory p-4">
            <div className="h-3 w-20 animate-pulse rounded-full bg-slate-200" />
            <div className="mt-3 h-4 w-28 animate-pulse rounded-full bg-slate-200" />
            <div className="mt-2 h-3 w-16 animate-pulse rounded-full bg-slate-200" />
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className="flex items-center gap-3 rounded-2xl border border-border bg-ivory p-4">
            <div className="h-16 w-16 animate-pulse rounded-xl bg-slate-200" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-48 animate-pulse rounded-full bg-slate-200" />
              <div className="h-3 w-32 animate-pulse rounded-full bg-slate-200" />
              <div className="h-3 w-24 animate-pulse rounded-full bg-slate-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
