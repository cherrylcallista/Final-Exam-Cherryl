import { ProductType } from "./types";

const NODE_ENV = process.env.NODE_ENV;

export const BASE_URL = NODE_ENV === "production" ? 'https://final-exam-cherryl.vercel.app' : 'http://localhost:3000';
export const API_URL = "https://course.summitglobal.id/products";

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
    try {
        const res = await fetch("/api/products", { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to fetch products");

        return res.json();
    } catch (error) {
        console.error(`[clientFetchProducts] Error:`, error);
        throw error;
    }
}

export async function clientFetchProductById(id: number) {
    try {
        const res = await fetch(`/api/products/${id}`, {
            method: "GET",
            cache: "no-store",
        });

        if (!res.ok) return null;

        return res.json();
    } catch (error) {
        console.error(`[clientFetchProductById] Error:`, error);
        throw error;
    }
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

        return data;
    } catch (error: any) {
        console.error(`[clientUpdateProduct] Error:`, error);
        throw error;
    }
}

export async function clientFetchCategories() {
    try {
        const res = await fetch("/api/categories", { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to fetch categories");

        return res.json();
    } catch (error) {
        console.error(`[clientFetchCategories] Error:`, error);
        throw error;
    }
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
    try {
        const res = await fetch("/api/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.error || "Failed to add product");
        }

        const result = await res.json();
        
        return result.body?.data ?? result;
    } catch (error) {
        console.error(`[clientAddProduct] Exception:`, error);
        throw error;
    }
}