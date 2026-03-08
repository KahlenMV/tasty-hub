"use client";

import Image from "next/image";
import { Clock, Users, Flame } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Recipe } from "@/types";

interface RecipeCardProps {
    recipe: Recipe;
    onClick: () => void;
}

export function RecipeCard({ recipe, onClick }: RecipeCardProps) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="cursor-pointer"
            onClick={onClick}
        >
            <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col">
                <div className="relative h-48 w-full">
                    <Image
                        src={recipe.image}
                        alt={recipe.title}
                        fill
                        className="object-cover"
                    />
                    {recipe.veryPopular && (
                        <Badge className="absolute top-4 right-4 bg-red-600">Popular</Badge>
                    )}
                </div>

                <div className="p-5 flex-1 flex flex-col">
                    <div className="flex gap-2 mb-3">
                        {recipe.dishTypes?.slice(0, 1).map((type) => (
                            <Badge key={type} variant="secondary" className="capitalize">
                                {type}
                            </Badge>
                        ))}
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
                        {recipe.title}
                    </h3>

                    <p className="text-gray-500 text-sm mb-4 line-clamp-2" dangerouslySetInnerHTML={{ __html: recipe.summary?.slice(0, 100) + "..." }} />

                    <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between text-gray-600 text-sm">
                        <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-red-500" />
                            <span>{recipe.readyInMinutes} min</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Users className="w-4 h-4 text-red-500" />
                            <span>{recipe.servings} Servings</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Flame className="w-4 h-4 text-red-500" />
                            <span>{recipe.healthScore}% Healthy</span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
