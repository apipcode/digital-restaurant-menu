import Link from 'next/link';
import { ChefHat } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-buttermilk-50/80 backdrop-blur-md border-b border-walnut-100/50 shadow-sm transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="bg-walnut-900 p-2 rounded-full text-buttermilk-100 group-hover:scale-105 transition-transform duration-300">
                            <ChefHat size={28} strokeWidth={1.5} />
                        </div>
                        <span className="font-serif text-2xl font-bold text-walnut-900 tracking-tight">
                            Artisan<span className="text-gold-600">.</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/menu" className="text-walnut-700 hover:text-gold-600 font-medium transition-colors text-sm uppercase tracking-wide">
                            The Menu
                        </Link>
                        <Link href="#story" className="text-walnut-700 hover:text-gold-600 font-medium transition-colors text-sm uppercase tracking-wide">
                            Our Story
                        </Link>
                        <Link href="#reservations" className="text-walnut-700 hover:text-gold-600 font-medium transition-colors text-sm uppercase tracking-wide">
                            Reservations
                        </Link>
                    </div>

                    {/* CTA Button */}
                    <Link
                        href="/menu"
                        className="hidden md:inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-semibold rounded-full text-white bg-walnut-900 hover:bg-gold-600 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                    >
                        Order Online
                    </Link>
                </div>
            </div>
        </nav>
    );
}
