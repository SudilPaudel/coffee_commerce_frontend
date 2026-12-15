"use client";

import { Suspense } from "react";
import ShopView from "../../components/ShopView";

export default function ShopPage() {
  return (
    <Suspense fallback={<main className="wrap section"><p>Loading the collection…</p></main>}>
      <ShopView />
    </Suspense>
  );
}
