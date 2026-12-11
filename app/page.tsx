"use client";

import { SortingVisualizer } from "@/components/SortingVisualizer";
import { Spinner } from "@/components/ui/spinner";
import { Suspense } from "react";

export default function Page() {
  return (
    <Suspense fallback={<Spinner />}>
      <SortingVisualizer />
    </Suspense>
  );
}
