"use client";

import Link from "next/link";
import { useState } from "react";
import { money } from "../lib/format";
import { useStore } from "./Providers";

export function ProductCard({ product }) {
  const { addToCart } = useStore();
  const [colour, setColour] = useState(product.colours?.[0]?.name);
  const [busy, setBusy] = useState(false);

  async function add() {
    setBusy(true);
    try {
      await addToCart(product._id, 1, colour);
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="product-card">
      <Link href={`/product/${product.slug}`}>
        <img src={product.images?.[0] || "/images/cup.jpg"} alt={product.name} />
      </Link>
      <div className="product-body">
        <Link href={`/product/${product.slug}`}><h3>{product.name}</h3></Link>
        <p className="muted">{product.shortDescription}</p>
        <div>
          <span className="price">{money(product.price)}</span>
          {product.compareAtPrice ? <span className="compare">{money(product.compareAtPrice)}</span> : null}
        </div>
        {product.colours?.length > 0 && (
          <div className="swatches">
            {product.colours.map((item) => (
              <button
                key={item.name}
                className={`swatch ${colour === item.name ? "active" : ""}`}
                style={{ background: item.hex }}
                title={item.name}
                aria-label={item.name}
                onClick={() => setColour(item.name)}
              />
            ))}
          </div>
        )}
        <button className="btn" onClick={add} disabled={busy || product.stock < 1}>
          {product.stock < 1 ? "Sold out" : busy ? "Adding" : "Add to bag"}
        </button>
      </div>
    </article>
  );
}
