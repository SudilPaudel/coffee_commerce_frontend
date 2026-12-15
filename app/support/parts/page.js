"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "../../../lib/api";

export default function SupportPartsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api("/api/products?category=accessories&limit=12")
      .then((data) => setProducts(data.products || []))
      .catch(() => setProducts([]));
  }, []);

  return (
    <main className="wrap section support-detail">
      <div className="eyebrow">Help & Support</div>
      <h1>Find parts</h1>
      <p className="lede">Filters, cleaning tablets, jugs and the small tools that keep a machine precise.</p>
      <div className="support-result-list">
        {products.map((product) => (
          <Link key={product._id} href={`/product/${product.slug}`}>
            <img src={product.images?.[0] || "/images/latte.jpg"} alt="" />
            <span>
              <strong>{product.name}</strong>
              <small>{product.shortDescription}</small>
            </span>
          </Link>
        ))}
      </div>
      <div className="owner-actions">
        <Link className="btn" href="/shop/accessories">Shop care and parts</Link>
        <Link className="btn" href="/support/case?topic=Parts">Ask for a part</Link>
      </div>
      <p><Link href="/support">Back to Help & Support</Link></p>
    </main>
  );
}
