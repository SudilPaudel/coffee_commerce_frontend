"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "../../../components/AdminShell";
import { api } from "../../../lib/api";
import { useStore } from "../../../components/Providers";

function UsersAdmin() {
  const { user } = useStore();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "editor" });
  const [error, setError] = useState("");

  async function load() {
    try {
      const data = await api("/api/admin/users");
      setUsers(data.users || []);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    if (user && user.role !== "customer") load();
  }, [user]);

  async function create(event) {
    event.preventDefault();
    try {
      await api("/api/admin/users", { method: "POST", body: JSON.stringify(form) });
      setForm({ name: "", email: "", password: "", role: "editor" });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>Staff</h1>
      {error && <p className="error">{error}</p>}
      <form className="form" onSubmit={create}>
        <input className="field" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="field" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="field" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <select className="field" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="editor">Editor</option>
          <option value="support">Support</option>
          <option value="admin">Admin</option>
        </select>
        <button className="btn primary" type="submit">Add staff member</button>
      </form>
      <table className="table" style={{ marginTop: 18 }}>
        <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
        <tbody>
          {users.map((item) => (
            <tr key={item._id}><td>{item.name}</td><td>{item.email}</td><td>{item.role}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function UsersPage() {
  return <AdminShell><UsersAdmin /></AdminShell>;
}
