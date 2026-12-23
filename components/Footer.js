"use client";

import Link from "next/link";
import { useState } from "react";
import { api } from "../lib/api";

export function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function subscribe(event) {
    event.preventDefault();
    try {
      const data = await api("/api/newsletter", { method: "POST", body: JSON.stringify({ email }) });
      setMessage(data.message);
      setEmail("");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <img className="footer-logo" src="/brand/naulomatic-logo-white.png" alt="Naulomatic" />
          <p>Considered appliances for Australian kitchens. Coffee, ovens and the tools that keep a morning precise.</p>
          <form onSubmit={subscribe} className="form" style={{ marginTop: 16 }}>
            <label htmlFor="news">Be first to hear about new finishes</label>
            <input id="news" className="field" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" suppressHydrationWarning />
            <button className="btn-light" type="submit">Join the list</button>
            {message && <p>{message}</p>}
          </form>
        </div>
        <div>
          <h3>Shop</h3>
          <Link href="/shop/espresso">Espresso</Link>
          <Link href="/shop/grinders">Grinders</Link>
          <Link href="/shop/ovens">Ovens</Link>
          <Link href="/shop/coffee">Coffee</Link>
          <Link href="/shop/accessories">Care</Link>
          <Link href="/shop">All products</Link>
        </div>
        <div>
          <h3>Support</h3>
          <Link href="/pages/shipping">Shipping</Link>
          <Link href="/pages/returns">Returns</Link>
          <Link href="/pages/warranty">Warranty</Link>
          <Link href="/pages/care">Product care</Link>
          <Link href="/support">Help & Support</Link>
          <Link href="/support#faq">FAQ</Link>
          <Link href="/pages/contact">Contact</Link>
          <Link href="/track">Track an order</Link>
          <Link href="/register-product">Register a product</Link>
        </div>
        <div>
          <h3>Naulomatic</h3>
          <Link href="/pages/about">About</Link>
          <Link href="/pages/stores">Where to find us</Link>
          <Link href="/journal">Journal</Link>
          <Link href="/recipes">Recipes</Link>
          <Link href="/account">My Naulomatic</Link>
          <Link href="/pages/privacy">Privacy</Link>
          <Link href="/pages/terms">Terms</Link>
          <Link href="/pages/cookies">Cookies</Link>
          <p>© 2026 Naulomatic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
