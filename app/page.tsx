import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import StorySection from "@/components/landing/StorySection";
import MenuPreview from "@/components/landing/MenuPreview";
import SocialProof from "@/components/landing/SocialProof";
import ReservationCTA from "@/components/landing/ReservationCTA";
import AiMaitreD from "@/components/landing/AiMaitreD";

export default function Home() {
    return (
        <div className="min-h-screen bg-buttermilk-50 text-walnut-900 font-sans selection:bg-gold-200 selection:text-walnut-900">

            <Navbar />

            <main>
                <HeroSection />
                <StorySection />
                <MenuPreview />
                <ReservationCTA />
                <SocialProof />
            </main>

            {/* Footer */}
            <footer className="bg-walnut-900 text-buttermilk-100 py-16 border-t border-walnut-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-12">
                        <div>
                            <h3 className="font-serif text-2xl mb-6">Artisan<span className="text-gold-500">.</span></h3>
                            <p className="text-walnut-300 text-sm leading-relaxed max-w-xs">
                                Handcrafted with passion, baked with tradition. Experience the true taste of artisanal baking in the heart of the city.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-gold-500 font-bold uppercase tracking-widest text-xs mb-6">Contact</h4>
                            <ul className="space-y-4 text-walnut-200">
                                <li className="flex items-start gap-3">
                                    <span className="opacity-50">📍</span>
                                    123 Baker Street,<br />Culinary District, NY 10012
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="opacity-50">📞</span>
                                    (212) 555-0199
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="opacity-50">✉️</span>
                                    hello@artisanbakery.com
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-gold-500 font-bold uppercase tracking-widest text-xs mb-6">Opening Hours</h4>
                            <ul className="space-y-2 text-walnut-200">
                                <li className="flex justify-between border-b border-walnut-800 pb-2">
                                    <span>Mon - Fri</span>
                                    <span>7:00 AM - 8:00 PM</span>
                                </li>
                                <li className="flex justify-between border-b border-walnut-800 pb-2">
                                    <span>Saturday</span>
                                    <span>8:00 AM - 9:00 PM</span>
                                </li>
                                <li className="flex justify-between pb-2">
                                    <span>Sunday</span>
                                    <span>8:00 AM - 6:00 PM</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-16 pt-8 border-t border-walnut-800 text-center text-walnut-500 text-xs">
                        © 2024 Artisan Bakery. All rights reserved. Only the finest ingredients.
                    </div>
                </div>
            </footer>

            <AiMaitreD />
        </div>
    );
}
