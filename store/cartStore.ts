import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, MenuItem } from '@/types';
import { initialMenuItems } from '@/data/menuItems';

interface CartState {
    cart: CartItem[];
    menuItems: MenuItem[];
    addToCart: (item: MenuItem) => void;
    removeFromCart: (itemId: string) => void;
    updateQuantity: (itemId: string, quantity: number) => void;
    clearCart: () => void;
    // Admin actions
    addMenuItem: (item: MenuItem) => void;
    updateMenuItem: (item: MenuItem) => void;
    deleteMenuItem: (itemId: string) => void;
}

export const useCartStore = create<CartState>()(
    persist(
        (set) => ({
            cart: [],
            menuItems: initialMenuItems,

            addToCart: (item) =>
                set((state) => {
                    const existingItem = state.cart.find((i) => i.id === item.id);
                    if (existingItem) {
                        return {
                            cart: state.cart.map((i) =>
                                i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                            ),
                        };
                    }
                    return { cart: [...state.cart, { ...item, quantity: 1 }] };
                }),

            removeFromCart: (itemId) =>
                set((state) => ({
                    cart: state.cart.filter((i) => i.id !== itemId),
                })),

            updateQuantity: (itemId, quantity) =>
                set((state) => {
                    if (quantity <= 0) {
                        return { cart: state.cart.filter((i) => i.id !== itemId) };
                    }
                    return {
                        cart: state.cart.map((i) =>
                            i.id === itemId ? { ...i, quantity } : i
                        ),
                    };
                }),

            clearCart: () => set({ cart: [] }),

            addMenuItem: (item) =>
                set((state) => ({ menuItems: [...state.menuItems, item] })),

            updateMenuItem: (updatedItem) =>
                set((state) => ({
                    menuItems: state.menuItems.map((item) =>
                        item.id === updatedItem.id ? updatedItem : item
                    ),
                })),

            deleteMenuItem: (itemId) =>
                set((state) => ({
                    menuItems: state.menuItems.filter((item) => item.id !== itemId),
                })),
        }),
        {
            name: 'cart-storage',
            partialize: (state) => ({ cart: state.cart, menuItems: state.menuItems }),
        }
    )
);
