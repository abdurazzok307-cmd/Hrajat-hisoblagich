import Spinner from '../ui/Spinner';

export default function PageLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-brand-2" role="status">
      <Spinner className="h-8 w-8" />
      <span className="sr-only">Yuklanmoqda...</span>
    </div>
  );
}
