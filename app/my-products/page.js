"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { api } from "../../lib/api";
import { useStore } from "../../components/Providers";
import { hubImages, hubTitle, ownerCategories, ownerProducts, primaryCategoryCount } from "../../lib/myProducts";

export default function MyProductsPage() {
  const { user, ready } = useStore();
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      setProducts([]);
      return;
    }
    const local = ownerProducts
      .filter((item) => `${item.name} ${item.slug}`.toLowerCase().includes(q))
      .slice(0, 8)
      .map((item) => ({
        _id: item.slug,
        slug: item.slug,
        name: item.name,
        sku: item.slug.toUpperCase(),
        images: [hubImages[item.slug]].filter(Boolean),
      }));
    setProducts(local);
    const handle = setTimeout(() => {
      api(`/api/products?q=${encodeURIComponent(query.trim())}&limit=8`)
        .then((data) => {
          const remote = (data.products || []).map((product) => ({
            ...product,
            name: hubTitle(product.name),
          }));
          const seen = new Set(local.map((item) => item.slug));
          setProducts([...local, ...remote.filter((item) => !seen.has(item.slug))].slice(0, 8));
        })
        .catch(() => setProducts(local));
    }, 180);
    return () => clearTimeout(handle);
  }, [query]);

  useEffect(() => {
    if (!ready || !user) {
      setRegistrations([]);
      return;
    }
    api("/api/registrations").then((data) => setRegistrations(data.registrations || [])).catch(() => setRegistrations([]));
  }, [ready, user]);

  const benefits = useMemo(() => [
    "Personalised setup guidance",
    "Track your setup progress",
    "Faster support & warranty tracking",
    "Exclusive rewards and owner benefits",
  ], []);

  const visibleCategories = showAll ? ownerCategories : ownerCategories.slice(0, primaryCategoryCount);

  return (
    <main className="owner">
      <section className="owner-hero">
        <div className="eyebrow">My Products</div>
        <h1>Everything you need for your product</h1>
        <p>Set-up guides, tutorials, recipes, maintenance, support and owner resources — all in one place.</p>
      </section>

      <section className="owner-band">
        <div>
          <h2>Unlock your owner benefits</h2>
          <p>Add your product to your account to unlock:</p>
          <ul>
            {benefits.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="owner-actions">
            {user ? (
              <Link className="btn primary" href="/register-product">Add your product</Link>
            ) : (
              <Link className="btn primary" href="/account/login">Sign in to add a product</Link>
            )}
            <Link className="btn" href="/register-product">Register a serial number</Link>
          </div>
          {registrations.length > 0 && (
            <div className="owner-owned">
              <h3>Your registered products</h3>
              {registrations.map((item) => (
                <p key={item._id}>{item.productName} · {item.serial}</p>
              ))}
            </div>
          )}
        </div>
        <img src="/images/hub/cat-espresso.jpg" alt="A Naulomatic machine ready for setup" />
      </section>

      <section className="owner-search">
        <h2>Find your product</h2>
        <p>Search by product name or model number to find setup guides, tutorials, recipes and support.</p>
        <input
          className="field"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by product name or model number"
          aria-label="Search by product name or model number"
        />
        <div className="owner-results">
          {products.map((product) => (
            <Link className="owner-result" key={product._id} href={`/my-products/hub/${product.slug}`}>
              <img src={hubImages[product.slug] || product.images?.[0] || "/images/machine-cafe.jpg"} alt="" />
              <span>
                <strong>{hubTitle(product.name)}</strong>
                <small>{product.sku} · Setup, care and recipes</small>
              </span>
            </Link>
          ))}
          {query.trim() && products.length === 0 && <p className="muted">No matching product yet. Try a shorter name, such as Barista or Hearth.</p>}
        </div>
      </section>

      <section className="owner-cats">
        <h2>Browse categories</h2>
        <p>Browse by category to explore set-up guides, tutorials, recipes and support.</p>
        <div className="owner-cat-grid">
          {visibleCategories.map((category) => (
            <Link className="owner-cat" key={category.slug} href={`/my-products/${category.slug}`}>
              <img src={category.image} alt="" />
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
        <button className="text-btn owner-more" type="button" onClick={() => setShowAll((value) => !value)}>
          {showAll ? "Show less" : "Show more"}
        </button>
      </section>

      {!user && (
        <section className="owner-signin">
          <h2>Already have products saved?</h2>
          <p>Sign in to continue setup, access your saved products, and track your progress.</p>
          <Link className="btn primary" href="/account/login">Sign in</Link>
        </section>
      )}
    </main>
  );
}
