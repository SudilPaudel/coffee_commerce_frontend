"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "../../components/Providers";
import { api } from "../../lib/api";
import { money } from "../../lib/format";

export default function CheckoutPage() {
  const { user, cart, quote, refreshCart } = useStore();
  const router = useRouter();
  const [method, setMethod] = useState("standard");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    email: user?.email || "",
    firstName: user?.addresses?.[0]?.firstName || "",
    lastName: user?.addresses?.[0]?.lastName || "",
    line1: user?.addresses?.[0]?.line1 || "",
    suburb: user?.addresses?.[0]?.suburb || "",
    state: user?.addresses?.[0]?.state || "VIC",
    postcode: user?.addresses?.[0]?.postcode || "",
    phone: user?.phone || "",
    cardNumber: "",
    expiry: "",
    cvc: "",
    customerNote: "",
  });

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const data = await api("/api/checkout", {
        method: "POST",
        body: JSON.stringify({
          email: form.email,
          shippingMethod: method,
          cardNumber: form.cardNumber,
          customerNote: form.customerNote,
          shippingAddress: {
            firstName: form.firstName,
            lastName: form.lastName,
            line1: form.line1,
            suburb: form.suburb,
            state: form.state,
            postcode: form.postcode,
            phone: form.phone,
            country: "Australia",
          },
        }),
      });
      await refreshCart();
      router.push(`/order/${data.order.orderNumber}?email=${encodeURIComponent(form.email)}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (!(cart?.items || []).length) {
    return <main className="wrap section"><h1>Checkout</h1><p>Your bag is empty.</p></main>;
  }

  return (
    <main className="wrap">
      <div className="checkout">
        <form className="form" onSubmit={submit} style={{ maxWidth: "none" }}>
          <h1>Checkout</h1>
          <p className="muted">Enter your delivery details and payment card to place the order.</p>
          <input className="field" required type="email" placeholder="Email" value={form.email} onChange={(e) => set("email", e.target.value)} />
          <div className="two">
            <input className="field" required placeholder="First name" value={form.firstName} onChange={(e) => set("firstName", e.target.value)} />
            <input className="field" required placeholder="Last name" value={form.lastName} onChange={(e) => set("lastName", e.target.value)} />
          </div>
          <input className="field" required placeholder="Street address" value={form.line1} onChange={(e) => set("line1", e.target.value)} />
          <div className="two">
            <input className="field" required placeholder="Suburb" value={form.suburb} onChange={(e) => set("suburb", e.target.value)} />
            <input className="field" required placeholder="Postcode" value={form.postcode} onChange={(e) => set("postcode", e.target.value)} />
          </div>
          <div className="two">
            <select className="field" value={form.state} onChange={(e) => set("state", e.target.value)}>
              {["ACT", "NSW", "NT", "QLD", "SA", "TAS", "VIC", "WA"].map((state) => <option key={state}>{state}</option>)}
            </select>
            <input className="field" placeholder="Phone" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
          </div>
          <label>Delivery</label>
          <select className="field" value={method} onChange={(e) => setMethod(e.target.value)}>
            <option value="standard">Standard delivery</option>
            <option value="express">Express delivery · $14.95</option>
          </select>
          <h2>Payment</h2>
          <input className="field" required inputMode="numeric" autoComplete="cc-number" placeholder="Card number" value={form.cardNumber} onChange={(e) => set("cardNumber", e.target.value)} />
          <div className="two">
            <input className="field" required autoComplete="cc-exp" placeholder="MM/YY" value={form.expiry} onChange={(e) => set("expiry", e.target.value)} />
            <input className="field" required autoComplete="cc-csc" placeholder="CVC" value={form.cvc} onChange={(e) => set("cvc", e.target.value)} />
          </div>
          <p className="muted">Card details are used to complete this order. Only the last four digits are kept with the order record.</p>
          <textarea rows="3" placeholder="Delivery note" value={form.customerNote} onChange={(e) => set("customerNote", e.target.value)} />
          {error && <p className="error">{error}</p>}
          <button className="btn primary" disabled={busy} type="submit">{busy ? "Placing order" : "Place order"}</button>
        </form>
        <div className="summary">
          {(cart.items || []).map((item) => (
            <div key={item._id}><span>{item.name} × {item.quantity}</span><span>{money(item.price * item.quantity)}</span></div>
          ))}
          {quote && (
            <>
              <div><span>Subtotal</span><span>{money(quote.subtotal)}</span></div>
              <div><span>Discount</span><span>{money(quote.discount)}</span></div>
              <div><span>Delivery</span><span>{method === "express" ? money(14.95) : quote.shipping ? money(quote.shipping) : "Complimentary"}</span></div>
              <div><strong>Total</strong><strong>{money(method === "express" ? quote.total - (quote.shipping || 0) + 14.95 : quote.total)}</strong></div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
