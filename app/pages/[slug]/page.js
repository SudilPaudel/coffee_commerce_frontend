"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../../lib/api";

export default function CmsPage({ params }) {
  const { slug } = use(params);
  const router = useRouter();
  const [page, setPage] = useState(null);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", topic: "General", message: "" });
  const [sent, setSent] = useState("");

  useEffect(() => {
    if (slug === "faq") router.replace("/support#faq");
  }, [slug, router]);

  useEffect(() => {
    if (slug === "faq") return;
    api(`/api/pages/${slug}`)
      .then((data) => setPage(data.page))
      .catch((err) => setError(err.message));
  }, [slug]);

  async function send(event) {
    event.preventDefault();
    try {
      const data = await api("/api/contact", { method: "POST", body: JSON.stringify(form) });
      setSent(data.message);
    } catch (err) {
      setSent(err.message);
    }
  }

  if (error) return <main className="wrap section"><p className="error">{error}</p></main>;
  if (!page) return <main className="wrap section"><p>Loading…</p></main>;

  return (
    <main className="wrap section">
      <h1>{page.title}</h1>
      <div className="page-copy">{page.body}</div>
      {slug === "contact" && (
        <form className="form" onSubmit={send} style={{ marginTop: 24 }}>
          <input className="field" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="field" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="field" placeholder="Topic" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} />
          <textarea rows="5" placeholder="How can we help?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          <button className="btn primary" type="submit">Send message</button>
          {sent && <p>{sent}</p>}
        </form>
      )}
    </main>
  );
}
