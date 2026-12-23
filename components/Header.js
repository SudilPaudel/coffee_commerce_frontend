"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { api } from "../lib/api";
import { money } from "../lib/format";
import { useStore } from "./Providers";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Naulomatic home">
      <img className="logo-color" src="/brand/naulomatic-logo.png" alt="Naulomatic" width="959" height="144" />
      <img className="logo-white" src="/brand/naulomatic-logo-white.png" alt="" aria-hidden="true" width="959" height="144" />
    </Link>
  );
}

function Icon({ children, label }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      {children}
      <title>{label}</title>
    </svg>
  );
}

const featuredCards = [
  ["/shop/coffee", "/images/beans2.jpg", "25% off fresh beans with NAULO10"],
  ["/journal/choosing-a-finish", "/images/breakfast.jpg", "A slower way to host breakfast"],
  ["/product/atelier-dual", "/images/hero-espresso.jpg", "The Atelier Dual Boiler"],
  ["/product/cold-fountain", "/images/juice.jpg", "Cold Fountain, pressed slowly"],
  ["/product/precision-burr", "/images/beans.jpg", "Precision Burr for a steadier dose"],
  ["/product/hearth-oven", "/images/kitchen3.jpg", "Hearth Oven for weeknight roasts"],
  ["/product/morning-filter", "/images/pour.jpg", "Morning Filter for a full pot"],
  ["/product/linea-touch", "/images/machine-cafe.jpg", "Linea Touch, guided then manual"],
  ["/shop/ovens", "/images/pizza.jpg", "The countertop oven range"],
];

const discoverLinks = [
  ["/learn/tutorials", "Bench steps"],
  ["/my-products", "Guided setup"],
  ["/product/atelier-dual", "The Atelier series"],
  ["/product/pizza-stone", "Pizza Stone Oven"],
  ["/recipes", "Long lunch"],
  ["/shop/ovens", "The Hearth range"],
  ["/product/morning-filter", "Precision Brewer"],
  ["/product/water-filters", "Water"],
  ["/product/air-crisp", "Air"],
  ["/shop/espresso", "Coffee & Espresso"],
  ["/shop/ovens", "Smart Oven"],
  ["/product/linea-touch", "Linea Touch"],
];

