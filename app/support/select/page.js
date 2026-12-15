"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "../../../lib/api";
import { supportCategories } from "../../../lib/support";

const titles = {
  troubleshoot: "Choose the product you want to troubleshoot",
  setup: "Choose the product you want to set up",
  cleaning: "Choose the product you want to clean",
  manuals: "Choose a product to open its guide",
};

function SelectProduct() {
  const params = useSearchParams();
  const next = params.get("next") || "manuals";
  const category = params.get("category") || "";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(Boolean(category));

  useEffect(() => {
    if (!category) {
      setProducts([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    api(`/api/products?category=${encodeURIComponent(category)}&limit=24`)
      .then((data) => setProducts(data.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <main className="wrap section support-select">
      <div className="eyebrow">Help & Support</div>
      <h1>{titles[next] || titles.manuals}</h1>
      <p className="lede">Select a category, then the model that matches the rating label.</p>

      {!category && (
        <div className="support-category-grid light">
          {supportCategories.map(([slug, name, image]) => (
            <Link key={slug} href={`/support/select?category=${slug}&next=${encodeURIComponent(next)}`}>
              <img src={image} alt="" />
              <span>{name}</span>
            </Link>
          ))}
        </div>
      )}

      {category && (
        <>
          <p><Link href={`/support/select?next=${encodeURIComponent(next)}`}>All categories</Link></p>
          {loading && <p>Loading products…</p>}
          {!loading && products.length === 0 && <p className="muted">No products are listed in this category.</p>}
          <div className="support-result-list">
            {products.map((product) => (
              <Link key={product._id} href={`/support/product/${product.slug}?next=${encodeURIComponent(next)}`}>
                <img src={product.images?.[0] || "/images/machine-cafe.jpg"} alt="" />
                <span>
                  <strong>{product.name}</strong>
                  <small>{product.sku}</small>
                </span>
              </Link>
            ))}
          </div>
        </>
      )}

      <p><Link href="/support">Back to Help & Support</Link></p>
    </main>
  );
}

export default function SupportSelectPage() {
  return (
    <Suspense fallback={<main className="wrap section"><p>Loading…</p></main>}>
      <SelectProduct />
    </Suspense>
  );
}
