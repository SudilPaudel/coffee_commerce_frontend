"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "../../../components/AdminShell";
import { api } from "../../../lib/api";
import { useStore } from "../../../components/Providers";

function CustomersAdmin() {
  const { user } = useStore();
  const [customers, setCustomers] = useState([]);
  const [error, setError] = useState("");

  async function load() {
    try {
      const data = await api("/api/admin/customers");
      setCustomers(data.customers || []);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    if (user && user.role !== "customer") load();
  }, [user]);

  async function toggle(customer) {
    await api(`/api/admin/customers/${customer._id}`, { method: "PATCH", body: JSON.stringify({ active: !customer.active }) });
    await load();
  }

  return (
    <div>
      <h1>Customers</h1>
      {error && <p className="error">{error}</p>}
      <table className="table">
        <thead><tr><th>Name</th><th>Email</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer._id}>
              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>{customer.active ? "Active" : "Disabled"}</td>
              <td><button className="text-btn" onClick={() => toggle(customer)}>{customer.active ? "Disable" : "Enable"}</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CustomersPage() {
  return <AdminShell><CustomersAdmin /></AdminShell>;
}
