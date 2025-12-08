import { NextResponse } from "next/server";
import { CategoryType } from "@/utils/types";
import { API_URL, BASE_URL } from "@/utils/services";

export async function GET() {
    console.log("ENV API_URL:", API_URL);
    console.log("ENV BACKEND_BASE_URL:", BASE_URL);

    try {
        if (!API_URL) {
            return NextResponse.json(
                { error: "API_URL not configured" },
                { status: 500 }
            );
        }

        const res = await fetch(API_URL, {
            method: "GET",
            cache: "no-store",
        });

        if (!res.ok) {
            return NextResponse.json(
                { error: "Failed to fetch products for categories" },
                { status: res.status }
            );
        }

        const json = await res.json();
        const products = json?.body?.data || json;

        if (!Array.isArray(products)) {
            throw new Error("API did not return array");
        }

        const unique = new Set<string>();
        const categories: CategoryType[] = [];

        for (const product of products) {
            const name = product.category?.trim();
            if (!name || unique.has(name)) continue;

            unique.add(name);
            categories.push({
                name,
                slug: name.toLowerCase().replace(/\s+/g, "-"),
            });
        }

        return NextResponse.json(categories, { status: 200 });
    } catch (error) {
        console.error("Categories API Error:", error);
        return NextResponse.json(
            { error: "Failed to generate categories" },
            { status: 500 }
        );
    }
}