export function Header() {
  const { user, cart, setDrawer } = useStore();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState("");
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const [categories, setCategories] = useState([]);
  const [announcement, setAnnouncement] = useState("Free shipping for orders over $49");
  const router = useRouter();
  const count = (cart?.items || []).reduce((sum, item) => sum + item.quantity, 0);
  const overlay = pathname === "/";

  useEffect(() => {
    api("/api/categories").then((data) => setCategories(data.categories || [])).catch(() => {});
    api("/api/home").then((data) => {
      if (data.homepage?.announcement) setAnnouncement(data.homepage.announcement);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenu("");
    setOpen(false);
    setSearch(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        setMenu("");
        setOpen(false);
        setSearch(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 981px)");
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = previous;
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  useEffect(() => {
    if (!q.trim()) {
      setResults([]);
      return;
    }
    const handle = setTimeout(() => {
      api(`/api/products?q=${encodeURIComponent(q)}&limit=6`)
        .then((data) => setResults(data.products || []))
        .catch(() => setResults([]));
    }, 180);
    return () => clearTimeout(handle);
  }, [q]);

  function closeAll() {
    setMenu("");
    setOpen(false);
    setSearch(false);
  }

  function toggleMobileMenu() {
    if (open) {
      closeAll();
      return;
    }
    setSearch(false);
    setMenu("");
    setOpen(true);
  }

  function toggleMenu(name) {
    setSearch(false);
    setMenu((v) => (v === name ? "" : name));
  }

  function toggleSearch() {
    setOpen(false);
    setMenu("");
    setSearch((v) => !v);
  }

  function renderPanel(name) {
    if (name === "shop") {
      return (
        <div className="mega">
          <div className="mega-inner">
            {categories.map((category) => (
              <Link key={category.slug} href={`/shop/${category.slug}`} onClick={closeAll}>
                <img src={category.image} alt="" />
                <span>{category.name}</span>
              </Link>
            ))}
            <Link href="/shop" onClick={closeAll}>
              <span>Shop all</span>
            </Link>
          </div>
        </div>
      );
    }
    if (name === "featured") {
      return (
        <div className="mega feature-panel">
          <div className="feature-layout">
            <div className="feature-grid">
              {featuredCards.map(([href, image, label]) => (
                <Link className="feature-card" key={label} href={href} onClick={closeAll}>
                  <img src={image} alt="" />
                  <span>{label}</span>
                </Link>
              ))}
            </div>
            <div className="discover">
              <h3>Discover More</h3>
              {discoverLinks.map(([href, label]) => (
                <Link key={label} href={href} onClick={closeAll}>{label}</Link>
              ))}
            </div>
          </div>
        </div>
      );
    }
    if (name === "learn") {
      return (
        <div className="mega learn-panel">
          <p>Discover tutorials to make the most of your Naulomatic appliance.</p>
          <div className="learn-grid">
            <Link className="learn-card" href="/journal" onClick={closeAll}>
              <img src="/images/breakfast.jpg" alt="" />
              <span>All Inspiration</span>
            </Link>
            <Link className="learn-card" href="/my-products" onClick={closeAll}>
              <img src="/images/latte.jpg" alt="" />
              <span>Tutorials</span>
            </Link>
            <Link className="learn-card" href="/recipes" onClick={closeAll}>
              <img src="/images/salad.jpg" alt="" />
              <span>Recipes</span>
            </Link>
          </div>
        </div>
      );
    }
    return null;
  }

  return (
    <div className={`site-chrome ${overlay ? "on-home" : ""}`}>
      <div className="announce">{announcement}</div>
      <header className={`header ${overlay ? "header-overlay" : ""} ${scrolled || search || menu || open ? "is-solid" : ""}`}>
        <div className="nav">
          <button
            type="button"
            className={`icon-btn menu-btn ${open ? "is-open" : ""}`}
            onClick={toggleMobileMenu}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
          <Logo />
          <nav className={`nav-links ${open ? "open" : ""}`}>
            <button type="button" className="nav-link" onClick={() => toggleMenu("shop")} aria-expanded={menu === "shop"}>Shop</button>
            {open && menu === "shop" && renderPanel("shop")}
            <button type="button" className="nav-link" onClick={() => toggleMenu("featured")} aria-expanded={menu === "featured"}>New & Featured</button>
            {open && menu === "featured" && renderPanel("featured")}
            <button type="button" className="nav-link" onClick={() => toggleMenu("learn")} aria-expanded={menu === "learn"}>Learn</button>
            {open && menu === "learn" && renderPanel("learn")}
            <Link className={pathname.startsWith("/support") ? "active" : ""} href="/support" onClick={closeAll}>Support</Link>
            <Link className={pathname === "/my-products" ? "active" : ""} href="/my-products" onClick={closeAll}>My Products</Link>
          </nav>
          <div className="nav-actions">
            <button type="button" className="icon-ghost" onClick={toggleSearch} aria-label="Search">
              <Icon label="Search"><circle cx="11" cy="11" r="6.5" /><path d="M16 16.5 20 20.5" /></Icon>
            </button>
            <Link className="icon-ghost" href={user ? "/account" : "/account/login"} aria-label={user ? "Account" : "Sign in"} onClick={closeAll}>
              <Icon label="Account"><circle cx="12" cy="8" r="3.2" /><path d="M5.5 19c1.2-3 3.4-4.5 6.5-4.5S17.3 16 18.5 19" /></Icon>
            </Link>
            <button type="button" className="icon-ghost" onClick={() => { closeAll(); setDrawer(true); }} aria-label="Open bag">
              <Icon label="Bag"><path d="M6.5 8.5h11l-.8 10.2a1.5 1.5 0 0 1-1.5 1.3H8.8a1.5 1.5 0 0 1-1.5-1.3L6.5 8.5Z" /><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" /></Icon>
              {count > 0 && <span className="bag-count">{count}</span>}
            </button>
          </div>
        </div>
        {!open && menu && renderPanel(menu)}
        {search && (
          <div className="search-panel">
            <input
              className="field"
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder="Search machines, coffee and care"
              autoFocus
            />
            <div>
              {results.map((product) => (
                <button
                  key={product._id}
                  type="button"
                  className="text-btn"
                  style={{ display: "block", padding: "8px 0" }}
                  onClick={() => {
                    setSearch(false);
                    router.push(`/product/${product.slug}`);
                  }}
                >
                  {product.name} · {money(product.price)}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
