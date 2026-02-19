"use client";

import { useState, useEffect } from "react";
import { MenuItem, Category } from "@/types";
import { Save, X, Plus, Edit2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

interface AdminItemFormProps {
    editingId: string | null;
    onCloseEditing: () => void;
}

export default function AdminItemForm({
    editingId,
    onCloseEditing,
}: AdminItemFormProps) {
    const { menuItems, addMenuItem, updateMenuItem } = useCartStore();

    const [formData, setFormData] = useState<Omit<MenuItem, "id">>({
        name: "",
        price: 0,
        category: "Food",
        imageUrl: "",
        description: "",
    });

    useEffect(() => {
        if (editingId) {
            const itemToEdit = menuItems.find((item) => item.id === editingId);
            if (itemToEdit) {
                setFormData({
                    name: itemToEdit.name,
                    price: itemToEdit.price,
                    category: itemToEdit.category,
                    imageUrl: itemToEdit.imageUrl,
                    description: itemToEdit.description || "",
                });
            }
        } else {
            setFormData({
                name: "",
                price: 0,
                category: "Food",
                imageUrl: "",
                description: "",
            });
        }
    }, [editingId, menuItems]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingId) {
            updateMenuItem({ ...formData, id: editingId });
            onCloseEditing();
        } else {
            addMenuItem({ ...formData, id: crypto.randomUUID() });
            setFormData({
                name: "",
                price: 0,
                category: "Food",
                imageUrl: "",
                description: "",
            });
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                {editingId ? <Edit2 size={20} /> : <Plus size={20} />}
                {editingId ? "Edit Item" : "Add New Item"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Name
                    </label>
                    <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-shadow"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Price ($)
                        </label>
                        <input
                            type="number"
                            required
                            min="0"
                            step="0.01"
                            value={formData.price}
                            onChange={(e) =>
                                setFormData({ ...formData, price: parseFloat(e.target.value) })
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-shadow"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Category
                        </label>
                        <select
                            value={formData.category}
                            onChange={(e) =>
                                setFormData({ ...formData, category: e.target.value as Category })
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-shadow"
                        >
                            <option value="Food">Food</option>
                            <option value="Drink">Drink</option>
                            <option value="Dessert">Dessert</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Image URL
                    </label>
                    <input
                        type="url"
                        required
                        value={formData.imageUrl}
                        onChange={(e) =>
                            setFormData({ ...formData, imageUrl: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-shadow"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                    </label>
                    <textarea
                        rows={3}
                        value={formData.description}
                        onChange={(e) =>
                            setFormData({ ...formData, description: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-shadow"
                    />
                </div>

                <div className="flex gap-2 pt-2">
                    <button
                        type="submit"
                        className="flex-1 bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center gap-2"
                    >
                        <Save size={18} />
                        {editingId ? "Update" : "Save"}
                    </button>
                    {editingId && (
                        <button
                            type="button"
                            onClick={onCloseEditing}
                            className="bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
                        >
                            <X size={18} />
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}
