import { API_URL } from "@/utils/services";
import { NextResponse } from "next/server";

export async function GET() {
    try {        
        if (!API_URL) {
            return NextResponse.json(
                { error: "API_URL not configured" },
                { status: 500 }
            );
        }

        const response = await fetch(API_URL, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            cache: "no-store",
        });

        if (!response.ok) {
            return NextResponse.json(
                { error: "Failed to fetch external products" },
                { status: response.status }
            );
        }

        const data = await response.json();
        return NextResponse.json(data.body?.data ?? data, { status: 200 });
    } catch (error) {
        console.error("API /products GET error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();

        if (!body.name || !body.price) {
            return NextResponse.json(
                { error: "Missing required fields: name, price" },
                { status: 400 }
            );
        }

        if (!API_URL) {
            return NextResponse.json(
                { error: "API_URL not configured" },
                { status: 500 }
            );
        }

        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });

        if (!response.ok) {
            return NextResponse.json(
                { error: "Failed to create product" },
                { status: response.status }
            );
        }

        const data = await response.json();
        return NextResponse.json(data, { status: response.status });
    } catch (error) {
        console.error("API /products POST error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
