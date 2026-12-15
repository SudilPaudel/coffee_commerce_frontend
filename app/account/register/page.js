"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api, setToken } from "../../../lib/api";
import { useStore } from "../../../components/Providers";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const router = useRouter();
  const { refreshUser } = useStore();

  async function submit(event) {
    event.preventDefault();
    try {
      const data = await api("/api/auth/register", { method: "POST", body: JSON.stringify(form) });
      setToken(data.token);
      await refreshUser();
      router.push("/account");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="eyebrow">Account</div>
        <h1>Create an account</h1>
        <p className="muted">Save orders, addresses and registered products in one place.</p>
        <form className="form" onSubmit={submit}>
          <label htmlFor="name">Name</label>
          <input id="name" className="field" autoComplete="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <label htmlFor="register-email">Email</label>
          <input id="register-email" className="field" type="email" autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <label htmlFor="register-password">Password</label>
          <input id="register-password" className="field" type="password" autoComplete="new-password" required minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <p className="muted">Use at least 8 characters.</p>
          {error && <p className="error">{error}</p>}
          <button className="btn primary" type="submit">Create account</button>
        </form>
        <p>Already have an account? <Link href="/account/login">Sign in</Link></p>
      </section>
    </main>
  );
}
