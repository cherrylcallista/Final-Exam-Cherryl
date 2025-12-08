import { NextResponse } from "next/server";
import { API_URL } from "@/utils/services";

export async function GET(_: Request, { params }: { params: Promise<{ id: string; }>; }) {
    const { id } = await params;

    if (!API_URL) {
        return NextResponse.json(
        { error: "API_URL not configured" },
        { status: 500 }
        );
    }

    try {
        const response = await fetch(`${API_URL}?id=${id}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            cache: "no-store",
        });

        if (!response.ok) {
            return NextResponse.json(
                { error: "Failed to fetch product" },
                { status: response.status }
            );
        }

        const data = await response.json();
        const product = data.body.data;

        if (!product) {
            return NextResponse.json(
                { error: "Product not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(product, { status: 200 });
    } catch (err) {
        console.error("API /products/[id] GET error:", err);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string; }>; }) {
    const { id } = await params;

    if (!API_URL) {
        return NextResponse.json(
            { error: "API_URL not configured" },
            { status: 500 }
        );
    }

    try {
        const body = await req.json();
        console.log(`[PUT] Updating product ${id}`, body);

        // Fetch current product to preserve fields like created_at, updated_at
        const getRes = await fetch(`${API_URL}?id=${id}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });

        if (!getRes.ok) {
            console.error(`[PUT] Failed to fetch current product`);
            return NextResponse.json(
                { error: "Failed to fetch current product" },
                { status: getRes.status }
            );
        }

        const currentData = await getRes.json();
        const currentProduct = Array.isArray(currentData?.body?.data)
            ? currentData.body.data[0]
            : Array.isArray(currentData)
            ? currentData[0]
            : currentData?.body?.data || currentData;

        console.log(`[PUT] Current product:`, currentProduct);

        // Merge: preserve all existing fields and override with new values
        const mergedProduct = {
            ...currentProduct,
            ...body,
            id: currentProduct?.id, // Keep the original ID from the product
        };

        console.log(`[PUT] Merged product to send:`, mergedProduct);

        const putRes = await fetch(`${API_URL}?id=${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(mergedProduct),
        });

        console.log(`[PUT] External API response status: ${putRes.status}`);
        const responseText = await putRes.text();
        console.log(`[PUT] External API response body:`, responseText);

        if (!putRes.ok) {
            console.error(`[PUT] Failed to update - Status ${putRes.status}:`, responseText);
            return NextResponse.json(
                { error: responseText || "Failed to update product" },
                { status: putRes.status }
            );
        }

        let result;

        try {
            result = JSON.parse(responseText);
        } catch (e) {
            console.error(`[PUT] Failed to parse response as JSON`);
            result = responseText;
        }

        const productData = result?.body?.data || result?.data || result;

        console.log(`[PUT] Success - Returning:`, productData);
        return NextResponse.json(productData, { status: 200 });
    } catch (error: any) {
        console.error(`[PUT] Exception:`, error);
        return NextResponse.json(
            { error: error.message || "Internal server error" },
            { status: 500 }
        );
    }
}

export async function PATCH(_: Request, { params }: { params: Promise<{ id: string; }>; }) {
    const { id } = await params;

    if (!API_URL) {
        return NextResponse.json(
        { error: "API_URL not configured" },
        { status: 500 }
        );
    }

    try {
        const getRes = await fetch(`${API_URL}?id=${id}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });

        if (!getRes.ok) {
            return NextResponse.json(
                { error: "Failed to fetch product" },
                { status: getRes.status }
            );
        }

        const data = await getRes.json();
        const product =
            Array.isArray(data?.body?.data) ? data.body.data[0] :
            Array.isArray(data) ? data[0] :
            data?.body?.data || data;

        if (!product || !product.id) {
            return NextResponse.json(
                { error: "Product not found" },
                { status: 404 }
            );
        }

        // Mark as deleted (soft delete)
        const updatedProduct = {
            ...product,
            is_deleted: true,
        };

        // Update the product in the external API
        const putRes = await fetch(`${API_URL}?id=${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedProduct),
        });

        if (!putRes.ok) {
            const responseText = await putRes.text();
            console.error(`[PATCH] Failed to soft delete - Status ${putRes.status}:`, responseText);
            return NextResponse.json(
                { error: responseText || "Failed to soft delete product" },
                { status: putRes.status }
            );
        }

        return NextResponse.json({ success: true, message: "Product soft deleted successfully" });
    } catch (error: any) {
        console.error(`[PATCH] Exception:`, error);
        return NextResponse.json(
            { error: error.message || "Internal server error" },
            { status: 500 }
        );
    }
}
