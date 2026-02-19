"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import MenuCard from "@/components/MenuCard";
import CartModal from "@/components/CartModal";
import { ShoppingCart, LogIn, ChefHat, Search } from "lucide-react";
import Link from "next/link";
import { Category } from "@/types";
import clsx from "clsx";

export default function MenuPage() {
  const { menuItems, cart } = useCartStore();
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const categories: (Category | 'All')[] = ['All', 'Food', 'Drink', 'Dessert'];

  return (
    <div className="min-h-screen bg-buttermilk-50 pb-24 font-sans text-walnut-900 selection:bg-gold-200 selection:text-walnut-900">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-30 shadow-sm border-b border-walnut-100 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-walnut-900 p-2 rounded-full text-buttermilk-100 group-hover:scale-105 transition-transform duration-300">
              <ChefHat size={28} strokeWidth={1.5} />
            </div>
            <span className="font-serif text-2xl font-bold text-walnut-900 tracking-tight">
              Artisan<span className="text-gold-600">.</span>
            </span>
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-walnut-600 hover:text-gold-600 font-medium transition-colors text-sm uppercase tracking-wide"
            >
              Home
            </Link>
            <Link
              href="/admin"
              className="p-2 text-walnut-400 hover:text-gold-600 transition-colors rounded-full hover:bg-walnut-50"
            >
              <LogIn size={24} />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero / Filter Section */}
      <div className="bg-white border-b border-walnut-100 sticky top-20 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
          {/* Search */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-walnut-400" size={20} />
            <input
              type="text"
              placeholder="Search for croissants, coffee..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-walnut-50 border border-walnut-200 rounded-full focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none text-walnut-900 placeholder-walnut-400 transition-shadow shadow-inner"
            />
          </div>

          {/* Categories */}
          <div className="flex justify-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={clsx(
                  "px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 border",
                  selectedCategory === cat
                    ? "bg-walnut-900 text-white border-walnut-900 shadow-lg transform scale-105"
                    : "bg-transparent text-walnut-600 border-walnut-200 hover:border-gold-400 hover:text-gold-600"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredItems.length === 0 ? (
          <div className="text-center py-24">
            <div className="inline-block p-6 rounded-full bg-walnut-100 text-walnut-400 mb-6">
              <Search size={48} />
            </div>
            <h3 className="text-2xl font-serif text-walnut-900 mb-2">No items found</h3>
            <p className="text-walnut-600">Try adjusting your search or category filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </main>

      {/* Floating Cart Button */}
      <button
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-8 right-8 bg-walnut-900 text-white p-5 rounded-full shadow-2xl hover:bg-gold-600 transition-all duration-300 hover:scale-110 active:scale-95 z-40 flex items-center justify-center group"
      >
        <div className="relative">
          <ShoppingCart size={24} className="group-hover:animate-bounce" />
          {cartItemCount > 0 && (
            <span className="absolute -top-3 -right-3 bg-gold-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-walnut-900 shadow-sm">
              {cartItemCount}
            </span>
          )}
        </div>
      </button>

      {/* Cart Modal */}
      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
