"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { api } from "../../../../lib/api";
import { guideFor } from "../../../../lib/support";

const headings = {
  troubleshoot: "Troubleshooting",
  setup: "Setup",
  cleaning: "Cleaning & maintenance",
  manuals: "Instruction guide",
};

function ProductSupport() {
  const { slug } = useParams();
  const params = useSearchParams();
  const next = params.get("next") || "manuals";
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!slug) return;
    api(`/api/products/${slug}`)
      .then((data) => setProduct(data.product))
      .catch((err) => setError(err.message));
  }, [slug]);

  if (error) {
    return (
      <main className="wrap section">
        <h1>Product not found</h1>
        <Link href="/support">Back to Help & Support</Link>
      </main>
    );
  }
  if (!product) return <main className="wrap section"><p>Loading…</p></main>;

  const steps = guideFor(product, next);

  return (
    <main className="wrap section support-detail">
      <div className="eyebrow">Help & Support</div>
      <h1>{product.name}</h1>
      <p className="lede">{headings[next] || headings.manuals} · {product.sku}</p>
      <img src={product.images?.[0] || "/images/machine-cafe.jpg"} alt="" />
      <div className="support-mode-links">
        {[
          ["manuals", "Guide"],
          ["setup", "Setup"],
          ["cleaning", "Cleaning"],
          ["troubleshoot", "Troubleshoot"],
        ].map(([mode, label]) => (
          <Link key={mode} className={mode === next ? "btn primary" : "btn"} href={`/support/product/${product.slug}?next=${mode}`}>
            {label}
          </Link>
        ))}
      </div>
      <ol className="guide-list">
        {steps.map((step) => <li key={step}>{step}</li>)}
      </ol>
      <div className="owner-actions">
        <Link className="btn" href={`/product/${product.slug}`}>View product</Link>
        <Link className="btn" href="/register-product">Register this product</Link>
        <Link className="btn" href="/support/case">Create a support case</Link>
      </div>
      <p><Link href="/support">Back to Help & Support</Link></p>
    </main>
  );
}

export default function SupportProductPage() {
  return (
    <Suspense fallback={<main className="wrap section"><p>Loading…</p></main>}>
      <ProductSupport />
    </Suspense>
  );
}
