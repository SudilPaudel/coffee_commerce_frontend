"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { api } from "../lib/api";
import { ProductCard } from "../components/ProductCard";

export default function HomePage() {
  const [data, setData] = useState(null);
  const [tab, setTab] = useState("espresso");
  const [tabProducts, setTabProducts] = useState([]);
  const [error, setError] = useState("");
  const rail = useRef(null);

  useEffect(() => {
    api("/api/home")
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    api(`/api/products?category=${tab}&limit=8`)
      .then((res) => setTabProducts(res.products || []))
      .catch(() => setTabProducts([]));
  }, [tab]);

  if (error) return <main className="wrap section"><p className="error">{error}</p></main>;
  if (!data) return <main className="home-loading"><p>Preparing the bench…</p></main>;

  const hero = data.homepage?.hero?.[0] || {};
  const sections = data.homepage?.sections || [];
  const video = data.homepage?.heroVideo;
  const poster = data.homepage?.heroPoster || hero.image || "/images/hero-espresso-poster.png";

  function scrollRail(direction) {
    rail.current?.scrollBy({ left: direction * 320, behavior: "smooth" });
  }

  return (
    <main className="home">
      <section className="hero">
        {video ? (
          <video className="hero-media" autoPlay muted loop playsInline poster={poster}>
            <source src={video} type="video/mp4" />
          </video>
        ) : (
          <img className="hero-media" src={poster} alt="" />
        )}
        <div className="hero-copy">
          <h1>{hero.title || "Because great coffee matters."}</h1>
          <p>{hero.subtitle || "Small, simple, glorious moments. Enjoy it every single day."}</p>
          <Link className="hero-cta" href={hero.ctaHref || "/shop/espresso"}>{hero.ctaLabel || "Shop espresso machines"}</Link>
        </div>
      </section>

      <section className="category-rail wrap-wide">
        <div className="rail-head">
          <h2>Shop by category</h2>
          <div className="rail-arrows">
            <button type="button" onClick={() => scrollRail(-1)} aria-label="Previous categories">‹</button>
            <button type="button" onClick={() => scrollRail(1)} aria-label="Next categories">›</button>
          </div>
        </div>
        <div className="rail" ref={rail}>
          {(data.categories || []).map((category) => (
            <Link className="rail-card" key={category.slug} href={`/shop/${category.slug}`}>
              <img src={category.image} alt="" />
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="wrap">
        <section className="section">
          <div className="eyebrow">Find your fit</div>
          <h2>Not sure where to begin?</h2>
          <p className="lede">Answer a few questions and we will suggest a machine for the way you actually drink coffee, cook and share a kitchen.</p>
          <div className="tabs">
            <Link className="tab" href="/quiz?kind=espresso">Espresso finder</Link>
            <Link className="tab" href="/quiz?kind=oven">Oven finder</Link>
            <Link className="tab" href="/quiz?kind=juice">Juicer and blender finder</Link>
          </div>
        </section>

        <section className="section">
          <div className="eyebrow">Best sellers</div>
          <h2>The pieces people return to</h2>
          <div className="tabs">
            {[
              ["espresso", "Coffee & Espresso"],
              ["ovens", "Ovens, Air Fryers & Microwaves"],
              ["juicers", "Juicers & Blenders"],
              ["toasters", "Toasters"],
              ["grinders", "Coffee Grinders"],
            ].map(([slug, label]) => (
              <button key={slug} className={`tab ${tab === slug ? "active" : ""}`} onClick={() => setTab(slug)}>{label}</button>
            ))}
          </div>
          <div className="product-grid">
            {tabProducts.map((product) => <ProductCard key={product._id} product={product} />)}
          </div>
        </section>

        <section className="section">
          <div className="eyebrow">Finishes</div>
          <h2>Colour that belongs on the bench</h2>
          <div className="colour-grid">
            {[
              ["Brushed Steel", "/images/machine-cafe.jpg"],
              ["Ink Black", "/images/espresso.jpg"],
              ["Sea Salt", "/images/cup.jpg"],
              ["Terracotta", "/images/hero-kitchen.jpg"],
              ["Olive", "/images/salad.jpg"],
              ["Warm Brass", "/images/latte.jpg"],
            ].map(([name, image]) => (
              <Link className="cat-card" key={name} href={`/shop?colour=${encodeURIComponent(name)}`}>
                <img src={image} alt="" />
                <div className="card-body"><h3>{name}</h3></div>
              </Link>
            ))}
          </div>
        </section>

        {sections.map((section) => (
          <section className="section split" key={section.title}>
            <img src={section.image} alt="" />
            <div>
              <div className="eyebrow">{section.kind}</div>
              <h2>{section.title}</h2>
              <p className="lede">{section.body}</p>
              <Link className="btn" href={section.ctaHref || "/shop"}>{section.ctaLabel || "Discover"}</Link>
            </div>
          </section>
        ))}

        <section className="section">
          <div className="eyebrow">From the kitchen</div>
          <h2>Recipes for the machines you use</h2>
          <div className="recipe-grid">
            {(data.recipes || []).slice(0, 3).map((recipe) => (
              <Link className="cat-card" key={recipe.slug} href={`/recipes/${recipe.slug}`}>
                <img src={recipe.image} alt="" />
                <div className="card-body">
                  <div className="eyebrow">{recipe.appliance}</div>
                  <h3>{recipe.title}</h3>
                  <p className="muted">{recipe.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="section split">
          <div>
            <div className="eyebrow">My Naulomatic</div>
            <h2>An account for orders, care and registration</h2>
            <p className="lede">Keep delivery details, follow an order, save machines you love and register a serial number for warranty support.</p>
            <Link className="btn primary" href="/account/register">Create an account</Link>
          </div>
          <img src="/images/hero-latte.jpg" alt="Coffee shared at a table" />
        </section>
      </div>
    </main>
  );
}
