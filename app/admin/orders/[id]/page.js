"use client";

import { use, useEffect, useState } from "react";
import { AdminShell } from "../../../../components/AdminShell";
import { api } from "../../../../lib/api";
import { money, shortDate, statusLabel } from "../../../../lib/format";

function OrderDetail({ id }) {
  const [order, setOrder] = useState(null);
  const [note, setNote] = useState("");
  const [tracking, setTracking] = useState("");
  const [error, setError] = useState("");

  async function load() {
    const data = await api(`/api/admin/orders/${id}`);
    setOrder(data.order);
    setTracking(data.order.trackingNumber || "");
  }

  useEffect(() => {
    load().catch((err) => setError(err.message));
  }, [id]);

  async function move(status) {
    try {
      const data = await api(`/api/admin/orders/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status, trackingNumber: tracking }),
      });
      setOrder(data.order);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function addNote(event) {
    event.preventDefault();
    const data = await api(`/api/admin/orders/${id}/notes`, { method: "POST", body: JSON.stringify({ body: note }) });
    setOrder(data.order);
    setNote("");
  }

  async function saveTracking() {
    const data = await api(`/api/admin/orders/${id}/tracking`, { method: "PATCH", body: JSON.stringify({ trackingNumber: tracking }) });
    setOrder(data.order);
  }

  if (error && !order) return <p className="error">{error}</p>;
  if (!order) return <p>Loading order…</p>;

  return (
    <div>
      <h1>{order.orderNumber}</h1>
      <p>{order.email} · {statusLabel(order.status)} · {money(order.total)}</p>
      {error && <p className="error">{error}</p>}
      <h2>Items</h2>
      {order.items.map((item) => (
        <p key={item._id || item.name}>{item.name} · {item.colour} × {item.quantity} · {money(item.price)}</p>
      ))}
      <p>
        {order.shippingAddress?.firstName} {order.shippingAddress?.lastName}<br />
        {order.shippingAddress?.line1}, {order.shippingAddress?.suburb} {order.shippingAddress?.state} {order.shippingAddress?.postcode}
      </p>
      <h2>Fulfilment</h2>
      <div className="toolbar">
        {["processing", "shipped", "delivered", "cancelled", "refunded"].map((status) => (
          <button key={status} className="btn" onClick={() => move(status)}>{statusLabel(status)}</button>
        ))}
      </div>
      <div className="toolbar">
        <input className="field" style={{ maxWidth: 240 }} value={tracking} onChange={(e) => setTracking(e.target.value)} placeholder="Tracking number" />
        <button className="btn" onClick={saveTracking}>Save tracking</button>
      </div>
      <h2>Timeline</h2>
      {(order.timeline || []).map((event, index) => (
        <p key={index}>{shortDate(event.at)} · {statusLabel(event.status)} · {event.note}</p>
      ))}
      <h2>Internal notes</h2>
      {(order.notes || []).map((item, index) => <p key={index}>{item.author}: {item.body}</p>)}
      <form className="form" onSubmit={addNote}>
        <textarea rows="3" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a note for the care team" />
        <button className="btn" type="submit">Add note</button>
      </form>
    </div>
  );
}

export default function AdminOrderPage({ params }) {
  const { id } = use(params);
  return <AdminShell><OrderDetail id={id} /></AdminShell>;
}
