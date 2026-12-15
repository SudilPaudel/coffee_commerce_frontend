"use client";

import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { useStore } from "./Providers";

export function CollectionAdmin({ title, endpoint, fields, createDefaults }) {
  const { user } = useStore();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(createDefaults);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  async function load() {
    const data = await api(endpoint);
    setItems(data.items || data.categories || []);
  }

  useEffect(() => {
    if (user && user.role !== "customer") load().catch((err) => setError(err.message));
  }, [user]);

  async function save(event) {
    event.preventDefault();
    try {
      if (editing) await api(`${endpoint}/${editing}`, { method: "PUT", body: JSON.stringify(form) });
      else await api(endpoint, { method: "POST", body: JSON.stringify(form) });
      setEditing(null);
      setForm(createDefaults);
      await load();
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(id) {
    try {
      await api(`${endpoint}/${id}`, { method: "DELETE" });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>{title}</h1>
      {error && <p className="error">{error}</p>}
      <form className="form" onSubmit={save} style={{ maxWidth: 720, marginBottom: 24 }}>
        {fields.map((field) => (
          <label key={field.key}>
            {field.label}
            {field.type === "textarea" ? (
              <textarea rows="4" value={form[field.key] || ""} onChange={(e) => setForm({ ...form, [field.key]: e.target.value })} />
            ) : field.type === "checkbox" ? (
              <input type="checkbox" checked={!!form[field.key]} onChange={(e) => setForm({ ...form, [field.key]: e.target.checked })} />
            ) : (
              <input
                className="field"
                type={field.type || "text"}
                value={form[field.key] ?? ""}
                onChange={(e) => setForm({ ...form, [field.key]: field.type === "number" ? Number(e.target.value) : e.target.value })}
              />
            )}
          </label>
        ))}
        <button className="btn primary" type="submit">{editing ? "Save" : "Create"}</button>
      </form>
      <table className="table">
        <thead>
          <tr>
            {fields.slice(0, 3).map((field) => <th key={field.key}>{field.label}</th>)}
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id}>
              {fields.slice(0, 3).map((field) => <td key={field.key}>{String(item[field.key] ?? "")}</td>)}
              <td>
                <button className="text-btn" onClick={() => { setEditing(item._id); setForm({ ...createDefaults, ...item }); }}>Edit</button>
                {" "}
                <button className="text-btn" onClick={() => remove(item._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
