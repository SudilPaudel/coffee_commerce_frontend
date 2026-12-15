"use client";

import { Suspense, use } from "react";
import ShopView from "../../../components/ShopView";

export default function CategoryPage({ params }) {
  const { category } = use(params);
  return (
    <Suspense fallback={<main className="wrap section"><p>Loading the collection…</p></main>}>
      <ShopView category={category} />
    </Suspense>
  );
}
