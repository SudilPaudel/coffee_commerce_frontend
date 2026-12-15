"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "../../../components/AdminShell";
import { api } from "../../../lib/api";
import { useStore } from "../../../components/Providers";

function MessagesAdmin() {
  const { user } = useStore();
  const [items, setItems] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  async function load() {
    const [messages, newsletter, regs] = await Promise.all([
      api("/api/admin/messages"),
      api("/api/admin/newsletter"),
      api("/api/admin/registrations"),
    ]);
    setItems(messages.items || []);
    setSubscribers(newsletter.items || []);
    setRegistrations(regs.items || []);
  }

  useEffect(() => {
    if (user && user.role !== "customer") load();
  }, [user]);

  async function mark(id, status) {
    await api(`/api/admin/messages/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
    await load();
  }

  return (
    <div>
      <h1>Messages</h1>
      <table className="table">
        <thead><tr><th>From</th><th>Message</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id}>
              <td>{item.name}<br />{item.email}</td>
              <td>{item.topic}<br />{item.message}</td>
              <td>{item.status}</td>
              <td><button className="text-btn" onClick={() => mark(item._id, "read")}>Mark read</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Newsletter</h2>
      {subscribers.map((item) => <p key={item._id}>{item.email}</p>)}
      <h2>Product registrations</h2>
      {registrations.map((item) => <p key={item._id}>{item.productName} · {item.serial} · {item.email}</p>)}
    </div>
  );
}

export default function MessagesPage() {
  return <AdminShell><MessagesAdmin /></AdminShell>;
}
