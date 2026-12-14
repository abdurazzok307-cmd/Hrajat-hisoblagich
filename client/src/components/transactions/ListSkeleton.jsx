import Skeleton from '../ui/Skeleton';

export default function ListSkeleton({ rows = 6 }) {
  return (
    <ul className="space-y-1" role="status" aria-label="Yozuvlar yuklanmoqda">
      {Array.from({ length: rows }, (_, i) => (
        <li key={i} className="flex items-center gap-4 p-3">
          <Skeleton className="h-11 w-11 rounded-xl" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-1/3 min-w-[6rem]" />
            <Skeleton className="h-3 w-1/4 min-w-[4rem]" />
          </div>
          <Skeleton className="h-5 w-24" />
        </li>
      ))}
    </ul>
  );
}
