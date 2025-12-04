import { ProductType } from "./types";

const BASE_URL = "http://localhost:3000";

// FETCH KHUSUS SERVER COMPONENT
export async function serverFetchProducts() {
  const res = await fetch(`${BASE_URL}/api/products`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function serverFetchCategories() {
  const res = await fetch(`${BASE_URL}/api/categories`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
}

// FETCH KHUSUS CLIENT COMPONENT
export async function clientFetchProducts() {
  const res = await fetch("/api/products", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function clientFetchProductById(id: number) {
  const res = await fetch(`/api/products/${id}`, {
    method: "GET",
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}

export async function clientUpdateProduct(id: number, payload: any) {
  try {
    console.log(`[clientUpdateProduct] Sending update for product ${id}:`, payload);

    const res = await fetch(`/api/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    console.log(`[clientUpdateProduct] Response status: ${res.status}`);
    const data = await res.json();
    console.log(`[clientUpdateProduct] Response data:`, data);

    if (!res.ok) {
      throw new Error(data.error || "Failed to update product");
    }

    // Return the product data directly
    return data;
  } catch (error: any) {
    console.error(`[clientUpdateProduct] Error:`, error);
    throw error;
  }
}

export async function clientFetchCategories() {
  const res = await fetch("/api/categories", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
}

export async function clientSoftDeleteProduct(id: number) {
  try {
    const res = await fetch(`/api/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
    });

    console.log(`[clientSoftDeleteProduct] Response status: ${res.status}`);

    if (!res.ok) {
      const errorData = await res.json();
      console.error(`[clientSoftDeleteProduct] Error response:`, errorData);
      throw new Error(errorData.error || "Failed to delete product");
    }

    const data = await res.json();
    console.log(`[clientSoftDeleteProduct] Success:`, data);
    return data;
  } catch (error: any) {
    console.error(`[clientSoftDeleteProduct] Exception:`, error);
    throw error;
  }
}

export async function clientAddProduct(payload: ProductType) {
  const res = await fetch("/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || "Failed to add product");
  }

  // The API returns { body: { data: {...}, is_success: true }, statusCode: "200" }
  const result = await res.json();
  // Return the product data for convenience
  return result.body?.data ?? result;
}

export async function clientDeleteProduct(id: number) {
  const res = await fetch(`/api/products/${id}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || "Failed to delete product");
  }
  return res.json();
}