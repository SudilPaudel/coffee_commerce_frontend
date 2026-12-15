"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "../../components/Providers";
import { money } from "../../lib/format";

export default function CartPage() {
  const { cart, quote, updateItem, removeItem, applyCoupon } = useStore();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const items = cart?.items || [];

  async function redeem(event) {
    event.preventDefault();
    try {
      await applyCoupon(code);
      setMessage("Code applied.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="wrap">
      <section className="section">
        <h1>Your bag</h1>
        {!items.length && <p>Your bag is empty. <Link href="/shop">Continue shopping</Link></p>}
        {items.map((item) => (
          <div className="bag-item" key={item._id}>
            <img src={item.image} alt="" />
            <div>
              <Link href={`/product/${item.slug}`}><strong>{item.name}</strong></Link>
              <div className="muted">{item.colour}</div>
              <div>{money(item.price)}</div>
              <div className="qty">
                <button onClick={() => updateItem(item._id, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateItem(item._id, item.quantity + 1)}>+</button>
              </div>
            </div>
            <button className="text-btn" onClick={() => removeItem(item._id)}>Remove</button>
          </div>
        ))}
        {items.length > 0 && quote && (
          <div className="checkout">
            <form className="form" onSubmit={redeem}>
              <label htmlFor="code">Promotion code</label>
              <input id="code" className="field" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promotion code" />
              <button className="btn" type="submit">Apply</button>
              {message && <p>{message}</p>}
            </form>
            <div className="summary">
              <div><span>Subtotal</span><span>{money(quote.subtotal)}</span></div>
              <div><span>Discount</span><span>{money(quote.discount)}</span></div>
              <div><span>Delivery</span><span>{quote.shipping ? money(quote.shipping) : "Complimentary"}</span></div>
              <div><span>GST included</span><span>{money(quote.gst)}</span></div>
              <div><strong>Total</strong><strong>{money(quote.total)}</strong></div>
              <Link className="btn primary" href="/checkout" style={{ display: "inline-block", marginTop: 12 }}>Checkout</Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
