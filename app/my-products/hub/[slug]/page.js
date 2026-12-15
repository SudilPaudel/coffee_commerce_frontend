"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "../../../../lib/api";
import { useStore } from "../../../../components/Providers";
import {
  categoryBySlug,
  guidesFor,
  hubImages,
  hubTitle,
  ownerProductBySlug,
} from "../../../../lib/myProducts";

export default function ProductHubPage() {
  const { slug } = useParams();
  const { user } = useStore();
  const ownerProduct = ownerProductBySlug(slug);
  const [shopProduct, setShopProduct] = useState(null);
  const [loadingShop, setLoadingShop] = useState(!ownerProduct);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!slug) return;
    if (ownerProduct && !ownerProduct.shopSlug) {
      setLoadingShop(false);
      return;
    }
    const shopSlug = ownerProduct?.shopSlug || slug;
    setLoadingShop(true);
    api(`/api/products/${shopSlug}`)
      .then((data) => setShopProduct(data.product))
      .catch(() => setShopProduct(null))
      .finally(() => setLoadingShop(false));
  }, [slug, ownerProduct]);

  const product = useMemo(() => {
    if (ownerProduct) {
      return {
        slug: ownerProduct.slug,
        name: ownerProduct.name,
        shortDescription: ownerProduct.shortDescription,
        kind: ownerProduct.kind,
        category: { slug: ownerProduct.category },
        shopSlug: ownerProduct.shopSlug || shopProduct?.slug || null,
      };
    }
    if (shopProduct) {
      return {
        slug: shopProduct.slug,
        name: hubTitle(shopProduct.name),
        shortDescription: shopProduct.shortDescription,
        kind: shopProduct.applianceKind || shopProduct.category?.slug,
        category: shopProduct.category,
        shopSlug: shopProduct.slug,
      };
    }
    return null;
  }, [ownerProduct, shopProduct]);

  const guides = useMemo(() => (product ? guidesFor(product) : null), [product]);
  const category = product?.category?.slug ? categoryBySlug(product.category.slug) : null;

  if (!product || !guides) {
    return (
      <main className="wrap section">
        {loadingShop ? (
          <p>Loading owner guides…</p>
        ) : (
          <>
            <p>Product not found.</p>
            <p className="muted">Try browsing from <Link href="/my-products">My Products</Link>.</p>
          </>
        )}
      </main>
    );
  }

  const image =
    hubImages[product.slug] ||
    hubImages[product.shopSlug] ||
    shopProduct?.images?.[0] ||
    "/images/hub/espresso-1.jpg";
  const title = product.name.startsWith("the ") ? product.name : hubTitle(product.name);

  return (
    <main className="product-hub">
      <div className="product-hub-nav">
        <Link className="hub-back" href={category ? `/my-products/${category.slug}` : "/my-products"}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M15 5 8 12l7 7" />
          </svg>
          <span>{category?.name || "My Products"}</span>
        </Link>
      </div>

      <section className="product-hub-hero">
        <div className="product-hub-hero-media">
          <img src={image} alt="" />
        </div>
        <div className="product-hub-hero-copy">
          <div className="eyebrow">Product Hub</div>
          <h1>{title}</h1>
          <p>{product.shortDescription}</p>
        </div>
      </section>

      <section className="product-hub-benefits">
        <div>
          <h2>Unlock your owner benefits</h2>
          <p>Save this product to unlock:</p>
          <ul>
            <li>Personalised tutorials & guides</li>
            <li>Recipes & inspiration</li>
            <li>Warranty and registration</li>
            <li>Personalised support</li>
          </ul>
          {user ? (
            <button className="btn primary" type="button" onClick={() => setSaved(true)}>
              {saved ? "Product saved" : "Save my product"}
            </button>
          ) : (
            <Link className="btn primary" href="/account/login">Sign in to save</Link>
          )}
          <Link className="btn" href="/register-product" style={{ marginLeft: 10 }}>Register a serial number</Link>
        </div>
      </section>

      <section className="product-hub-guides">
        <h2>Tutorials & Guides</h2>
        <div className="product-hub-featured">
          <div>
            <h3>{guides.featured.title}</h3>
            <p>{guides.featured.summary}</p>
            <p className="muted">{guides.featured.guides} Guides · {guides.featured.duration}</p>
          </div>
          <div className="product-hub-guide-list">
            {guides.featured.items.map(([titleText, body, time]) => (
              <article key={titleText}>
                <strong>{titleText}</strong>
                <p>{body}</p>
                <span>{time}</span>
              </article>
            ))}
          </div>
        </div>

        <div className="product-hub-topics">
          {guides.topics.map((topic) => (
            <section key={topic.title} className="product-hub-topic">
              <div className="product-hub-topic-head">
                <h3>{topic.title}</h3>
                <p>{topic.summary}</p>
                <p className="muted">{topic.guides} Guides · {topic.duration}</p>
              </div>
              <div className="product-hub-guide-list">
                {topic.items.map(([titleText, body, time]) => (
                  <article key={titleText}>
                    <strong>{titleText}</strong>
                    <p>{body}</p>
                    <span>{time}</span>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="product-hub-explore">
        <h2>Explore more</h2>
        <div className="product-hub-explore-grid">
          <Link href="/recipes"><strong>Recipes</strong><span>Ideas for the machines you use</span></Link>
          <Link href="/shop/coffee"><strong>Coffee</strong><span>Fresh beans for the next bag</span></Link>
          <Link href="/shop/accessories"><strong>Accessories</strong><span>Jugs, filters and care tools</span></Link>
          <Link href="/shop/accessories"><strong>Cleaning supplies</strong><span>Tablets, descaler and cloths</span></Link>
        </div>
      </section>

      <section className="product-hub-support">
        <h2>Help & Support</h2>
        <div className="product-hub-support-grid">
          <Link href={`/support/product/${product.shopSlug || product.slug}?next=troubleshoot`}>Troubleshoot</Link>
          <Link href="/support/parts">Find parts</Link>
          <Link href="/support/case">Contact support</Link>
          <Link href={`/support/product/${product.shopSlug || product.slug}?next=manuals`}>Instruction manual</Link>
          {product.shopSlug ? (
            <Link href={`/product/${product.shopSlug}`}>Shop this product</Link>
          ) : (
            <Link href="/shop">Browse the shop</Link>
          )}
        </div>
      </section>
    </main>
  );
}
