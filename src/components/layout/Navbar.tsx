import Link from "next/link";
import { ChefHat } from "lucide-react";

export function Navbar() {
    return (
        <nav className="bg-gradient-to-r from-red-600 to-red-500 text-white shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link href="/" className="flex items-center gap-2">
                        <ChefHat className="w-8 h-8" />
                        <span className="font-bold text-xl">TastyBites</span>
                    </Link>
                    <div className="hidden md:flex gap-6">
                        <Link href="/" className="hover:text-red-100 transition-colors">Home</Link>
                        <Link href="/#recipes" className="hover:text-red-100 transition-colors">Recipes</Link>
                        <Link href="/#categories" className="hover:text-red-100 transition-colors">Categories</Link>
                        <Link href="/#about" className="hover:text-red-100 transition-colors">About</Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
