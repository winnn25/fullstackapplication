const API_BASE = "http://localhost:8080/api";

// ---------- AUTH ----------
export async function registerUser(username, password) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) throw new Error("Register failed");
  return res.json();
}

export async function loginUser(username, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) throw new Error("Login failed");
  return res.text(); // JWT
}

// ---------- CATEGORIES ----------
export async function fetchCategories() {
  const res = await fetch(`${API_BASE}/categories`);
  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
}

// ---------- PRODUCTS ----------
export async function fetchProductsByCategory(categoryId) {
  const res = await fetch(`${API_BASE}/products?categoryId=${categoryId}`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function fetchAllProducts() {
  const res = await fetch("http://localhost:8080/api/products");
  return res.json();
}
