"use client";

import { useCartStore } from "@/store/cartStore";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import clsx from "clsx";
import { calculateCartTotal, formatCurrency, generateBill } from "@/utils/cartUtils";

interface CartModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CartModal({ isOpen, onClose }: CartModalProps) {
    const { cart, removeFromCart, updateQuantity, clearCart } = useCartStore();

    const total = useMemo(() => calculateCartTotal(cart), [cart]);

    const handleCheckout = () => {
        const bill = generateBill(cart, total);
        alert(JSON.stringify(bill, null, 2));
        clearCart();
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-orange-50">
                    <div className="flex items-center gap-2">
                        <ShoppingBag className="text-orange-600" />
                        <h2 className="text-xl font-bold text-gray-800">Your Order</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-orange-100 rounded-full text-gray-500 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {cart.length === 0 ? (
                        <div className="text-center py-10 text-gray-500">
                            <p>Your cart is empty.</p>
                            <p className="text-sm mt-2">Add some delicious items!</p>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between gap-4 p-3 bg-white border border-gray-100 rounded-lg shadow-sm"
                            >
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                                    <p className="text-orange-600 font-medium">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                                    <button
                                        onClick={() => {
                                            if (item.quantity > 1) {
                                                updateQuantity(item.id, item.quantity - 1);
                                            } else {
                                                removeFromCart(item.id);
                                            }
                                        }}
                                        className="p-1 hover:bg-white rounded-md transition-colors shadow-sm"
                                    >
                                        <Minus size={16} className="text-gray-600" />
                                    </button>
                                    <span className="font-bold w-6 text-center text-gray-800">
                                        {item.quantity}
                                    </span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="p-1 hover:bg-white rounded-md transition-colors shadow-sm"
                                    >
                                        <Plus size={16} className="text-gray-600" />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="p-4 border-t border-gray-100 bg-gray-50">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-gray-600">Total</span>
                        <span className="text-2xl font-bold text-gray-900">
                            ${total.toFixed(2)}
                        </span>
                    </div>
                    <button
                        onClick={handleCheckout}
                        disabled={cart.length === 0}
                        className={clsx(
                            "w-full py-3 rounded-xl font-bold text-lg transition-all active:scale-95",
                            cart.length === 0
                                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                : "bg-orange-600 text-white hover:bg-orange-700 shadow-lg shadow-orange-200"
                        )}
                    >
                        Place Order
                    </button>
                </div>
            </div>
        </div>
    );
}
