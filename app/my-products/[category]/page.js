"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useParams } from "next/navigation";
import { categoryBySlug, productsForCategory } from "../../../lib/myProducts";

export default function MyProductsCategoryPage() {
  const { category: slug } = useParams();
  const category = categoryBySlug(slug);
  const title = category?.name || "Products";

  const cards = useMemo(() => (slug ? productsForCategory(slug) : []), [slug]);

  return (
    <main className="hub-category">
      <div className="hub-category-bar">
        <Link className="hub-back" href="/my-products" aria-label="Back to My Products">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M15 5 8 12l7 7" />
          </svg>
          <span>{title}</span>
        </Link>
      </div>

      {!category && <p className="hub-empty">That category is not in the owner library yet.</p>}

      {category && cards.length === 0 && (
        <p className="hub-empty">Owner guides for this range will appear here as products are added.</p>
      )}

      <div className="hub-product-grid">
        {cards.map((product) => (
          <Link className="hub-product-card" key={product.slug} href={`/my-products/hub/${product.slug}`}>
            <div className="hub-product-frame">
              <img src={product.image} alt="" />
            </div>
            <span>{product.displayName}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
