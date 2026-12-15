"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "../lib/api";
import { ProductCard } from "./ProductCard";

export default function ShopView({ category }) {
  const params = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [q, setQ] = useState(params.get("q") || "");
  const [sort, setSort] = useState("featured");
  const [colour, setColour] = useState(params.get("colour") || "");
  const [max, setMax] = useState("");
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api("/api/categories").then((data) => setCategories(data.categories || [])).catch(() => {});
  }, []);

  useEffect(() => {
    const query = new URLSearchParams();
    if (category) query.set("category", category);
    if (q) query.set("q", q);
    if (sort) query.set("sort", sort);
    if (colour) query.set("colour", colour);
    if (max) query.set("max", max);
    query.set("limit", "48");
    setLoading(true);
    api(`/api/products?${query.toString()}`)
      .then((data) => {
        setProducts(data.products || []);
        setTotal(data.total || 0);
      })
      .finally(() => setLoading(false));
  }, [category, q, sort, colour, max]);

  const current = categories.find((item) => item.slug === category);

  return (
    <main className="wrap">
      <section className="section">
        <div className="eyebrow">Collection</div>
        <h1>{current?.name || "All appliances"}</h1>
        <p className="lede">{current?.description || "Coffee machines, kitchen appliances and the coffee that belongs with them."}</p>
        <div className="filters">
          <input className="field" style={{ maxWidth: 240 }} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search this collection" />
          <select className="field" style={{ maxWidth: 220 }} value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="price_asc">Price, low to high</option>
            <option value="price_desc">Price, high to low</option>
            <option value="rating">Highest rated</option>
            <option value="name">Name</option>
          </select>
          <select className="field" style={{ maxWidth: 200 }} value={colour} onChange={(e) => setColour(e.target.value)}>
            <option value="">All finishes</option>
            {["Brushed Steel", "Ink Black", "Sea Salt", "Terracotta", "Olive", "Warm Brass"].map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <select className="field" style={{ maxWidth: 180 }} value={max} onChange={(e) => setMax(e.target.value)}>
            <option value="">Any price</option>
            <option value="200">Under $200</option>
            <option value="500">Under $500</option>
            <option value="1000">Under $1,000</option>
            <option value="4000">Under $4,000</option>
          </select>
        </div>
        <p className="muted">{loading ? "Loading…" : `${total} pieces`}</p>
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product._id} product={product} />)}
        </div>
        {!loading && !products.length && <p>No pieces match those filters.</p>}
      </section>
    </main>
  );
}
