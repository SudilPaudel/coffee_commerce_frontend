"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { api } from "../../lib/api";
import { matchSupportQuery, supportCategories, supportTopics } from "../../lib/support";
import { SupportIcon } from "../../components/SupportIcon";
import { useStore } from "../../components/Providers";

export default function SupportPage() {
  const { user, ready } = useStore();
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [byCategory, setByCategory] = useState(false);
  const topics = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return supportTopics;
    return supportTopics.filter((topic) => `${topic.title} ${topic.summary}`.toLowerCase().includes(needle));
  }, [query]);
  const matchedTopics = useMemo(() => matchSupportQuery(query), [query]);

  useEffect(() => {
    if (query.trim().length < 2) {
      setProducts([]);
      return;
    }
    const handle = setTimeout(() => {
      api(`/api/products?q=${encodeURIComponent(query.trim())}&limit=6`)
        .then((data) => setProducts(data.products || []))
        .catch(() => setProducts([]));
    }, 180);
    return () => clearTimeout(handle);
  }, [query]);

  const showResults = query.trim().length >= 2;

  return (
    <main className="support-hub">
      <section className="support-hero">
        <img src="/images/hero-kitchen.jpg" alt="" />
        <div className="support-hero-copy">
          <h1>Help & Support</h1>
          <label className="support-search">
            <SupportIcon name="search" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search product, model or issue"
              aria-label="Search support"
            />
          </label>
          <button className="support-category-link" type="button" onClick={() => setByCategory((open) => !open)}>
            Search for your product by category
          </button>
          <p>
            Support notes on this site help you set up, clean and look after Naulomatic machines. Use of these pages is subject to our{" "}
            <Link href="/pages/terms">Terms</Link> and <Link href="/pages/privacy">Privacy</Link> notice.
          </p>
        </div>
      </section>

      {showResults && (
        <section className="support-results" aria-live="polite">
          <h2>Search results</h2>
          {products.length === 0 && matchedTopics.length === 0 && (
            <p className="muted">No product or topic matches that search. Try a model name, “warranty”, or “clean”.</p>
          )}
          {products.length > 0 && (
            <div className="support-result-list">
              {products.map((product) => (
                <Link key={product._id} href={`/support/product/${product.slug}?next=manuals`}>
                  <img src={product.images?.[0] || "/images/machine-cafe.jpg"} alt="" />
                  <span>
                    <strong>{product.name}</strong>
                    <small>{product.sku} · {product.category?.name || "Naulomatic"}</small>
                  </span>
                </Link>
              ))}
            </div>
          )}
          {matchedTopics.length > 0 && (
            <div className="support-topic-matches">
              {matchedTopics.map((topic) => (
                <Link key={topic.slug} href={topic.href}>{topic.title}</Link>
              ))}
            </div>
          )}
        </section>
      )}

      {byCategory && (
        <section className="support-categories">
          <h2>Choose a category</h2>
          <div className="support-category-grid">
            {supportCategories.map(([slug, name, image]) => (
              <Link key={slug} href={`/support/select?category=${slug}&next=manuals`}>
                <img src={image} alt="" />
                <span>{name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Link className="support-login" href={ready && user ? "/my-products" : "/account/login"}>
        <SupportIcon name="user" />
        <span>{ready && user ? "View your products for personalised support" : "Log in or create an account for personalised support"}</span>
      </Link>

      <section className="support-topics">
        <h2>Featured Topics</h2>
        <div className="support-grid">
          {(query.trim() && !showResults ? topics : supportTopics).map((topic) => (
            <Link className="support-card" key={topic.slug} href={topic.href}>
              <SupportIcon name={topic.icon} />
              <strong>{topic.title}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="support-help">
        <h2>Still need help?</h2>
        <div className="support-help-grid">
          <Link className="support-help-card" href="/support/case">
            <SupportIcon name="chat" />
            <strong>Message the care team</strong>
            <span>Send a note about a product, order or account. We reply within one business day.</span>
          </Link>
          <a className="support-help-card" href="mailto:care@naulomatic.com.au">
            <SupportIcon name="mail" />
            <strong>Email the care team</strong>
            <span>Write to care@naulomatic.com.au. Care is available Monday to Friday, 8:30am to 5:00pm AEST.</span>
          </a>
          <Link className="support-help-card" href="/support/case">
            <SupportIcon name="case" />
            <strong>Create a support case</strong>
            <span>Create a support case for help with a product, order, or general enquiry.</span>
          </Link>
        </div>
        <div className="support-help-links">
          <Link href="/pages/stores">Find a retailer</Link>
          <Link href="/register-product">Register a product</Link>
          <Link href="/track">Track an order</Link>
        </div>
      </section>

      <section className="support-faq" id="faq">
        <h2>Frequently asked questions</h2>
        {[
          ["When will my order arrive?", "Standard delivery usually takes three to six business days after dispatch."],
          ["Can I change an order?", "Contact us quickly. Orders that have not been packed can often be updated."],
          ["Do you ship to New Zealand?", "Not yet. Delivery is available within Australia."],
          ["How do I register a product?", "Use Register a product, or register it from your account after signing in."],
          ["Which payment cards are accepted?", "Visa, Mastercard and American Express are accepted at checkout."],
        ].map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
    </main>
  );
}
