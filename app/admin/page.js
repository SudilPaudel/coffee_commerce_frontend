"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AdminShell } from "../../components/AdminShell";
import { api } from "../../lib/api";
import { money, statusLabel } from "../../lib/format";
import { useStore } from "../../components/Providers";

function Dashboard() {
  const { user } = useStore();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || user.role === "customer") return;
    api("/api/admin/stats").then(setStats).catch((err) => setError(err.message));
  }, [user]);

  if (error) return <p className="error">{error}</p>;
  if (!stats) return <p>Loading dashboard…</p>;

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="stat-grid">
        <div className="stat"><div className="muted">Revenue</div><strong>{money(stats.revenue)}</strong></div>
        <div className="stat"><div className="muted">Orders</div><strong>{stats.orders}</strong></div>
        <div className="stat"><div className="muted">Products</div><strong>{stats.products}</strong></div>
        <div className="stat"><div className="muted">Customers</div><strong>{stats.customers}</strong></div>
      </div>
      <p style={{ marginTop: 18 }}>Pending reviews: {stats.pendingReviews} · New messages: {stats.newMessages}</p>
      <h2>Recent orders</h2>
      <table className="table">
        <thead><tr><th>Order</th><th>Email</th><th>Status</th><th>Total</th></tr></thead>
        <tbody>
          {(stats.recent || []).map((order) => (
            <tr key={order._id}>
              <td><Link href={`/admin/orders/${order._id}`}>{order.orderNumber}</Link></td>
              <td>{order.email}</td>
              <td>{statusLabel(order.status)}</td>
              <td>{money(order.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Low stock</h2>
      {(stats.lowStock || []).map((item) => <p key={item._id}>{item.name} · {item.stock} left</p>)}
    </div>
  );
}

export default function AdminPage() {
  return <AdminShell><Dashboard /></AdminShell>;
}
