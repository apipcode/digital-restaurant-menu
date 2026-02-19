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
        <div className="bg-white rounded-2xl shadow-sm border border-walnut-100 p-6 sticky top-28">
            <h2 className="text-xl font-serif font-bold text-walnut-900 mb-6 flex items-center gap-2">
                {editingId ? <Edit2 size={20} className="text-gold-600" /> : <div className="bg-walnut-100 p-1.5 rounded-full"><Plus size={16} className="text-walnut-800" /></div>}
                {editingId ? "Edit Item" : "Add New Item"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-xs font-bold text-walnut-500 uppercase tracking-wide mb-1.5">
                        Name
                    </label>
                    <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 bg-walnut-50 border border-walnut-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-shadow text-walnut-900 placeholder-walnut-400"
                        placeholder="e.g. Croissant"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-bold text-walnut-500 uppercase tracking-wide mb-1.5">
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
                            className="w-full px-4 py-2.5 bg-walnut-50 border border-walnut-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-shadow text-walnut-900"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-walnut-500 uppercase tracking-wide mb-1.5">
                            Category
                        </label>
                        <select
                            value={formData.category}
                            onChange={(e) =>
                                setFormData({ ...formData, category: e.target.value as Category })
                            }
                            className="w-full px-4 py-2.5 bg-walnut-50 border border-walnut-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-shadow text-walnut-900 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%233d2b1f%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px_12px] bg-no-repeat bg-[right_1rem_center]"
                        >
                            <option value="Food">Food</option>
                            <option value="Drink">Drink</option>
                            <option value="Dessert">Dessert</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-bold text-walnut-500 uppercase tracking-wide mb-1.5">
                        Image URL
                    </label>
                    <input
                        type="url"
                        required
                        value={formData.imageUrl}
                        onChange={(e) =>
                            setFormData({ ...formData, imageUrl: e.target.value })
                        }
                        className="w-full px-4 py-2.5 bg-walnut-50 border border-walnut-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-shadow text-walnut-900 placeholder-walnut-400"
                        placeholder="https://..."
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold text-walnut-500 uppercase tracking-wide mb-1.5">
                        Description
                    </label>
                    <textarea
                        rows={3}
                        value={formData.description}
                        onChange={(e) =>
                            setFormData({ ...formData, description: e.target.value })
                        }
                        className="w-full px-4 py-2.5 bg-walnut-50 border border-walnut-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-shadow text-walnut-900 placeholder-walnut-400 resize-none"
                        placeholder="Describe the ingredients and flavor..."
                    />
                </div>

                <div className="flex gap-3 pt-4">
                    <button
                        type="submit"
                        className="flex-1 bg-walnut-900 text-white font-bold py-3 px-4 rounded-xl hover:bg-gold-600 transition-colors flex items-center justify-center gap-2 shadow-md active:scale-95"
                    >
                        <Save size={18} />
                        {editingId ? "Update Item" : "Save Item"}
                    </button>
                    {editingId && (
                        <button
                            type="button"
                            onClick={onCloseEditing}
                            className="bg-walnut-100 text-walnut-700 font-bold py-3 px-4 rounded-xl hover:bg-walnut-200 transition-colors flex items-center justify-center"
                        >
                            <X size={18} />
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}
