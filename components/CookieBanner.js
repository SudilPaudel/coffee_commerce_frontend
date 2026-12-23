"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [settings, setSettings] = useState(false);

  useEffect(() => {
    setVisible(!localStorage.getItem("naulomatic_cookies"));
  }, []);

  function choose(value) {
    localStorage.setItem("naulomatic_cookies", value);
    setVisible(false);
  }

  if (!visible) return null;
  return (
    <div className="cookie" role="dialog" aria-label="Cookie notice">
      <div>
        <strong>Cookies on this site</strong>
        <p className="muted" style={{ margin: "6px 0 0" }}>
          We use essential storage for your bag and sign-in. Optional measurement stays off unless you accept it. Read the <Link href="/pages/cookies">cookie notice</Link>.
        </p>
        {settings && <p>Essential storage is always on. Analytics can be accepted or left off.</p>}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button className="btn" onClick={() => setSettings((v) => !v)}>Cookie settings</button>
        <button className="btn" onClick={() => choose("rejected")}>Reject optional</button>
        <button className="btn primary" onClick={() => choose("accepted")}>Accept all</button>
      </div>
    </div>
  );
}
