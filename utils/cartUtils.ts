import { CartItem } from "@/types";

export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(amount);
};

export const calculateCartTotal = (cart: CartItem[]): number => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
};

export const generateBill = (cart: CartItem[], total: number) => {
    return {
        date: new Date().toISOString(),
        items: cart.map((item) => ({
            name: item.name,
            qty: item.quantity,
            price: item.price,
            subtotal: item.price * item.quantity,
        })),
        total: total.toFixed(2),
    };
};
