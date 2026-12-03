import { ListingFeed, ListingFeedSkeleton } from "@/components/listings/listing-feed";
import { APP_NAME } from "@/lib/constants";
import { Suspense } from "react";

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-lg px-4 py-5 md:max-w-xl md:px-8 md:py-8">
      <p className="text-sm font-bold text-primary">{APP_NAME}</p>
      <h1 className="mt-1 text-2xl font-extrabold tracking-tight md:text-3xl">Quédate con esto</h1>
      <Suspense fallback={<ListingFeedSkeleton />}>
        <ListingFeed />
      </Suspense>
    </div>
  );
}
