"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "../../../components/AdminShell";
import { api } from "../../../lib/api";
import { useStore } from "../../../components/Providers";

function HomepageAdmin() {
  const { user } = useStore();
  const [home, setHome] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!user || user.role === "customer") return;
    api("/api/admin/homepage").then((data) => setHome(data.homepage));
  }, [user]);

  if (!home) return <p>Loading homepage…</p>;

  function updateHero(index, key, value) {
    const hero = home.hero.map((item, i) => (i === index ? { ...item, [key]: value } : item));
    setHome({ ...home, hero });
  }

  function updateSection(index, key, value) {
    const sections = home.sections.map((item, i) => (i === index ? { ...item, [key]: value } : item));
    setHome({ ...home, sections });
  }

  async function save() {
    await api("/api/admin/homepage", { method: "PUT", body: JSON.stringify(home) });
    setMessage("Homepage saved. Refresh the store to see the change.");
  }

  return (
    <div>
      <h1>Homepage</h1>
      <label>Announcement</label>
      <input className="field" value={home.announcement || ""} onChange={(e) => setHome({ ...home, announcement: e.target.value })} />
      <h2>Hero video</h2>
      <p className="muted">The homepage plays this video behind the headline. Upload a new file or paste a path such as /videos/hero-espresso.mp4.</p>
      <label>Video URL</label>
      <input className="field" value={home.heroVideo || ""} onChange={(e) => setHome({ ...home, heroVideo: e.target.value })} />
      <label>Poster image</label>
      <input className="field" value={home.heroPoster || ""} onChange={(e) => setHome({ ...home, heroPoster: e.target.value })} />
      <input
        type="file"
        accept="video/mp4,video/webm,video/quicktime"
        onChange={async (event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          const body = new FormData();
          body.append("file", file);
          body.append("alt", file.name);
          try {
            const data = await api("/api/admin/media", { method: "POST", body });
            setHome((current) => ({ ...current, heroVideo: data.item.url }));
            setMessage("Video uploaded. Save the homepage to publish it.");
          } catch (error) {
            setMessage(error.message);
          }
        }}
      />
      {home.heroVideo && (
        <video src={home.heroVideo} poster={home.heroPoster || ""} controls muted style={{ width: "100%", maxWidth: 560, margin: "12px 0", borderRadius: 16 }} />
      )}
      <h2>Hero slides</h2>
      {(home.hero || []).map((slide, index) => (
        <div className="form" key={index} style={{ marginBottom: 16 }}>
          <input className="field" value={slide.title || ""} onChange={(e) => updateHero(index, "title", e.target.value)} />
          <input className="field" value={slide.subtitle || ""} onChange={(e) => updateHero(index, "subtitle", e.target.value)} />
          <input className="field" value={slide.image || ""} onChange={(e) => updateHero(index, "image", e.target.value)} />
          <input className="field" value={slide.ctaLabel || ""} onChange={(e) => updateHero(index, "ctaLabel", e.target.value)} />
          <input className="field" value={slide.ctaHref || ""} onChange={(e) => updateHero(index, "ctaHref", e.target.value)} />
        </div>
      ))}
      <h2>Editorial sections</h2>
      {(home.sections || []).map((section, index) => (
        <div className="form" key={index} style={{ marginBottom: 16 }}>
          <input className="field" value={section.title || ""} onChange={(e) => updateSection(index, "title", e.target.value)} />
          <textarea rows="3" value={section.body || ""} onChange={(e) => updateSection(index, "body", e.target.value)} />
          <input className="field" value={section.image || ""} onChange={(e) => updateSection(index, "image", e.target.value)} />
        </div>
      ))}
      <button className="btn primary" onClick={save}>Save homepage</button>
      {message && <p>{message}</p>}
    </div>
  );
}

export default function HomepagePage() {
  return <AdminShell><HomepageAdmin /></AdminShell>;
}
