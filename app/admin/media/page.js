"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "../../../components/AdminShell";
import { api } from "../../../lib/api";
import { useStore } from "../../../components/Providers";

function MediaAdmin() {
  const { user } = useStore();
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  async function load() {
    const data = await api("/api/admin/media");
    setItems(data.items || []);
  }

  useEffect(() => {
    if (user && user.role !== "customer") load();
  }, [user]);

  async function upload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const body = new FormData();
    body.append("file", file);
    body.append("alt", file.name);
    try {
      await api("/api/admin/media", { method: "POST", body });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(id) {
    await api(`/api/admin/media/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <h1>Media</h1>
      <p className="muted">Upload images for products, pages and the homepage. The path can be pasted into those records.</p>
      <input type="file" accept="image/*" onChange={upload} />
      {error && <p className="error">{error}</p>}
      <div className="product-grid" style={{ marginTop: 18 }}>
        {items.map((item) => (
          <article className="card" key={item._id}>
            <img src={item.url} alt={item.alt} style={{ height: 140, width: "100%", objectFit: "cover" }} />
            <div className="card-body">
              <p>{item.url}</p>
              <button className="text-btn" onClick={() => remove(item._id)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function MediaPage() {
  return <AdminShell><MediaAdmin /></AdminShell>;
}
