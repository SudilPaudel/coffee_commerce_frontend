"use client";

import { Suspense } from "react";
import ShopView from "../../components/ShopView";

export default function SearchPage() {
  return (
    <Suspense fallback={<main className="wrap section"><p>Searching…</p></main>}>
      <ShopView />
    </Suspense>
  );
}
