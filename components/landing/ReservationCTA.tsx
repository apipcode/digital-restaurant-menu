export default function ReservationCTA() {
    return (
        <section id="reservations" className="py-24 relative overflow-hidden">
            {/* Background with Overlay */}
            <div className="absolute inset-0 z-0">
                {/* Using a css pattern or image here would be good, using a color block for now */}
                <div className="absolute inset-0 bg-walnut-900"></div>
                {/* Texture overlay could go here */}
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <span className="text-gold-400 font-bold tracking-widest uppercase text-sm mb-2 block">Join Us</span>
                <h2 className="font-serif text-4xl lg:text-5xl text-white mb-6">Book Your Table</h2>
                <p className="text-walnut-200 text-lg mb-10 max-w-2xl mx-auto">
                    Reserve a spot for breakfast, brunch, or an intimate dinner.
                    For parties larger than 8, please contact us directly.
                </p>

                <form className="bg-white p-2 rounded-full shadow-2xl flex flex-col md:flex-row gap-2 max-w-3xl mx-auto">
                    <div className="flex-1 px-6 py-3 border-b md:border-b-0 md:border-r border-gray-100">
                        <label htmlFor="date" className="block text-xs font-bold text-walnut-400 uppercase tracking-wider mb-1 text-left">Date</label>
                        <input type="date" id="date" className="w-full text-walnut-900 font-medium focus:outline-none" />
                    </div>
                    <div className="flex-1 px-6 py-3 border-b md:border-b-0 md:border-r border-gray-100">
                        <label htmlFor="guests" className="block text-xs font-bold text-walnut-400 uppercase tracking-wider mb-1 text-left">Guests</label>
                        <select id="guests" className="w-full text-walnut-900 font-medium focus:outline-none bg-transparent">
                            <option>2 People</option>
                            <option>3 People</option>
                            <option>4 People</option>
                            <option>5+ People</option>
                        </select>
                    </div>
                    <div className="flex-1 px-6 py-3">
                        <label htmlFor="time" className="block text-xs font-bold text-walnut-400 uppercase tracking-wider mb-1 text-left">Time</label>
                        <select id="time" className="w-full text-walnut-900 font-medium focus:outline-none bg-transparent">
                            <option>7:00 PM</option>
                            <option>7:30 PM</option>
                            <option>8:00 PM</option>
                            <option>8:30 PM</option>
                        </select>
                    </div>
                    <button type="button" className="bg-gold-600 hover:bg-gold-700 text-white font-bold py-4 px-8 rounded-full transition-colors duration-200">
                        Reserve
                    </button>
                </form>

                <p className="mt-6 text-sm text-walnut-400">
                    Booking powered by OpenTable
                </p>
            </div>
        </section>
    );
}
