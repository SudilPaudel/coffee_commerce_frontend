"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "../../../components/AdminShell";
import { api } from "../../../lib/api";
import { useStore } from "../../../components/Providers";

function ReviewsAdmin() {
  const { user } = useStore();
  const [items, setItems] = useState([]);

  async function load() {
    const data = await api("/api/admin/reviews");
    setItems(data.items || []);
  }

  useEffect(() => {
    if (user && user.role !== "customer") load();
  }, [user]);

  async function setStatus(id, status) {
    await api(`/api/admin/reviews/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
    await load();
  }

  return (
    <div>
      <h1>Reviews</h1>
      <table className="table">
        <thead><tr><th>Product</th><th>Review</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id}>
              <td>{item.product?.name}</td>
              <td>{item.rating}/5 · {item.title}<br />{item.body}</td>
              <td>{item.status}</td>
              <td>
                <button className="text-btn" onClick={() => setStatus(item._id, "approved")}>Approve</button>
                {" "}
                <button className="text-btn" onClick={() => setStatus(item._id, "rejected")}>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ReviewsPage() {
  return <AdminShell><ReviewsAdmin /></AdminShell>;
}
