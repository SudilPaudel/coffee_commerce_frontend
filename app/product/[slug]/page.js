"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { api } from "../../../lib/api";
import { money } from "../../../lib/format";
import { useStore } from "../../../components/Providers";
import { ProductCard } from "../../../components/ProductCard";

export default function ProductPage({ params }) {
  const { slug } = use(params);
  const { addToCart, user } = useStore();
  const [data, setData] = useState(null);
  const [image, setImage] = useState("");
  const [colour, setColour] = useState("");
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");
  const [review, setReview] = useState({ rating: 5, title: "", body: "", name: "" });

  useEffect(() => {
    api(`/api/products/${slug}`).then((res) => {
      setData(res);
      setImage(res.product.images?.[0] || "");
      setColour(res.product.colours?.[0]?.name || "");
    }).catch((error) => setMessage(error.message));
  }, [slug]);

  if (!data && !message) return <main className="wrap section"><p>Loading product…</p></main>;
  if (!data) return <main className="wrap section"><p className="error">{message}</p></main>;

  const product = data.product;

  async function add() {
    try {
      await addToCart(product._id, qty, colour);
      setMessage("Added to your bag.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function wish() {
    if (!user) {
      setMessage("Sign in to save this piece.");
      return;
    }
    const res = await api(`/api/auth/wishlist/${product._id}`, { method: "POST" });
    setMessage(res.saved ? "Saved to your list." : "Removed from your list.");
  }

  async function submitReview(event) {
    event.preventDefault();
    try {
      const res = await api(`/api/products/${slug}/reviews`, { method: "POST", body: JSON.stringify(review) });
      setMessage(res.message);
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="wrap">
      <div className="pdp">
        <div className="gallery">
          <img className="main" src={image || "/images/cup.jpg"} alt={product.name} />
          <div className="thumbs">
            {(product.images || []).map((src) => (
              <button key={src} onClick={() => setImage(src)}><img src={src} alt="" /></button>
            ))}
          </div>
        </div>
        <div>
          <div className="eyebrow">{product.category?.name}</div>
          <h1>{product.name}</h1>
          <p>{product.shortDescription}</p>
          <p>
            <span className="price">{money(product.price)}</span>
            {product.compareAtPrice ? <span className="compare">{money(product.compareAtPrice)}</span> : null}
          </p>
          <p className="muted">{product.rating} · {product.reviewCount} reviews · {product.stock} in stock</p>
          {product.colours?.length > 0 && (
            <>
              <p>Finish: {colour}</p>
              <div className="swatches">
                {product.colours.map((item) => (
                  <button
                    key={item.name}
                    className={`swatch ${colour === item.name ? "active" : ""}`}
                    style={{ background: item.hex }}
                    aria-label={item.name}
                    onClick={() => setColour(item.name)}
                  />
                ))}
              </div>
            </>
          )}
          <div className="qty" style={{ margin: "16px 0" }}>
            <button onClick={() => setQty((value) => Math.max(1, value - 1))}>−</button>
            <span>{qty}</span>
            <button onClick={() => setQty((value) => value + 1)}>+</button>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button className="btn primary" onClick={add} disabled={product.stock < 1}>Add to bag</button>
            <button className="btn" onClick={wish}>Save</button>
            <Link className="btn" href="/compare">Compare</Link>
          </div>
          {message && <p className="notice" style={{ marginTop: 12 }}>{message}</p>}
          <p style={{ marginTop: 18 }}>{product.description}</p>
          <p className="muted">{product.warranty}. Complimentary delivery on orders over $49.</p>
          <table className="specs">
            <tbody>
              {(product.specs || []).map((spec) => (
                <tr key={spec.label}><td>{spec.label}</td><td>{spec.value}</td></tr>
              ))}
              <tr><td>SKU</td><td>{product.sku}</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <section className="section">
        <h2>Reviews</h2>
        {(data.reviews || []).map((item) => (
          <article key={item._id} className="notice" style={{ marginBottom: 10 }}>
            <strong>{item.title || "Review"}</strong> · {item.rating}/5
            <p>{item.body}</p>
            <p className="muted">{item.name}</p>
          </article>
        ))}
        <form className="form" onSubmit={submitReview}>
          <h3>Write a review</h3>
          <input className="field" placeholder="Your name" value={review.name} onChange={(e) => setReview({ ...review, name: e.target.value })} />
          <select className="field" value={review.rating} onChange={(e) => setReview({ ...review, rating: Number(e.target.value) })}>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}
          </select>
          <input className="field" placeholder="Title" value={review.title} onChange={(e) => setReview({ ...review, title: e.target.value })} />
          <textarea rows="4" placeholder="How did it live on your bench?" value={review.body} onChange={(e) => setReview({ ...review, body: e.target.value })} />
          <button className="btn" type="submit">Submit review</button>
        </form>
      </section>

      <section className="section">
        <h2>You may also like</h2>
        <div className="product-grid">
          {(data.related || []).map((item) => <ProductCard key={item._id} product={item} />)}
        </div>
      </section>
    </main>
  );
}
