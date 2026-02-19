import Image from 'next/image';

export default function StorySection() {
    return (
        <section id="story" className="py-24 bg-walnut-50 border-y border-walnut-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Image Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-4">
                            <div className="rounded-2xl overflow-hidden shadow-lg h-64 relative">
                                <Image
                                    src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=1000&auto=format&fit=crop"
                                    alt="Baker kneading dough"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="rounded-2xl overflow-hidden shadow-lg h-40 relative translate-x-4">
                                <Image
                                    src="https://images.unsplash.com/photo-1608198093002-ad4e005484ec?q=80&w=1000&auto=format&fit=crop"
                                    alt="Fresh croissants"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                        <div className="space-y-4 pt-8">
                            <div className="rounded-2xl overflow-hidden shadow-lg h-40 relative -translate-x-4">
                                <Image
                                    src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=1000&auto=format&fit=crop"
                                    alt="Rustic bakery interior"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="rounded-2xl overflow-hidden shadow-lg h-64 relative">
                                <Image
                                    src="https://images.unsplash.com/photo-1586444248902-2f64eddc13df?q=80&w=1000&auto=format&fit=crop"
                                    alt="Sourdough bread details"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div>
                        <span className="text-gold-600 font-bold tracking-widest uppercase text-sm mb-2 block">Our Heritage</span>
                        <h2 className="font-serif text-4xl lg:text-5xl text-walnut-900 mb-6">
                            Baking with Heart, <br /> Rooted in Tradition.
                        </h2>
                        <div className="space-y-6 text-lg text-walnut-700 leading-relaxed">
                            <p>
                                Founded in 2024, Artisan began with a simple mission: to bring back the authentic taste of slow-fermented grains. We believe that great bread takes time, patience, and the finest natural ingredients.
                            </p>
                            <p>
                                Our bakers arrive before dawn, mixing flour, water, and salt
                                to create our signature levain. Every loaf is hand-shaped and stone-baked to achieve that perfect caramelized crust and airy crumb.
                            </p>
                        </div>
                        <div className="mt-8 flex items-center gap-8">
                            <div>
                                <span className="block text-3xl font-serif text-gold-600 font-bold">100%</span>
                                <span className="text-sm text-walnut-600 uppercase tracking-wide">Organic Flour</span>
                            </div>
                            <div className="w-px h-12 bg-walnut-200"></div>
                            <div>
                                <span className="block text-3xl font-serif text-gold-600 font-bold">24hr</span>
                                <span className="text-sm text-walnut-600 uppercase tracking-wide">Fermentation</span>
                            </div>
                            <div className="w-px h-12 bg-walnut-200"></div>
                            <div>
                                <span className="block text-3xl font-serif text-gold-600 font-bold">0%</span>
                                <span className="text-sm text-walnut-600 uppercase tracking-wide">Preservatives</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
