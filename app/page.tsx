"use client";

import Link from "next/link";
import { ChefHat, Star, Clock, ShoppingBag } from "lucide-react";
import Image from "next/image";

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Navbar (Landing) */}
            <nav className="bg-white sticky top-0 z-30 shadow-sm border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="bg-orange-600 p-2 rounded-lg">
                            <ChefHat className="text-white" size={24} />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                            BiteTrack
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link
                            href="/menu"
                            className="text-gray-600 hover:text-orange-600 font-medium transition-colors"
                        >
                            Menu
                        </Link>
                        <Link
                            href="/admin"
                            className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-semibold"
                        >
                            Admin
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative bg-orange-50 overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8 text-center lg:text-left">
                            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
                                Delicious food, <br />
                                <span className="text-orange-600">digitally served.</span>
                            </h1>
                            <p className="text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0">
                                Browse our curated menu, customize your order, and enjoy a seamless
                                dining experience. From classic burgers to refreshing drinks, we have it all.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Link
                                    href="/menu"
                                    className="px-8 py-4 bg-orange-600 text-white rounded-xl font-bold text-lg hover:bg-orange-700 transition-transform hover:scale-105 shadow-lg shadow-orange-200 flex items-center justify-center gap-2"
                                >
                                    <ShoppingBag size={20} />
                                    Order Now
                                </Link>
                                <Link
                                    href="/about" // Placeholder
                                    className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
                                >
                                    Learn More
                                </Link>
                            </div>
                        </div>
                        <div className="relative h-[400px] lg:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                            <Image
                                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
                                alt="Delicious Food Spread"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>
                </div>

                {/* Background blobs */}
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-orange-200 rounded-full blur-[100px] opacity-50 pointer-events-none" />
                <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-red-200 rounded-full blur-[100px] opacity-50 pointer-events-none" />
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900">Why choose BiteTrack?</h2>
                        <p className="mt-4 text-gray-600">Simpler ordering, faster service, better food.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Clock className="text-orange-600" size={32} />}
                            title="Fast Ordering"
                            description="Skip the wait. Browse the menu and place your order directly from your device."
                        />
                        <FeatureCard
                            icon={<Star className="text-orange-600" size={32} />}
                            title="Top Quality"
                            description="We partner with the best chefs to bring you top-tier culinary delights."
                        />
                        <FeatureCard
                            icon={<ChefHat className="text-orange-600" size={32} />}
                            title="Fresh Ingredients"
                            description="Only the freshest ingredients make it onto our plates and into your heart."
                        />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-400 py-12 mt-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <ChefHat className="text-orange-500" size={24} />
                        <span className="text-xl font-bold text-white">BiteTrack</span>
                    </div>
                    <p>© {new Date().getFullYear()} BiteTrack. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
    return (
        <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="mb-4 bg-white p-3 rounded-xl inline-block shadow-sm">{icon}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600 leading-relaxed">{description}</p>
        </div>
    );
}
