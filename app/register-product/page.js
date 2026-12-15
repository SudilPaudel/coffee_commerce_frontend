"use client";

import { useState } from "react";
import { api } from "../../lib/api";

export default function RegisterProductPage() {
  const [form, setForm] = useState({ email: "", productName: "", serial: "", purchasedAt: "" });
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    try {
      const data = await api("/api/registrations", { method: "POST", body: JSON.stringify(form) });
      setMessage(data.message);
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="wrap section">
      <h1>Register a product</h1>
      <p className="lede">Keep the serial number with your purchase so warranty support can find it quickly.</p>
      <form className="form" onSubmit={submit}>
        <input className="field" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="field" placeholder="Product name" value={form.productName} onChange={(e) => setForm({ ...form, productName: e.target.value })} />
        <input className="field" placeholder="Serial number" value={form.serial} onChange={(e) => setForm({ ...form, serial: e.target.value })} />
        <input className="field" type="date" value={form.purchasedAt} onChange={(e) => setForm({ ...form, purchasedAt: e.target.value })} />
        <button className="btn primary" type="submit">Register</button>
        {message && <p>{message}</p>}
      </form>
    </main>
  );
}
