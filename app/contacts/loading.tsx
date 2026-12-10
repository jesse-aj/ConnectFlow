import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import { SkeletonBlock, SkeletonList } from "@/components/Skeleton";

export default function Loading() {
  return (
    <>
      <PageHeader title="Contacts" />
      <main className="mx-auto max-w-md space-y-4 p-4 pb-28" aria-busy="true">
        <SkeletonBlock className="h-12 w-full" />
        <SkeletonList rows={5} />
      </main>
      <BottomNav />
    </>
  );
}
