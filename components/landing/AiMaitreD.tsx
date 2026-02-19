"use client";
import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send } from "lucide-react";

type Message = {
    id: number;
    text: string;
    sender: "user" | "bot";
};

export default function AiMaitreD() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            text: "Bon appétit! 🥖 I am your digital Maître d'. How may I assist you today? I can recommend our freshest pastries or help you find a table.",
            sender: "bot",
        },
    ]);
    const [inputValue, setInputValue] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const newUserMsg: Message = {
            id: Date.now(),
            text: inputValue,
            sender: "user",
        };

        setMessages((prev) => [...prev, newUserMsg]);
        setInputValue("");

        // Simulate AI Response
        setTimeout(() => {
            let botResponse = "I'd be delighted to help with that.";
            const lowerInput = newUserMsg.text.toLowerCase();

            if (lowerInput.includes("morning") || lowerInput.includes("breakfast")) {
                botResponse = "For a delightful morning, I highly recommend our Almond Croissants, fresh from the oven at 7 AM. They pair wonderfully with a Cappuccino.";
            } else if (lowerInput.includes("book") || lowerInput.includes("reservation")) {
                botResponse = "I can certainly guide you to our reservation section below. We tend to fill up quickly for weekend brunch!";
            } else if (lowerInput.includes("sourdough") || lowerInput.includes("bread")) {
                botResponse = "Ah, excellent choice. Our signature Country Sourdough is fermented for 24 hours for that perfect tang and crust.";
            }

            setMessages((prev) => [
                ...prev,
                { id: Date.now() + 1, text: botResponse, sender: "bot" },
            ]);
        }, 1000);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            {/* Chat Window */}
            {isOpen && (
                <div className="mb-4 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-walnut-100 overflow-hidden flex flex-col animate-in slide-in-from-bottom-10 fade-in duration-300">
                    {/* Header */}
                    <div className="bg-walnut-900 p-4 flex justify-between items-center text-white">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                            <span className="font-serif font-medium">Concierge</span>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white/80 hover:text-white transition-colors"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 p-4 h-80 overflow-y-auto bg-buttermilk-50 space-y-4">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"
                                    }`}
                            >
                                <div
                                    className={`max-w-[80%] p-3 rounded-2xl ${msg.sender === "user"
                                            ? "bg-gold-500 text-white rounded-tr-none"
                                            : "bg-white text-walnut-800 border border-walnut-100 rounded-tl-none shadow-sm"
                                        } text-sm leading-relaxed`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-3 bg-white border-t border-walnut-100 flex gap-2">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                            placeholder="Ask about our menu..."
                            className="flex-1 bg-walnut-50 border-none rounded-full px-4 py-2 text-sm text-walnut-800 focus:ring-1 focus:ring-gold-500 focus:outline-none"
                        />
                        <button
                            onClick={handleSend}
                            className="p-2 bg-walnut-900 text-white rounded-full hover:bg-gold-600 transition-colors"
                        >
                            <Send size={16} />
                        </button>
                    </div>
                </div>
            )}

            {/* Floating Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="group flex items-center justify-center w-14 h-14 bg-walnut-900 text-white rounded-full shadow-lg hover:bg-gold-600 transition-all duration-300 hover:scale-110"
            >
                <MessageSquare
                    size={24}
                    className={`transition-transform duration-300 ${isOpen ? "rotate-90 scale-0 opacity-0" : "scale-100 opacity-100"
                        }`}
                />
                <span
                    className={`absolute transition-transform duration-300 ${isOpen ? "scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                        }`}
                >
                    <X size={24} />
                </span>
            </button>
        </div>
    );
}
