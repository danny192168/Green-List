export function SavedSkeleton() {
  return (
    <main className="mx-auto max-w-[1360px] px-4 pb-12 pt-5 sm:px-6 lg:px-8 lg:pb-16 lg:pt-6" aria-busy="true" aria-label="Loading saved items">
      <div className="h-10 w-64 gl-skeleton rounded-lg" />
      <div className="mt-2 h-4 w-96 max-w-full gl-skeleton rounded" />
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-[228px] gl-skeleton rounded-[10px] border border-line sm:h-[250px]" />
        ))}
      </div>
    </main>
  );
}

export function MyListingsSkeleton() {
  return (
    <main className="mx-auto max-w-[1100px] px-4 py-5 sm:px-6 lg:px-8" aria-busy="true" aria-label="Loading your listings">
      <div className="h-9 w-52 gl-skeleton rounded-lg" />
      <div className="mt-2 h-4 w-80 max-w-full gl-skeleton rounded" />
      <div className="mt-5 flex flex-col gap-2.5">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-[120px] gl-skeleton rounded-[10px] border border-line" />
        ))}
      </div>
    </main>
  );
}

export function InboxSkeleton() {
  return (
    <main className="mx-auto max-w-[1360px] px-4 py-5 sm:px-6 lg:px-8" aria-busy="true" aria-label="Loading messages">
      <div className="h-8 w-40 gl-skeleton rounded-lg" />
      <div className="mt-4 grid gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="h-[320px] gl-skeleton rounded-[12px] border border-line" />
        <div className="hidden h-[480px] gl-skeleton rounded-[12px] border border-line lg:block" />
      </div>
    </main>
  );
}

export function PostSkeleton() {
  return (
    <main className="mx-auto max-w-[860px] px-4 py-6 sm:px-6 lg:px-8" aria-busy="true" aria-label="Loading posting form">
      <div className="gl-panel p-5 sm:p-7">
        <div className="gl-skeleton h-8 w-48 rounded-lg" />
        <div className="mt-4 gl-skeleton h-4 w-72 max-w-full rounded" />
        <div className="mt-6 grid grid-cols-3 gap-2.5">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="gl-skeleton aspect-[4/3] rounded-[10px]" />
          ))}
        </div>
      </div>
    </main>
  );
}

export function AuthSkeleton() {
  return (
    <div className="gl-panel mx-auto w-full max-w-[430px] p-6" aria-busy="true" aria-label="Loading sign in form">
      <div className="gl-skeleton h-8 w-44 rounded-lg" />
      <div className="mt-3 gl-skeleton h-4 w-full rounded" />
      <div className="mt-5 gl-skeleton h-12 w-full rounded-[8px]" />
      <div className="mt-2.5 gl-skeleton h-12 w-full rounded-[8px]" />
      <div className="mt-4 gl-skeleton h-5 w-full rounded" />
      <div className="mt-3 gl-skeleton h-12 w-full rounded-[8px]" />
      <div className="mt-3 gl-skeleton h-12 w-full rounded-[8px]" />
      <div className="mt-4 gl-skeleton h-12 w-full rounded-[8px]" />
    </div>
  );
}
