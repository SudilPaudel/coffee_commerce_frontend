"use client";

import Link from "next/link";

const tutorials = [
  ["Dial in a new bag", "/journal/dial-in-new-coffee", "/images/beans.jpg", "A calm sequence for grind, dose and taste."],
  ["Set up an espresso machine", "/my-products/espresso", "/images/machine-cafe.jpg", "First rinse, first shot, and steam care."],
  ["Use the countertop oven", "/my-products/ovens", "/images/kitchen3.jpg", "Preheat, tray space and a simple roast."],
  ["Care for the bench", "/pages/care", "/images/latte.jpg", "Cleaning, filters and the weekly reset."],
];

export default function TutorialsPage() {
  return (
    <main className="wrap section">
      <div className="eyebrow">Learn</div>
      <h1>Tutorials</h1>
      <p className="lede">Short guides for setup, coffee and the appliances around them.</p>
      <div className="recipe-grid">
        {tutorials.map(([title, href, image, copy]) => (
          <Link className="cat-card" key={title} href={href}>
            <img src={image} alt="" />
            <div className="card-body">
              <h3>{title}</h3>
              <p className="muted">{copy}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
