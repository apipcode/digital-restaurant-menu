"use client";

import { useCartStore } from "@/store/cartStore";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import clsx from "clsx";
import { calculateCartTotal, generateBill } from "@/utils/cartUtils";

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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-walnut-900/40 backdrop-blur-sm p-4 animate-in fade-in duration-300">
            <div className="bg-white rounded-3xl w-full max-w-md max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-walnut-100">
                {/* Header */}
                <div className="p-5 border-b border-walnut-100 flex items-center justify-between bg-buttermilk-50">
                    <div className="flex items-center gap-3">
                        <div className="bg-walnut-100 p-2 rounded-full text-walnut-900">
                            <ShoppingBag size={20} />
                        </div>
                        <h2 className="text-xl font-serif font-bold text-walnut-900">Your Order</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-walnut-100 rounded-full text-walnut-500 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-white">
                    {cart.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="inline-block p-4 rounded-full bg-buttermilk-50 text-walnut-300 mb-4">
                                <ShoppingBag size={48} />
                            </div>
                            <p className="text-walnut-900 font-serif text-lg mb-1">Your cart is empty.</p>
                            <p className="text-sm text-walnut-500">Add some delicious items from the menu!</p>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between gap-4 p-4 bg-buttermilk-50/50 border border-walnut-50 rounded-2xl hover:border-walnut-200 transition-colors"
                            >
                                <div className="flex-1">
                                    <h3 className="font-serif font-bold text-walnut-900 text-lg">{item.name}</h3>
                                    <p className="text-gold-600 font-medium">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3 bg-white border border-walnut-100 rounded-xl p-1 shadow-sm">
                                    <button
                                        onClick={() => {
                                            if (item.quantity > 1) {
                                                updateQuantity(item.id, item.quantity - 1);
                                            } else {
                                                removeFromCart(item.id);
                                            }
                                        }}
                                        className="p-1.5 hover:bg-walnut-50 rounded-lg transition-colors"
                                    >
                                        <Minus size={16} className="text-walnut-600" />
                                    </button>
                                    <span className="font-bold w-6 text-center text-walnut-900 tabular-nums">
                                        {item.quantity}
                                    </span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="p-1.5 hover:bg-walnut-50 rounded-lg transition-colors"
                                    >
                                        <Plus size={16} className="text-walnut-600" />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-walnut-100 bg-buttermilk-50">
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-walnut-600 font-medium uppercase tracking-wider text-sm">Total</span>
                        <span className="text-3xl font-serif font-bold text-walnut-900">
                            ${total.toFixed(2)}
                        </span>
                    </div>
                    <button
                        onClick={handleCheckout}
                        disabled={cart.length === 0}
                        className={clsx(
                            "w-full py-4 rounded-xl font-bold text-lg transition-all active:scale-95 shadow-lg",
                            cart.length === 0
                                ? "bg-walnut-200 text-walnut-400 cursor-not-allowed shadow-none"
                                : "bg-walnut-900 text-white hover:bg-gold-600 hover:shadow-xl"
                        )}
                    >
                        Place Order
                    </button>
                </div>
            </div>
        </div>
    );
}
