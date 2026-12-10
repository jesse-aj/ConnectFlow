import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import { SkeletonBlock } from "@/components/Skeleton";

export default function Loading() {
  return (
    <>
      <PageHeader title="Message" subtitle="Used for every follow-up." />
      <main className="mx-auto max-w-md space-y-6 p-4 pb-28" aria-busy="true">
        <SkeletonBlock className="h-44 w-full" />
        <SkeletonBlock className="h-24 w-full" />
      </main>
      <BottomNav />
    </>
  );
}
