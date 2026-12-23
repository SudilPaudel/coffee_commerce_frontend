"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AdminShell } from "../../../components/AdminShell";
import { api } from "../../../lib/api";
import { money, shortDate, statusLabel } from "../../../lib/format";
import { useStore } from "../../../components/Providers";

function OrdersAdmin() {
  const { user } = useStore();
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [error, setError] = useState("");

  async function load() {
    const query = new URLSearchParams();
    if (status) query.set("status", status);
    if (q) query.set("q", q);
    try {
      const data = await api(`/api/admin/orders?${query.toString()}`);
      setOrders(data.orders || []);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    if (user && user.role !== "customer") load();
  }, [user, status]);

  async function exportCsv() {
    const token = localStorage.getItem("naulomatic_token");
    const res = await fetch("/api/admin/orders/export", { headers: { Authorization: `Bearer ${token}` } });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "orders.csv";
    link.click();
  }

  return (
    <div>
      <h1>Orders</h1>
      <div className="toolbar">
        <input className="field" style={{ maxWidth: 240 }} placeholder="Search order or email" value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="btn" onClick={load}>Search</button>
        <select className="field" style={{ maxWidth: 180 }} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {["paid", "processing", "shipped", "delivered", "cancelled", "refunded"].map((item) => <option key={item}>{item}</option>)}
        </select>
        <button className="btn" onClick={exportCsv}>Export CSV</button>
      </div>
      {error && <p className="error">{error}</p>}
      <table className="table">
        <thead><tr><th>Order</th><th>Customer</th><th>Status</th><th>Total</th><th>Placed</th></tr></thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td><Link href={`/admin/orders/${order._id}`}>{order.orderNumber}</Link></td>
              <td>{order.email}</td>
              <td><span className="badge">{statusLabel(order.status)}</span></td>
              <td>{money(order.total)}</td>
              <td>{shortDate(order.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function OrdersPage() {
  return <AdminShell><OrdersAdmin /></AdminShell>;
}
