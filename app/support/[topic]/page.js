"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { supportTopics } from "../../../lib/support";

export default function SupportTopicPage() {
  const { topic } = useParams();
  const item = supportTopics.find((entry) => entry.slug === topic);

  if (!item) {
    return (
      <main className="wrap section">
        <h1>Topic not found</h1>
        <Link href="/support">Back to Help & Support</Link>
      </main>
    );
  }

  return (
    <main className="wrap section support-detail">
      <div className="eyebrow">Help & Support</div>
      <h1>{item.title}</h1>
      <p className="lede">{item.summary}</p>
      <img src={item.image} alt="" />
      <ol className="guide-list">
        {item.steps.map((step) => <li key={step}>{step}</li>)}
      </ol>
      <div className="owner-actions">
        {item.links.map(([href, label]) => (
          <Link className="btn" key={href} href={href}>{label}</Link>
        ))}
      </div>
      <p><Link href="/support">Back to Help & Support</Link></p>
    </main>
  );
}
