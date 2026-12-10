import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import { SkeletonBlock, SkeletonList } from "@/components/Skeleton";

export default function Loading() {
  return (
    <>
      <PageHeader title="Today" subtitle="Who needs a message from you." />
      <main className="mx-auto max-w-md space-y-6 p-4 pb-28" aria-busy="true">
        <SkeletonBlock className="h-20 w-full" />
        <SkeletonList rows={3} />
      </main>
      <BottomNav />
    </>
  );
}
