"use client";

import { useEffect, useState } from "react";
import { Hero } from "@/components/home/Hero";
import { RecipeCard } from "@/components/home/RecipeCard";
import { CategoryCard } from "@/components/home/CategoryCard";
import { RecipeModal } from "@/components/home/RecipeModal";
import { Recipe } from "@/types";
import { getComplexRecipes, getRandomRecipes } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

const POPULAR_CATEGORIES = [
  { name: "Italian", count: 120, image: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85" },
  { name: "Dessert", count: 85, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307" },
  { name: "Asian", count: 150, image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d" },
  { name: "American", count: 110, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd" }
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [featuredRecipes, setFeaturedRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        const [random, main] = await Promise.all([
          getRandomRecipes(3),
          getComplexRecipes("", "", 9)
        ]);
        setFeaturedRecipes(random);
        setRecipes(main);
      } catch (error) {
        console.error("Error fetching recipes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  useEffect(() => {
    const fetchFilteredRecipes = async () => {
      if (!loading && (searchQuery || selectedCategory)) {
        try {
          setLoading(true);
          const filtered = await getComplexRecipes(searchQuery, selectedCategory || "", 12);
          setRecipes(filtered);
        } catch (error) {
          console.error("Error fetching filtered recipes:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    const timer = setTimeout(fetchFilteredRecipes, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory]);

  const handleRecipeClick = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setIsModalOpen(true);
  };

  return (
    <div>
      <Hero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Featured Section */}
      {!searchQuery && !selectedCategory && (
        <section id="featured" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center md:text-left">
              <h2 className="text-3xl font-bold text-gray-900">Featured Recipes</h2>
              <p className="text-gray-600 mt-2">Handpicked gourmet delights for you</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {loading && featuredRecipes.length === 0 ? (
                Array(3).fill(0).map((_, i) => (
                  <Skeleton key={i} className="h-[400px] w-full rounded-2xl" />
                ))
              ) : (
                featuredRecipes.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    onClick={() => handleRecipeClick(recipe)}
                  />
                ))
              )}
            </div>
          </div>
        </section>
      )}

      {/* Popular Categories */}
      <section id="categories" className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center md:text-left">
            <h2 className="text-3xl font-bold text-gray-900">Popular Categories</h2>
            <p className="text-gray-600 mt-2">Explore recipes by culinary style</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {POPULAR_CATEGORIES.map((cat) => (
              <CategoryCard
                key={cat.name}
                name={cat.name}
                image={cat.image}
                count={cat.count}
                onClick={() => {
                  setSelectedCategory(cat.name);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Main Recipe Grid */}
      <section id="recipes" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center md:text-left">
            <h2 className="text-3xl font-bold text-gray-900">
              {searchQuery || selectedCategory ? "Search Results" : "All Recipes"}
            </h2>
            <p className="text-gray-600 mt-2">
              {recipes.length} recipes found
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              Array(6).fill(0).map((_, i) => (
                <Skeleton key={i} className="h-[400px] w-full rounded-2xl" />
              ))
            ) : recipes.length > 0 ? (
              recipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onClick={() => handleRecipeClick(recipe)}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <p className="text-xl text-gray-500">No recipes found. Try a different search term.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <RecipeModal
        recipe={selectedRecipe}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
