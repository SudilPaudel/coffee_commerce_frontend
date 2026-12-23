"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { api, setToken } from "../lib/api";
import { useStore } from "./Providers";

const links = [
  ["/admin", "Dashboard"],
  ["/admin/orders", "Orders"],
  ["/admin/products", "Products"],
  ["/admin/categories", "Categories"],
  ["/admin/homepage", "Homepage"],
  ["/admin/pages", "Pages"],
  ["/admin/recipes", "Recipes"],
  ["/admin/journal", "Journal"],
  ["/admin/coupons", "Promotions"],
  ["/admin/reviews", "Reviews"],
  ["/admin/customers", "Customers"],
  ["/admin/messages", "Messages"],
  ["/admin/media", "Media"],
  ["/admin/settings", "Settings"],
  ["/admin/users", "Staff"],
];

export function AdminShell({ children }) {
  const { user, ready, refreshUser, logout } = useStore();
  const router = useRouter();
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const staff = user && ["admin", "editor", "support"].includes(user.role);

  useEffect(() => {
    if (ready && user && user.role === "customer") setError("This account cannot open administration.");
  }, [ready, user]);

  async function login(event) {
    event.preventDefault();
    try {
      const data = await api("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
      if (!data?.user || !["admin", "editor", "support"].includes(data.user.role)) {
        setError("This account cannot open administration.");
        return;
      }
      setToken(data.token);
      await refreshUser();
    } catch (err) {
      setError(err.message);
    }
  }

  if (!ready) return <main className="wrap section"><p>Opening administration…</p></main>;

  if (!staff) {
    return (
      <main className="auth-page">
        <section className="auth-card">
          <div className="eyebrow">Staff</div>
          <h1>Administration</h1>
          <p className="muted">Sign in with your staff account to manage the store.</p>
          <form className="form" onSubmit={login}>
            <label htmlFor="staff-email">Email</label>
            <input id="staff-email" className="field" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <label htmlFor="staff-password">Password</label>
            <input id="staff-password" className="field" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            {error && <p className="error">{error}</p>}
            <button className="btn primary" type="submit">Sign in</button>
          </form>
          <p><Link href="/">Return to the store</Link></p>
        </section>
      </main>
    );
  }

  return (
    <div className="admin">
      <aside className="admin-side">
        <img className="admin-logo" src="/brand/naulomatic-logo-white.png" alt="Naulomatic" />
        <p className="muted">{user.name} · {user.role}</p>
        {links.map(([href, label]) => (
          <Link key={href} href={href} style={{ background: pathname === href ? "rgba(255,255,255,0.1)" : "transparent" }}>{label}</Link>
        ))}
        <Link href="/">View store</Link>
        <button className="text-btn" style={{ color: "white", marginTop: 12 }} onClick={() => { logout(); router.push("/admin"); }}>Sign out</button>
      </aside>
      <div className="admin-main">{children}</div>
    </div>
  );
}
