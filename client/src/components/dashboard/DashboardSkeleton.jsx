import Skeleton from '../ui/Skeleton';

export function ChartsSkeleton() {
  return (
    <div className="grid gap-4 sm:gap-6 lg:grid-cols-5">
      <div className="card p-6 lg:col-span-2">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="mx-auto mt-8 h-48 w-48 rounded-full" />
      </div>
      <div className="card p-6 lg:col-span-3">
        <Skeleton className="h-5 w-32" />
        <div className="mt-8 flex h-56 items-end gap-3">
          {[60, 85, 45, 70, 90, 55].map((h, i) => (
            <Skeleton key={i} className="flex-1 rounded-b-none" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DashboardSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-6" role="status" aria-label="Maʼlumotlar yuklanmoqda">
      <div className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Skeleton className="h-48 rounded-2xl md:col-span-2" />
        {[0, 1].map((i) => (
          <div key={i} className="card p-6">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-6 h-8 w-40" />
            <Skeleton className="mt-3 h-3 w-20" />
          </div>
        ))}
      </div>
      <ChartsSkeleton />
    </div>
  );
}
