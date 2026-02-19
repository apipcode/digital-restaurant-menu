"use client";

import Image from "next/image";
import { MenuItem } from "@/types";
import { Edit2, Trash2 } from "lucide-react";

interface AdminMenuListProps {
    items: MenuItem[];
    onEdit: (item: MenuItem) => void;
    onDelete: (itemId: string) => void;
}

export default function AdminMenuList({
    items,
    onEdit,
    onDelete,
}: AdminMenuListProps) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-walnut-100 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-buttermilk-50 border-b border-walnut-100">
                        <tr>
                            <th className="px-6 py-4 text-xs font-bold text-walnut-500 uppercase tracking-widest">
                                Item
                            </th>
                            <th className="px-6 py-4 text-xs font-bold text-walnut-500 uppercase tracking-widest">
                                Category
                            </th>
                            <th className="px-6 py-4 text-xs font-bold text-walnut-500 uppercase tracking-widest">
                                Price
                            </th>
                            <th className="px-6 py-4 text-xs font-bold text-walnut-500 uppercase tracking-widest text-right">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-walnut-50">
                        {items.map((item) => (
                            <tr key={item.id} className="hover:bg-buttermilk-50/50 transition-colors group">
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-4">
                                        <div className="relative h-12 w-12 rounded-xl overflow-hidden flex-shrink-0 border border-walnut-100 shadow-sm">
                                            <Image
                                                src={item.imageUrl}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div>
                                            <p className="font-serif font-bold text-walnut-900 text-lg leading-tight">{item.name}</p>
                                            <p className="text-xs text-walnut-500 truncate max-w-[200px] mt-0.5">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span
                                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border
                            ${item.category === "Food"
                                                ? "bg-green-50 text-green-800 border-green-200"
                                                : item.category === "Drink"
                                                    ? "bg-blue-50 text-blue-800 border-blue-200"
                                                    : "bg-purple-50 text-purple-800 border-purple-200"
                                            }`}
                                    >
                                        {item.category}
                                    </span>
                                </td>
                                <td className="px-6 py-5 text-sm font-medium text-walnut-900">
                                    ${item.price.toFixed(2)}
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => onEdit(item)}
                                            className="p-2 text-walnut-600 hover:text-gold-600 hover:bg-gold-50 rounded-lg transition-colors"
                                            title="Edit Item"
                                        >
                                            <Edit2 size={18} />
                                        </button>
                                        <button
                                            onClick={() => onDelete(item.id)}
                                            className="p-2 text-walnut-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                            title="Delete Item"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
