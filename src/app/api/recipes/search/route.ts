import { NextRequest, NextResponse } from "next/server";

const API_KEY = process.env.SPOONACULAR_API_KEY || process.env.NEXT_PUBLIC_SPOONACULAR_API_KEY;
const BASE_URL = "https://api.spoonacular.com/recipes";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get("query") || "";
    const type = searchParams.get("type") || "";
    const number = searchParams.get("number") || "12";

    if (!API_KEY) {
        return NextResponse.json({ error: "API key not configured" }, { status: 500 });
    }

    const params = new URLSearchParams({
        apiKey: API_KEY,
        query,
        type,
        number,
        addRecipeInformation: "true",
        fillIngredients: "true",
    });

    try {
        const response = await fetch(`${BASE_URL}/complexSearch?${params.toString()}`);
        if (!response.ok) {
            return NextResponse.json({ error: "Failed to fetch from Spoonacular" }, { status: response.status });
        }
        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Search API Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
