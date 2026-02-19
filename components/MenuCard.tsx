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
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full border border-orange-100">
            <div className="relative h-48 w-full">
                <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-sm font-bold text-orange-600 shadow-sm">
                    ${item.price.toFixed(2)}
                </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-gray-800 mb-1">{item.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
                    {item.description}
                </p>
                <button
                    onClick={() => addToCart(item)}
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors active:scale-95"
                >
                    <Plus size={18} />
                    Add to Cart
                </button>
            </div>
        </div>
    );
}
