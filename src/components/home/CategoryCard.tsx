"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface CategoryCardProps {
    name: string;
    image: string;
    count: number;
    onClick: () => void;
}

export function CategoryCard({ name, image, count, onClick }: CategoryCardProps) {
    return (
        <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="cursor-pointer group"
            onClick={onClick}
        >
            <div className="relative h-40 w-full rounded-2xl overflow-hidden shadow-md">
                <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                    <h4 className="font-bold text-lg">{name}</h4>
                    <p className="text-sm text-gray-200">{count} Recipes</p>
                </div>
            </div>
        </motion.div>
    );
}
