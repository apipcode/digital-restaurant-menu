"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { MenuItem } from "@/types";
import { LayoutDashboard, UtensilsCrossed, ChefHat } from "lucide-react";
import Link from "next/link";
import AdminItemForm from "@/components/admin/AdminItemForm";
import AdminMenuList from "@/components/admin/AdminMenuList";

export default function AdminPage() {
    const { menuItems, deleteMenuItem } = useCartStore();
    const [editingId, setEditingId] = useState<string | null>(null);

    const handleEdit = (item: MenuItem) => {
        setEditingId(item.id);
    };

    const handleCloseEditing = () => {
        setEditingId(null);
    };

    return (
        <div className="min-h-screen bg-buttermilk-50 pb-20 font-sans text-walnut-900">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-10 border-b border-walnut-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center h-20">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="group">
                            <div className="bg-walnut-900 p-2 rounded-full text-buttermilk-100 group-hover:scale-105 transition-transform duration-300">
                                <ChefHat size={24} strokeWidth={1.5} />
                            </div>
                        </Link>
                        <div className="h-8 w-px bg-walnut-200 mx-2"></div>
                        <div className="flex items-center gap-2">
                            <LayoutDashboard className="text-gold-600" />
                            <h1 className="text-xl font-serif font-bold text-walnut-900">
                                Admin Dashboard
                            </h1>
                        </div>
                    </div>
                    <Link
                        href="/menu"
                        className="flex items-center gap-2 text-walnut-600 hover:text-gold-600 transition-colors px-4 py-2 rounded-full hover:bg-walnut-50 font-medium"
                    >
                        <UtensilsCrossed size={18} />
                        <span>View Menu</span>
                    </Link>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Form Section */}
                    <div className="lg:col-span-1">
                        <AdminItemForm
                            editingId={editingId}
                            onCloseEditing={handleCloseEditing}
                        />
                    </div>

                    {/* List Section */}
                    <div className="lg:col-span-2 space-y-6">
                        <h2 className="text-2xl font-serif font-bold text-walnut-900 border-b-2 border-gold-200 pb-2 inline-block">
                            Menu Items <span className="text-walnut-400 text-lg ml-2 font-sans font-normal">({menuItems.length})</span>
                        </h2>
                        <AdminMenuList
                            items={menuItems}
                            onEdit={handleEdit}
                            onDelete={deleteMenuItem}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}
