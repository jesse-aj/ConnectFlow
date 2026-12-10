import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import { SkeletonBlock, SkeletonList } from "@/components/Skeleton";

export default function Loading() {
  return (
    <>
      <PageHeader title="Contact" />
      <main className="mx-auto max-w-md space-y-6 p-4 pb-28" aria-busy="true">
        <SkeletonBlock className="h-24 w-full" />
        <SkeletonBlock className="h-48 w-full" />
        <SkeletonList rows={2} />
      </main>
      <BottomNav />
    </>
  );
}
