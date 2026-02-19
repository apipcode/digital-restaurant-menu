import Image from 'next/image';
import Link from 'next/link';
import { initialMenuItems } from '@/data/menuItems';

export default function MenuPreview() {
    const featuredItems = initialMenuItems.slice(0, 3); // Get first 3 items

    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-gold-600 font-bold tracking-widest uppercase text-sm mb-2 block">Taste the Difference</span>
                    <h2 className="font-serif text-4xl lg:text-5xl text-walnut-900 mb-6">Our Signature Bakes</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {featuredItems.map((item, index) => (
                        <div key={item.id} className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 bg-white border border-walnut-50">

                            {/* Image Container with Zoom Effect */}
                            <div className="relative h-64 overflow-hidden">
                                {/* Best Seller Badge for the middle item */}
                                {index === 1 && (
                                    <div className="absolute top-4 right-4 z-10 bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wider">
                                        Best Seller
                                    </div>
                                )}
                                <Image
                                    src={item.imageUrl}
                                    alt={item.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />

                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-walnut-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>

                            {/* Content */}
                            <div className="p-8">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="text-xs text-gold-600 font-bold uppercase tracking-wider mb-1">{item.category}</p>
                                        <h3 className="font-serif text-2xl text-walnut-900 leading-tight group-hover:text-gold-600 transition-colors">{item.name}</h3>
                                    </div>
                                    <span className="font-serif text-xl font-medium text-walnut-900 bg-buttermilk-100 px-3 py-1 rounded-lg">
                                        ${item.price.toFixed(2)}
                                    </span>
                                </div>

                                <p className="text-walnut-600 mb-6 line-clamp-2">
                                    A delicious handcrafted {item.name.toLowerCase()} made with premium ingredients and baked to perfection.
                                </p>

                                <div className="border-t border-walnut-100 pt-6">
                                    <Link href="/menu" className="text-walnut-900 font-medium hover:text-gold-600 transition-colors flex items-center gap-2 group/link">
                                        Order Now
                                        <span className="transform group-hover/link:translate-x-1 transition-transform">→</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Link
                        href="/menu"
                        className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white transition-all duration-200 bg-walnut-900 rounded-full hover:bg-walnut-800 shadow-md hover:shadow-xl hover:-translate-y-0.5"
                    >
                        View Full Menu
                    </Link>
                </div>
            </div>
        </section>
    );
}
