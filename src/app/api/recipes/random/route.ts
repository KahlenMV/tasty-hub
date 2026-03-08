import { NextRequest, NextResponse } from "next/server";

const API_KEY = process.env.SPOONACULAR_API_KEY || process.env.NEXT_PUBLIC_SPOONACULAR_API_KEY;
const BASE_URL = "https://api.spoonacular.com/recipes";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const number = searchParams.get("number") || "6";

    if (!API_KEY) {
        return NextResponse.json({ error: "API key not configured" }, { status: 500 });
    }

    const params = new URLSearchParams({
        apiKey: API_KEY,
        number,
    });

    try {
        const response = await fetch(`${BASE_URL}/random?${params.toString()}`);
        if (!response.ok) {
            return NextResponse.json({ error: "Failed to fetch from Spoonacular" }, { status: response.status });
        }
        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Random API Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
