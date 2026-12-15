"use client";

import Link from "next/link";
import { money } from "../lib/format";
import { useStore } from "./Providers";

export function CartDrawer() {
  const { drawer, setDrawer, cart, quote, updateItem, removeItem } = useStore();
  if (!drawer) return null;
  const items = cart?.items || [];
  return (
    <>
      <div className="drawer-backdrop" onClick={() => setDrawer(false)} />
      <aside className="drawer" aria-label="Shopping bag">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>Your bag</h2>
          <button className="icon-btn" onClick={() => setDrawer(false)}>Close</button>
        </div>
        {!items.length && <p className="muted">Your bag is empty. The morning can wait a little longer.</p>}
        {items.map((item) => (
          <div className="bag-item" key={item._id}>
            <img src={item.image || "/images/cup.jpg"} alt="" />
            <div>
              <strong>{item.name}</strong>
              <div className="muted">{item.colour}</div>
              <div>{money(item.price)}</div>
              <div className="qty">
                <button onClick={() => updateItem(item._id, item.quantity - 1)} aria-label="Decrease quantity">−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateItem(item._id, item.quantity + 1)} aria-label="Increase quantity">+</button>
              </div>
            </div>
            <button className="text-btn" onClick={() => removeItem(item._id)}>Remove</button>
          </div>
        ))}
        {quote && items.length > 0 && (
          <div className="summary">
            <div><span>Subtotal</span><span>{money(quote.subtotal)}</span></div>
            <div><span>Delivery</span><span>{quote.shipping ? money(quote.shipping) : "Complimentary"}</span></div>
            <div><strong>Total</strong><strong>{money(quote.total)}</strong></div>
          </div>
        )}
        <div style={{ display: "grid", gap: 8, marginTop: 16 }}>
          <Link className="btn" href="/cart" onClick={() => setDrawer(false)}>View bag</Link>
          <Link className="btn primary" href="/checkout" onClick={() => setDrawer(false)}>Checkout</Link>
        </div>
      </aside>
    </>
  );
}
