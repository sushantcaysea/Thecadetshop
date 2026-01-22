import clsx from 'clsx';

interface LoadingSkeletonProps {
  className?: string;
  count?: number;
}

const LoadingSkeleton = ({ className, count = 1 }: LoadingSkeletonProps) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={clsx(
            'animate-pulse bg-gray-200 rounded',
            className
          )}
        />
      ))}
    </>
  );
};

// Specific skeleton components
export const ProductCardSkeleton = () => (
  <div className="card p-4">
    <LoadingSkeleton className="w-full h-48 mb-4" />
    <LoadingSkeleton className="h-4 w-3/4 mb-2" />
    <LoadingSkeleton className="h-4 w-1/2 mb-2" />
    <LoadingSkeleton className="h-6 w-1/4" />
  </div>
);

export const ProductGridSkeleton = ({ count = 8 }: { count?: number }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    {Array.from({ length: count }).map((_, index) => (
      <ProductCardSkeleton key={index} />
    ))}
  </div>
);

export default LoadingSkeleton;