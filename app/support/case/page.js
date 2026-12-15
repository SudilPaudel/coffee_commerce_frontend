"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "../../../lib/api";

function CaseForm() {
  const params = useSearchParams();
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: params.get("topic") || "Product support",
    message: "",
  });
  const [sent, setSent] = useState("");

  async function send(event) {
    event.preventDefault();
    try {
      const data = await api("/api/contact", { method: "POST", body: JSON.stringify(form) });
      setSent(data.message);
    } catch (error) {
      setSent(error.message);
    }
  }

  return (
    <main className="wrap section support-detail">
      <div className="eyebrow">Help & Support</div>
      <h1>Create a support case</h1>
      <p className="lede">Tell us the model, serial number or order number if you have them. The care team replies within one business day.</p>
      <form className="form" onSubmit={send}>
        <input className="field" placeholder="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} aria-label="Name" />
        <input className="field" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} aria-label="Email" />
        <input className="field" placeholder="Topic" value={form.topic} onChange={(event) => setForm({ ...form, topic: event.target.value })} aria-label="Topic" />
        <textarea rows="5" placeholder="How can we help?" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} aria-label="Message" />
        <button className="btn primary" type="submit">Send case</button>
        {sent && <p>{sent}</p>}
      </form>
      <p><Link href="/support">Back to Help & Support</Link></p>
    </main>
  );
}

export default function SupportCasePage() {
  return (
    <Suspense fallback={<main className="wrap section"><p>Loading…</p></main>}>
      <CaseForm />
    </Suspense>
  );
}
