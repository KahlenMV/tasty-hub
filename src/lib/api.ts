import { Recipe, RecipeSummary } from "@/types";

const API_KEY = process.env.NEXT_PUBLIC_SPOONACULAR_API_KEY;
const BASE_URL = "https://api.spoonacular.com/recipes";

export async function getComplexRecipes(query: string = "", category: string = "", number: number = 12) {
    const params = new URLSearchParams({
        apiKey: API_KEY || "",
        query,
        type: category,
        number: number.toString(),
        addRecipeInformation: "true",
        fillIngredients: "true",
    });

    const response = await fetch(`${BASE_URL}/complexSearch?${params.toString()}`);
    if (!response.ok) {
        throw new Error("Failed to fetch recipes");
    }
    const data = await response.json();
    return data.results as Recipe[];
}

export async function getRecipeDetails(id: number) {
    const params = new URLSearchParams({
        apiKey: API_KEY || "",
    });

    const response = await fetch(`${BASE_URL}/${id}/information?${params.toString()}`);
    if (!response.ok) {
        throw new Error("Failed to fetch recipe details");
    }
    return await response.json() as Recipe;
}

export async function getRandomRecipes(number: number = 6) {
    const params = new URLSearchParams({
        apiKey: API_KEY || "",
        number: number.toString(),
    });

    const response = await fetch(`${BASE_URL}/random?${params.toString()}`);
    if (!response.ok) {
        throw new Error("Failed to fetch random recipes");
    }
    const data = await response.json();
    return data.recipes as Recipe[];
}
