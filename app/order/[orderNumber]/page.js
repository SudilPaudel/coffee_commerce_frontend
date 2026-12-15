"use client";

import { use, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "../../../lib/api";
import { money, shortDate, statusLabel } from "../../../lib/format";
import { Suspense } from "react";

function OrderView({ orderNumber }) {
  const params = useSearchParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const email = params.get("email") || "";
    api(`/api/orders/lookup/${orderNumber}?email=${encodeURIComponent(email)}`)
      .then((data) => setOrder(data.order))
      .catch((err) => setError(err.message));
  }, [orderNumber, params]);

  if (error) return <main className="wrap section"><p className="error">{error}</p></main>;
  if (!order) return <main className="wrap section"><p>Finding your order…</p></main>;

  return (
    <main className="wrap section">
      <div className="eyebrow">Order confirmed</div>
      <h1>Thank you. {order.orderNumber}</h1>
      <p>A receipt has been prepared for {order.email}. Status: {statusLabel(order.status)}.</p>
      <div className="summary" style={{ maxWidth: 640, marginTop: 18 }}>
        {order.items.map((item) => (
          <div key={item._id || item.name}><span>{item.name} · {item.colour} × {item.quantity}</span><span>{money(item.price * item.quantity)}</span></div>
        ))}
        <div><span>Delivery</span><span>{money(order.shipping)}</span></div>
        <div><strong>Total</strong><strong>{money(order.total)}</strong></div>
      </div>
      <h2>Progress</h2>
      {(order.timeline || []).map((event, index) => (
        <p key={index}>{shortDate(event.at)} · {statusLabel(event.status)} · {event.note}</p>
      ))}
      {order.trackingNumber && <p>Tracking: {order.trackingNumber}</p>}
      <p>
        {order.shippingAddress?.line1}, {order.shippingAddress?.suburb} {order.shippingAddress?.state} {order.shippingAddress?.postcode}
      </p>
    </main>
  );
}

export default function OrderPage({ params }) {
  const { orderNumber } = use(params);
  return (
    <Suspense fallback={<main className="wrap section"><p>Finding your order…</p></main>}>
      <OrderView orderNumber={orderNumber} />
    </Suspense>
  );
}
