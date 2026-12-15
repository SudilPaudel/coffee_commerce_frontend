"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api, setToken } from "../../../lib/api";
import { useStore } from "../../../components/Providers";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const { refreshUser, refreshCart } = useStore();

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const data = await api("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
      setToken(data.token);
      await refreshUser();
      await refreshCart();
      router.push(data.user.role === "customer" ? "/account" : "/admin");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="eyebrow">Account</div>
        <h1>Sign in</h1>
        <p className="muted">Sign in to view orders, saved pieces and registered products.</p>
        <form className="form" onSubmit={submit}>
          <label htmlFor="email">Email</label>
          <input id="email" className="field" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <label htmlFor="password">Password</label>
          <input id="password" className="field" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <p className="error">{error}</p>}
          <button className="btn primary" type="submit">Sign in</button>
        </form>
        <p>New here? <Link href="/account/register">Create an account</Link></p>
      </section>
    </main>
  );
}
