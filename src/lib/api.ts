import { Recipe } from "@/types";

export async function getComplexRecipes(query: string = "", category: string = "", number: number = 12) {
    const params = new URLSearchParams({
        query,
        type: category,
        number: number.toString(),
    });

    const response = await fetch(`/api/recipes/search?${params.toString()}`);
    if (!response.ok) {
        throw new Error("Failed to fetch recipes");
    }
    const data = await response.json();
    return data.results as Recipe[];
}

export async function getRecipeDetails(id: number) {
    const response = await fetch(`/api/recipes/${id}`);
    if (!response.ok) {
        throw new Error("Failed to fetch recipe details");
    }
    return await response.json() as Recipe;
}

export async function getRandomRecipes(number: number = 6) {
    const params = new URLSearchParams({
        number: number.toString(),
    });

    const response = await fetch(`/api/recipes/random?${params.toString()}`);
    if (!response.ok) {
        throw new Error("Failed to fetch random recipes");
    }
    const data = await response.json();
    return data.recipes as Recipe[];
}
