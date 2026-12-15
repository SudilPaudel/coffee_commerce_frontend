"use client";

import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { money } from "../../lib/format";
import Link from "next/link";

export default function ComparePage() {
  const [products, setProducts] = useState([]);
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");

  useEffect(() => {
    api("/api/products?category=espresso&limit=20").then((data) => {
      setProducts(data.products || []);
      setLeft(data.products?.[0]?.slug || "");
      setRight(data.products?.[1]?.slug || "");
    });
  }, []);

  const a = products.find((item) => item.slug === left);
  const b = products.find((item) => item.slug === right);

  return (
    <main className="wrap section">
      <h1>Compare espresso machines</h1>
      <div className="two">
        <select className="field" value={left} onChange={(e) => setLeft(e.target.value)}>
          {products.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
        </select>
        <select className="field" value={right} onChange={(e) => setRight(e.target.value)}>
          {products.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
        </select>
      </div>
      <div className="two" style={{ marginTop: 18 }}>
        {[a, b].map((item) => item && (
          <article className="card" key={item.slug}>
            <img src={item.images?.[0]} alt="" style={{ height: 220, width: "100%", objectFit: "cover" }} />
            <div className="card-body">
              <h2>{item.name}</h2>
              <p>{money(item.price)}</p>
              <p>{item.description}</p>
              <Link href={`/product/${item.slug}`}>View product</Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
