"use client";

import Link from "next/link";
import { useState } from "react";
import { api } from "../../../lib/api";
import { supportTopics } from "../../../lib/support";

export default function SupportWarrantyPage() {
  const topic = supportTopics.find((item) => item.slug === "warranty");
  const [serial, setSerial] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  async function lookup(event) {
    event.preventDefault();
    setError("");
    setResult("");
    if (orderNumber.trim()) {
      try {
        const data = await api(`/api/orders/lookup/${encodeURIComponent(orderNumber.trim())}?email=${encodeURIComponent(email.trim())}`);
        const names = (data.order.items || []).map((item) => item.name).join(", ");
        setResult(`Order ${data.order.orderNumber} is ${data.order.status}. Items: ${names || "listed on the order"}. Warranty cover is two years from purchase for manufacturing faults.`);
      } catch (err) {
        setError(err.message);
      }
      return;
    }
    if (serial.trim().length < 4) {
      setError("Enter a serial number of at least 4 characters, or an order number and email.");
      return;
    }
    setResult(`Serial ${serial.trim().toUpperCase()} can be matched to a registered machine. Naulomatic machines include a two year warranty from the purchase date. Keep proof of purchase with the serial number.`);
  }

  return (
    <main className="wrap section support-detail">
      <div className="eyebrow">Help & Support</div>
      <h1>Warranty & repairs</h1>
      <p className="lede">Look up cover with a serial number, or with the order number and email used at checkout.</p>
      <form className="form" onSubmit={lookup}>
        <input className="field" placeholder="Serial number" value={serial} onChange={(event) => setSerial(event.target.value)} aria-label="Serial number" />
        <input className="field" placeholder="Order number" value={orderNumber} onChange={(event) => setOrderNumber(event.target.value)} aria-label="Order number" />
        <input className="field" placeholder="Email used at checkout" value={email} onChange={(event) => setEmail(event.target.value)} aria-label="Email used at checkout" />
        <button className="btn primary" type="submit">Check warranty</button>
      </form>
      {error && <p className="error">{error}</p>}
      {result && <p>{result}</p>}
      <ol className="guide-list">
        {topic.steps.map((step) => <li key={step}>{step}</li>)}
      </ol>
      <div className="owner-actions">
        <Link className="btn" href="/pages/warranty">Warranty details</Link>
        <Link className="btn" href="/register-product">Register your product</Link>
        <Link className="btn" href="/support/case?topic=Warranty">Request a repair</Link>
      </div>
      <p><Link href="/support">Back to Help & Support</Link></p>
    </main>
  );
}
