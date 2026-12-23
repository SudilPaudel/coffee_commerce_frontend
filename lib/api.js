const TOKEN_KEY = "naulomatic_token";
const CART_KEY = "naulomatic_cart";
const API_BASE = (process.env.NEXT_PUBLIC_BACKEND_URL || "").replace(/\/$/, "");

export function getToken() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(TOKEN_KEY) || "";
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export function getCartId() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(CART_KEY) || "";
}

export function setCartId(id) {
  if (id) localStorage.setItem(CART_KEY, id);
}

export async function api(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (!(options.body instanceof FormData)) headers["Content-Type"] = "application/json";
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const cartId = getCartId();
  if (cartId) headers["x-cart-id"] = cartId;
  const url = path.startsWith("http") ? path : `${API_BASE}${path}`;
  const res = await fetch(url, { ...options, headers });
  const nextCart = res.headers.get("x-cart-id");
  if (nextCart) setCartId(nextCart);
  const text = await res.text();
  const data = text ? JSON.parse(text) : {};
  if (data.cartId) setCartId(data.cartId);
  if (!res.ok) {
    const error = new Error(data.error || "Request failed");
    error.status = res.status;
    throw error;
  }
  return data;
}
