import { AuthSkeleton } from "@/components/PageSkeletons";

export default function Loading() {
  return (
    <main className="flex min-h-[70dvh] items-center justify-center px-4 py-8">
      <AuthSkeleton />
    </main>
  );
}
