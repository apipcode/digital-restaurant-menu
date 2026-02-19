"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { MenuItem } from "@/types";
import { LayoutDashboard, UtensilsCrossed } from "lucide-react";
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
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <LayoutDashboard className="text-orange-600" />
                        <h1 className="text-2xl font-bold text-gray-900">
                            Admin Dashboard
                        </h1>
                    </div>
                    <Link
                        href="/menu"
                        className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors"
                    >
                        <UtensilsCrossed size={20} />
                        <span>View Menu</span>
                    </Link>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Form Section */}
                    <div className="lg:col-span-1">
                        <AdminItemForm
                            editingId={editingId}
                            onCloseEditing={handleCloseEditing}
                        />
                    </div>

                    {/* List Section */}
                    <div className="lg:col-span-2 space-y-4">
                        <h2 className="text-lg font-bold text-gray-900 mb-4">
                            Menu Items ({menuItems.length})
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
