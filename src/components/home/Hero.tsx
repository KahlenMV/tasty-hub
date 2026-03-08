"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface HeroProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    selectedCategory: string | null;
    setSelectedCategory: (category: string | null) => void;
}

const CATEGORIES = ["Main Course", "Dessert", "Appetizer", "Salad", "Breakfast"];

export function Hero({ searchQuery, setSearchQuery, selectedCategory, setSelectedCategory }: HeroProps) {
    return (
        <div className="bg-gradient-to-br from-red-50 to-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-bold text-red-600 mb-4"
                >
                    Discover Delicious Recipes
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-xl text-gray-600 mb-8"
                >
                    From classic comfort food to gourmet delights
                </motion.p>

                {/* Search Bar */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-2xl mx-auto relative"
                >
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                        type="text"
                        placeholder="Search recipes..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-12 py-6 text-lg rounded-full shadow-lg border-none focus-visible:ring-red-500"
                    />
                </motion.div>

                {/* Category Filters */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mt-8 flex flex-wrap justify-center gap-3"
                >
                    <Button
                        variant={!selectedCategory ? "default" : "outline"}
                        onClick={() => setSelectedCategory(null)}
                        className={`rounded-full ${!selectedCategory ? 'bg-red-600 hover:bg-red-700' : 'text-gray-700 border-gray-300 hover:border-red-600 hover:bg-transparent'}`}
                    >
                        All Categories
                    </Button>
                    {CATEGORIES.map((category) => (
                        <Button
                            key={category}
                            variant={selectedCategory === category ? "default" : "outline"}
                            onClick={() => setSelectedCategory(category)}
                            className={`rounded-full ${selectedCategory === category ? 'bg-red-600 hover:bg-red-700' : 'text-gray-700 border-gray-300 hover:border-red-600 hover:bg-transparent'}`}
                        >
                            {category}
                        </Button>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
