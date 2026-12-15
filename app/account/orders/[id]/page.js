"use client";

import { use, useEffect, useState } from "react";
import { api } from "../../../../lib/api";
import { money, shortDate, statusLabel } from "../../../../lib/format";

export default function AccountOrderPage({ params }) {
  const { id } = use(params);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api(`/api/account/orders/${id}`)
      .then((data) => setOrder(data.order))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <main className="wrap section"><p className="error">{error}</p></main>;
  if (!order) return <main className="wrap section"><p>Loading order…</p></main>;

  return (
    <main className="wrap section">
      <h1>{order.orderNumber}</h1>
      <p>{statusLabel(order.status)} · {shortDate(order.createdAt)}</p>
      {order.items.map((item) => (
        <p key={item._id || item.name}>{item.name} · {item.colour} × {item.quantity} · {money(item.price)}</p>
      ))}
      <p>Total {money(order.total)}</p>
      {order.trackingNumber && <p>Tracking {order.trackingNumber}</p>}
      {(order.timeline || []).map((event, index) => (
        <p key={index}>{shortDate(event.at)} · {event.note}</p>
      ))}
    </main>
  );
}
