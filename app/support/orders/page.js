"use client";

import Link from "next/link";
import { supportTopics } from "../../../lib/support";

export default function SupportOrdersPage() {
  const topic = supportTopics.find((item) => item.slug === "orders");
  return (
    <main className="wrap section support-detail">
      <div className="eyebrow">Help & Support</div>
      <h1>Orders, shipping & returns</h1>
      <p className="lede">{topic.summary}</p>
      <img src={topic.image} alt="" />
      <ol className="guide-list">
        {topic.steps.map((step) => <li key={step}>{step}</li>)}
      </ol>
      <div className="owner-actions">
        {topic.links.map(([href, label]) => (
          <Link className="btn" key={href} href={href}>{label}</Link>
        ))}
        <Link className="btn" href="/account">View your orders</Link>
      </div>
      <p><Link href="/support">Back to Help & Support</Link></p>
    </main>
  );
}
