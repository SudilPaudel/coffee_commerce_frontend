"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "../../lib/api";
import { money, shortDate, statusLabel } from "../../lib/format";
import { useStore } from "../../components/Providers";

export default function AccountPage() {
  const { user, logout, refreshUser, ready } = useStore();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [profile, setProfile] = useState({ name: "", phone: "" });
  const [address, setAddress] = useState({ line1: "", suburb: "", state: "VIC", postcode: "", firstName: "", lastName: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      router.push("/account/login");
      return;
    }
    setProfile({ name: user.name || "", phone: user.phone || "" });
    api("/api/account/orders").then((data) => setOrders(data.orders || [])).catch(() => {});
    api("/api/auth/wishlist").then((data) => setWishlist(data.products || [])).catch(() => {});
    api("/api/registrations").then((data) => setRegistrations(data.registrations || [])).catch(() => {});
  }, [user, ready, router]);

  if (!user) return <main className="wrap section"><p>Checking your account…</p></main>;

  async function saveProfile(event) {
    event.preventDefault();
    await api("/api/auth/profile", { method: "PATCH", body: JSON.stringify(profile) });
    await refreshUser();
    setMessage("Profile saved.");
  }

  async function saveAddress(event) {
    event.preventDefault();
    await api("/api/auth/addresses", { method: "POST", body: JSON.stringify(address) });
    await refreshUser();
    setMessage("Address saved.");
  }

  async function cancelOrder(id) {
    try {
      await api(`/api/account/orders/${id}/cancel`, { method: "POST" });
      const data = await api("/api/account/orders");
      setOrders(data.orders || []);
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="wrap section">
      <div className="eyebrow">My Naulomatic</div>
      <h1>Hello, {user.name}</h1>
      <button className="btn" onClick={() => { logout(); router.push("/"); }}>Sign out</button>
      {["admin", "editor", "support"].includes(user.role) && <p><Link href="/admin">Open administration</Link></p>}
      {message && <p className="notice">{message}</p>}

      <section className="section">
        <h2>Orders</h2>
        {!orders.length && <p>No orders yet.</p>}
        {orders.map((order) => (
          <article className="notice" key={order._id} style={{ marginBottom: 10 }}>
            <strong>{order.orderNumber}</strong> · {statusLabel(order.status)} · {money(order.total)} · {shortDate(order.createdAt)}
            <div>
              <Link href={`/account/orders/${order._id}`}>View order</Link>
              {["pending", "paid", "processing"].includes(order.status) && (
                <button className="text-btn" onClick={() => cancelOrder(order._id)}>Cancel</button>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="section">
        <h2>Saved pieces</h2>
        {!wishlist.length && <p>Nothing saved yet.</p>}
        {wishlist.map((product) => (
          <p key={product._id}><Link href={`/product/${product.slug}`}>{product.name}</Link> · {money(product.price)}</p>
        ))}
      </section>

      <section className="section">
        <h2>Registered products</h2>
        {registrations.map((item) => <p key={item._id}>{item.productName} · {item.serial}</p>)}
        <Link href="/register-product">Register another product</Link>
      </section>

      <section className="section">
        <h2>Profile</h2>
        <form className="form" onSubmit={saveProfile}>
          <input className="field" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
          <input className="field" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} placeholder="Phone" />
          <button className="btn" type="submit">Save profile</button>
        </form>
      </section>

      <section className="section">
        <h2>Addresses</h2>
        {(user.addresses || []).map((item) => (
          <p key={item._id}>{item.line1}, {item.suburb} {item.state} {item.postcode}</p>
        ))}
        <form className="form" onSubmit={saveAddress}>
          <div className="two">
            <input className="field" placeholder="First name" value={address.firstName} onChange={(e) => setAddress({ ...address, firstName: e.target.value })} />
            <input className="field" placeholder="Last name" value={address.lastName} onChange={(e) => setAddress({ ...address, lastName: e.target.value })} />
          </div>
          <input className="field" placeholder="Street" value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} />
          <input className="field" placeholder="Suburb" value={address.suburb} onChange={(e) => setAddress({ ...address, suburb: e.target.value })} />
          <input className="field" placeholder="Postcode" value={address.postcode} onChange={(e) => setAddress({ ...address, postcode: e.target.value })} />
          <button className="btn" type="submit">Add address</button>
        </form>
      </section>
    </main>
  );
}
