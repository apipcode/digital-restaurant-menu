import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">

                    {/* Text Content */}
                    <div className="lg:col-span-6 text-center lg:text-left mb-12 lg:mb-0">
                        <span className="inline-block py-1 px-3 rounded-full bg-gold-100 text-gold-800 text-xs font-bold tracking-widest uppercase mb-6 border border-gold-200">
                            Est. 2024
                        </span>
                        <h1 className="font-serif text-5xl lg:text-7xl leading-[1.1] text-walnut-900 mb-6">
                            Handcrafted Traditions, <span className="italic text-gold-600">Baked Daily.</span>
                        </h1>
                        <p className="text-lg text-walnut-700 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0 text-balance">
                            Experience the aromatic warmth of stone-baked sourdough, flaky golden pastries, and artisanal coffee in a rustic-premium setting.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Link
                                href="#reservations"
                                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white transition-all duration-200 bg-gold-600 rounded-full hover:bg-gold-700 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-600"
                            >
                                Book a Table
                            </Link>
                            <Link
                                href="/menu"
                                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-walnut-900 transition-all duration-200 bg-transparent border-2 border-walnut-200 rounded-full hover:bg-walnut-50 hover:border-walnut-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-walnut-500"
                            >
                                View Menu <ArrowRight className="ml-2 w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    {/* Hero Image */}
                    <div className="lg:col-span-6 relative">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-all duration-500 ease-in-out border-8 border-white/50">
                            <Image
                                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop"
                                alt="Artisan Sourdough and Pastries"
                                width={800}
                                height={1000}
                                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                                priority
                            />
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute -bottom-6 -left-6 bg-buttermilk-50 p-6 rounded-2xl shadow-xl border border-walnut-100 hidden md:block">
                            <div className="flex items-center gap-4">
                                <div className="text-4xl">🥖</div>
                                <div>
                                    <p className="text-xs text-walnut-500 font-bold uppercase tracking-wider">Fresh from Oven</p>
                                    <p className="text-xl font-serif text-walnut-900">Every Morning</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
