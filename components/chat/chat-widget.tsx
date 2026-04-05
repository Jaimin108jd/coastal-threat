"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Message = {
    role: "user" | "bot";
    content: string;
};

const PRESET_RESPONSES: Record<string, string> = {
    "digha": "⚠ WARNING: Digha Coast showing ELEVATED risk. Cyclone probability at 7.9/10. Storm surge forecast: 2.1m. Recommended action: Avoid coastal areas for next 48 hours.",
    "mumbai": "🟡 ADVISORY: Mumbai coastal zone at MODERATE risk. Wind speeds 12.5 m/s with 0.8m surge expected. Monitor updates.",
    "chennai": "🔴 CRITICAL: Chennai region under HIGH ALERT. Cyclone prediction 6.8/10. 18.3 m/s sustained winds. Immediate evacuation advisory for low-lying areas.",
    "kochi": "🟢 CLEAR: Kochi coast at LOW risk. Current conditions stable. Wind 6.4 m/s, minimal surge. Safe for maritime operations.",
    "safe": "Safety status depends on location. Please specify a coastal zone (e.g., 'Digha', 'Mumbai', 'Chennai') for a localized assessment.",
    "help": "I can provide real-time coastal threat assessments. Try asking:\n→ 'Is it safe in Digha?'\n→ 'Mumbai threat level'\n→ 'Chennai coast status'",
};

function getResponse(input: string): string {
    const lower = input.toLowerCase();
    for (const [key, response] of Object.entries(PRESET_RESPONSES)) {
        if (lower.includes(key)) return response;
    }
    return "I can analyze coastal threat levels for specific locations. Try mentioning a city like 'Digha', 'Mumbai', 'Chennai', or 'Kochi'.";
}

export function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: "bot", content: "COPAC THREAT_INTEL online. Query a coastal zone for live risk assessment." },
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg: Message = { role: "user", content: input.trim() };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        setTimeout(() => {
            const botMsg: Message = { role: "bot", content: getResponse(userMsg.content) };
            setMessages((prev) => [...prev, botMsg]);
            setIsTyping(false);
        }, 800 + Math.random() * 600);
    };

    return (
        <>
            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-20 right-4 md:right-6 w-[360px] max-w-[calc(100vw-2rem)] h-[480px] border border-border rounded-sm bg-card shadow-2xl z-50 flex flex-col overflow-hidden">
                    {/* Chat HUD corners */}
                    <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-primary/40 pointer-events-none" />
                    <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-primary/40 pointer-events-none" />

                    {/* Header */}
                    <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card">
                        <div className="flex items-center gap-2">
                            <span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse" />
                            <span className="font-mono text-xs text-primary tracking-widest font-bold">
                                THREAT_INTEL_BOT
                            </span>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`max-w-[85%] px-3 py-2 rounded-sm font-mono text-xs leading-relaxed whitespace-pre-line ${msg.role === "user"
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-muted text-foreground border border-border/50"
                                        }`}
                                >
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-muted border border-border/50 px-3 py-2 rounded-sm font-mono text-xs text-muted-foreground">
                                    <span className="animate-pulse">ANALYZING...</span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-3 border-t border-border bg-card">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                handleSend();
                            }}
                            className="flex gap-2"
                        >
                            <Input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Is it safe in Digha?"
                                className="flex-1 rounded-sm font-mono text-xs bg-background border-border h-9"
                            />
                            <Button
                                type="submit"
                                size="sm"
                                className="rounded-sm bg-primary text-primary-foreground h-9 w-9 p-0"
                            >
                                <Send className="h-3.5 w-3.5" />
                            </Button>
                        </form>
                    </div>
                </div>
            )}

            {/* Floating trigger button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`
                    fixed bottom-4 right-4 md:right-6 z-50 h-12 w-12 rounded-sm
                    flex items-center justify-center transition-all duration-300
                    border border-border shadow-lg
                    ${isOpen
                        ? "bg-muted text-muted-foreground hover:bg-muted/80"
                        : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(var(--primary)/0.3)]"
                    }
                `}
            >
                {isOpen ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
            </button>
        </>
    );
}
