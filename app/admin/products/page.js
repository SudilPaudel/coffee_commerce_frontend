"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "../../../components/AdminShell";
import { api } from "../../../lib/api";
import { money } from "../../../lib/format";
import { useStore } from "../../../components/Providers";

const empty = {
  name: "",
  price: 0,
  stock: 0,
  category: "",
  shortDescription: "",
  description: "",
  images: "/images/cup.jpg",
  status: "published",
  sku: "",
};

function ProductsAdmin() {
  const { user } = useStore();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");

  async function load() {
    const [catalog, cats] = await Promise.all([
      api(`/api/admin/products${q ? `?q=${encodeURIComponent(q)}` : ""}`),
      api("/api/admin/categories"),
    ]);
    setProducts(catalog.products || []);
    setCategories(cats.categories || []);
    if (!form.category && cats.categories?.[0]) setForm((current) => ({ ...current, category: cats.categories[0]._id }));
  }

  useEffect(() => {
    if (user && user.role !== "customer") load().catch((err) => setError(err.message));
  }, [user]);

  function startEdit(product) {
    setEditing(product._id);
    setForm({
      name: product.name,
      price: product.price,
      stock: product.stock,
      category: product.category?._id || product.category,
      shortDescription: product.shortDescription || "",
      description: product.description || "",
      images: (product.images || []).join(", "),
      status: product.status,
      sku: product.sku,
      featured: product.featured,
      bestseller: product.bestseller,
      slug: product.slug,
    });
  }

  async function save(event) {
    event.preventDefault();
    const body = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      images: String(form.images).split(",").map((item) => item.trim()).filter(Boolean),
    };
    try {
      if (editing) await api(`/api/admin/products/${editing}`, { method: "PUT", body: JSON.stringify(body) });
      else await api("/api/admin/products", { method: "POST", body: JSON.stringify(body) });
      setEditing(null);
      setForm({ ...empty, category: categories[0]?._id || "" });
      await load();
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(id) {
    try {
      await api(`/api/admin/products/${id}`, { method: "DELETE" });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>Products</h1>
      {error && <p className="error">{error}</p>}
      <div className="toolbar">
        <input className="field" style={{ maxWidth: 240 }} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" />
        <button className="btn" onClick={() => load()}>Search</button>
      </div>
      <form className="form" onSubmit={save} style={{ maxWidth: 720, marginBottom: 24 }}>
        <h2>{editing ? "Edit product" : "New product"}</h2>
        <input className="field" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="field" placeholder="SKU" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
        <select className="field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          {categories.map((category) => <option key={category._id} value={category._id}>{category.name}</option>)}
        </select>
        <div className="two">
          <input className="field" type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <input className="field" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
        </div>
        <input className="field" placeholder="Short description" value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} />
        <textarea rows="4" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input className="field" placeholder="Image paths, comma separated" value={form.images} onChange={(e) => setForm({ ...form, images: e.target.value })} />
        <select className="field" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </select>
        <label><input type="checkbox" checked={!!form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
        <label><input type="checkbox" checked={!!form.bestseller} onChange={(e) => setForm({ ...form, bestseller: e.target.checked })} /> Bestseller</label>
        <button className="btn primary" type="submit">{editing ? "Save product" : "Create product"}</button>
      </form>
      <table className="table">
        <thead><tr><th>Name</th><th>Price</th><th>Stock</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id}>
              <td>{product.name}</td>
              <td>{money(product.price)}</td>
              <td>{product.stock}</td>
              <td>{product.status}</td>
              <td>
                <button className="text-btn" onClick={() => startEdit(product)}>Edit</button>
                {" "}
                <button className="text-btn" onClick={() => remove(product._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ProductsPage() {
  return <AdminShell><ProductsAdmin /></AdminShell>;
}
