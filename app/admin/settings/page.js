"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "../../../components/AdminShell";
import { api } from "../../../lib/api";
import { useStore } from "../../../components/Providers";

function SettingsAdmin() {
  const { user } = useStore();
  const [settings, setSettings] = useState({});
  const [message, setMessage] = useState("");
  const [audit, setAudit] = useState([]);

  useEffect(() => {
    if (!user || user.role === "customer") return;
    api("/api/admin/settings").then((data) => setSettings(data.settings || {}));
    api("/api/admin/audit").then((data) => setAudit(data.items || [])).catch(() => {});
  }, [user]);

  async function save(event) {
    event.preventDefault();
    try {
      await api("/api/admin/settings", { method: "PUT", body: JSON.stringify(settings) });
      setMessage("Settings saved.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div>
      <h1>Settings</h1>
      <form className="form" onSubmit={save}>
        {Object.keys(settings).map((key) => (
          <label key={key}>
            {key}
            <input className="field" value={settings[key] ?? ""} onChange={(e) => setSettings({ ...settings, [key]: e.target.value })} />
          </label>
        ))}
        <button className="btn primary" type="submit">Save settings</button>
        {message && <p>{message}</p>}
      </form>
      <h2>Recent activity</h2>
      {audit.map((item) => <p key={item._id}>{item.actor} · {item.action} · {item.entity}</p>)}
    </div>
  );
}

export default function SettingsPage() {
  return <AdminShell><SettingsAdmin /></AdminShell>;
}
