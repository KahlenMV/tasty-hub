"use client";

import { Recipe } from "@/types";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import Image from "next/image";
import { Clock, Users, ChefHat, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface RecipeModalProps {
    recipe: Recipe | null;
    isOpen: boolean;
    onClose: () => void;
}

export function RecipeModal({ recipe, isOpen, onClose }: RecipeModalProps) {
    if (!recipe) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-7xl max-h-[90vh] overflow-hidden flex flex-col p-0">
                <ScrollArea className="flex-1 overflow-y-auto">
                    <div className="relative h-64 md:h-80 w-full">
                        <Image
                            src={recipe.image}
                            alt={recipe.title}
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-6 left-8 right-8">
                            <div className="flex gap-2 mb-3">
                                {recipe.diets?.slice(0, 3).map((diet) => (
                                    <Badge key={diet} className="bg-red-600 hover:bg-red-700 capitalize">
                                        {diet}
                                    </Badge>
                                ))}
                            </div>
                            <DialogTitle className="text-3xl md:text-4xl font-bold text-white mb-2">
                                {recipe.title}
                            </DialogTitle>
                        </div>
                    </div>

                    <div className="p-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* Left Column: Info & Ingredients */}
                            <div className="md:col-span-1 border-r border-gray-100 pr-0 md:pr-8">
                                <div className="flex flex-col gap-4 mb-8">
                                    <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-5 h-4 text-red-600" />
                                            <span className="font-medium text-gray-700">Time</span>
                                        </div>
                                        <span className="font-bold text-red-600">{recipe.readyInMinutes}m</span>
                                    </div>
                                    <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl">
                                        <div className="flex items-center gap-2">
                                            <Users className="w-5 h-4 text-red-600" />
                                            <span className="font-medium text-gray-700">Servings</span>
                                        </div>
                                        <span className="font-bold text-red-600">{recipe.servings}</span>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <ChefHat className="w-5 h-5 text-red-600" />
                                    Ingredients
                                </h3>
                                <ul className="space-y-3">
                                    {recipe.extendedIngredients.map((ingredient, idx) => (
                                        <li key={`${ingredient.id}-${idx}`} className="flex items-start gap-2 text-gray-600 text-sm">
                                            <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                                            <span>{ingredient.original}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Right Column: Instructions */}
                            <div className="md:col-span-2">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Instructions</h3>
                                <div
                                    className="prose prose-red text-gray-600 max-w-none"
                                    dangerouslySetInnerHTML={{ __html: recipe.instructions || "No instructions provided." }}
                                />

                                {recipe.analyzedInstructions?.[0]?.steps && (
                                    <div className="mt-8 space-y-6">
                                        {recipe.analyzedInstructions[0].steps.map((step: any) => (
                                            <div key={step.number} className="flex gap-4">
                                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">
                                                    {step.number}
                                                </div>
                                                <p className="text-gray-600 leading-relaxed pt-1">
                                                    {step.step}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
}
