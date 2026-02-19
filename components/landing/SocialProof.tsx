import { Star, Quote } from 'lucide-react';

export default function SocialProof() {
    const testimonials = [
        {
            id: 1,
            name: "Sophia Martinez",
            role: "Food Blogger",
            quote: "The sourdough here is a revelation. Perfectly tangy, with a crust that sings when you cut into it. A true hidden gem.",
            rating: 5,
        },
        {
            id: 2,
            name: "James Anderson",
            role: "Local Guide",
            quote: "I've traveled across France, and Artisan's croissants rival the best I've had in Paris. The atmosphere is just as delightful.",
            rating: 5,
        },
        {
            id: 3,
            name: "Emily Chen",
            role: "Regular Customer",
            quote: "My Sunday morning ritual isn't complete without their cinnamon rolls and a flat white. It feels like home.",
            rating: 5,
        },
    ];

    const featuredOn = [
        "Google Reviews", "TripAdvisor", "Eater", "Local Life", "Food & Wine"
    ];

    return (
        <section className="py-24 bg-walnut-50 border-t border-walnut-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Testimonials */}
                <div className="grid md:grid-cols-3 gap-8 mb-20">
                    {testimonials.map((testimonial) => (
                        <div key={testimonial.id} className="bg-white p-8 rounded-2xl shadow-sm border border-walnut-100 hover:shadow-md transition-shadow duration-300 relative">
                            <Quote className="absolute top-6 right-6 text-gold-200 w-8 h-8 rotate-180" />
                            <div className="flex gap-1 text-gold-500 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-walnut-700 italic mb-6 font-medium leading-relaxed">"{testimonial.quote}"</p>
                            <div>
                                <h4 className="font-serif text-lg text-walnut-900 font-bold">{testimonial.name}</h4>
                                <p className="text-xs text-gold-600 uppercase tracking-wider font-bold">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Seen On Bar */}
                <div className="border-t border-walnut-200 pt-12">
                    <p className="text-center text-walnut-400 text-sm font-bold uppercase tracking-widest mb-8">As Featured In</p>
                    <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        {featuredOn.map((brand, index) => (
                            <span key={index} className="text-xl lg:text-2xl font-serif font-bold text-walnut-800">{brand}</span>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
