export function GridSkeleton({ n = 8 }: { n?: number }) {
  return (
    <div className="container-k grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: n }, (_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-square rounded-xl bg-sand" />
          <div className="mt-3 h-4 w-1/2 rounded bg-sand" />
          <div className="mt-2 h-3 w-4/5 rounded bg-sand" />
        </div>
      ))}
    </div>
  );
}
