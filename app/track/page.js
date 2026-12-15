"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TrackPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const router = useRouter();
  return (
    <main className="wrap section">
      <h1>Track an order</h1>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          router.push(`/order/${orderNumber}?email=${encodeURIComponent(email)}`);
        }}
      >
        <input className="field" placeholder="Order number" value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} />
        <input className="field" placeholder="Email used at checkout" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="btn primary" type="submit">Find order</button>
      </form>
    </main>
  );
}
