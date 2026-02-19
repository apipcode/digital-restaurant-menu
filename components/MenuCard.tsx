"use client";

import Image from "next/image";
import { MenuItem } from "@/types";
import { useCartStore } from "@/store/cartStore";
import { Plus } from "lucide-react";

interface MenuCardProps {
    item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
    const addToCart = useCartStore((state) => state.addToCart);

    return (
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-walnut-100 overflow-hidden group">
            <div className="relative h-56 w-full overflow-hidden">
                <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-serif font-bold text-walnut-900 shadow-md border border-walnut-50">
                    ${item.price.toFixed(2)}
                </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <div className="mb-2">
                    <span className="text-xs font-bold text-gold-600 uppercase tracking-wider">{item.category}</span>
                    <h3 className="text-xl font-serif font-bold text-walnut-900 mt-1">{item.name}</h3>
                </div>
                <p className="text-walnut-600 text-sm mb-6 line-clamp-2 flex-grow leading-relaxed">
                    {item.description}
                </p>
                <button
                    onClick={() => addToCart(item)}
                    className="w-full bg-walnut-900 hover:bg-gold-600 text-white font-medium py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-md active:scale-95 group/btn"
                >
                    <Plus size={18} className="group-hover/btn:rotate-90 transition-transform duration-300" />
                    Add to Cart
                </button>
            </div>
        </div>
    );
}
