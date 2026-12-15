"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api, getToken, setToken } from "../lib/api";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";
import { CookieBanner } from "./CookieBanner";
import { usePathname } from "next/navigation";

const StoreContext = createContext(null);

export function useStore() {
  return useContext(StoreContext);
}

export function Providers({ children }) {
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState({ items: [] });
  const [quote, setQuote] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const [ready, setReady] = useState(false);

  async function refreshCart() {
    try {
      const data = await api("/api/cart");
      setCart(data.cart || { items: [] });
      setQuote(data.quote || null);
    } catch {
      setCart({ items: [] });
    }
  }

  async function refreshUser() {
    if (!getToken()) {
      setUser(null);
      return;
    }
    try {
      const data = await api("/api/auth/me");
      setUser(data.user);
    } catch {
      setToken("");
      setUser(null);
    }
  }

  useEffect(() => {
    Promise.all([refreshUser(), refreshCart()]).finally(() => setReady(true));
  }, []);

  const value = useMemo(
    () => ({
      user,
      setUser,
      cart,
      quote,
      drawer,
      setDrawer,
      ready,
      refreshCart,
      refreshUser,
      async addToCart(productId, quantity = 1, colour) {
        const data = await api("/api/cart/items", {
          method: "POST",
          body: JSON.stringify({ productId, quantity, colour }),
        });
        setCart(data.cart);
        setQuote(data.quote);
        setDrawer(true);
      },
      async updateItem(id, quantity) {
        const data = await api(`/api/cart/items/${id}`, {
          method: "PATCH",
          body: JSON.stringify({ quantity }),
        });
        setCart(data.cart);
        setQuote(data.quote);
      },
      async removeItem(id) {
        const data = await api(`/api/cart/items/${id}`, { method: "DELETE" });
        setCart(data.cart);
        setQuote(data.quote);
      },
      async applyCoupon(code) {
        const data = await api("/api/cart/coupon", {
          method: "POST",
          body: JSON.stringify({ code }),
        });
        setCart(data.cart);
        setQuote(data.quote);
        return data;
      },
      logout() {
        setToken("");
        setUser(null);
      },
    }),
    [user, cart, quote, drawer, ready]
  );

  const admin = pathname?.startsWith("/admin");

  return (
    <StoreContext.Provider value={value}>
      {!admin && <Header />}
      {children}
      {!admin && <Footer />}
      {!admin && <CartDrawer />}
      {!admin && <CookieBanner />}
    </StoreContext.Provider>
  );
}
