"use client";

import { Drawer } from "vaul";
import { MessageSquare, X, Send, Mic, MicOff } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function AiNavigator() {
    const [input, setInput] = useState("");
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef<any>(null); // Type 'any' for window.webkitSpeechRecognition

    useEffect(() => {
        // Initialize Speech Recognition
        if (typeof window !== "undefined") {
            const SpeechRecognition =
                (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

            if (SpeechRecognition) {
                const recognition = new SpeechRecognition();
                recognition.continuous = false;
                recognition.interimResults = true;
                recognition.lang = "en-US"; // Or 'ko-KR' per user need

                recognition.onstart = () => setIsListening(true);
                recognition.onend = () => setIsListening(false);
                recognition.onresult = (event: any) => {
                    const transcript = Array.from(event.results)
                        .map((result: any) => result[0].transcript)
                        .join("");
                    setInput(transcript);
                };

                recognitionRef.current = recognition;
            }
        }
    }, []);

    const [isProcessing, setIsProcessing] = useState(false);

    const handleSend = () => {
        if (!input.trim()) return;
        setIsProcessing(true);
        // Simulate RAG Latency
        setTimeout(() => {
            setIsProcessing(false);
            setInput(""); // clear for now
        }, 2000);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleSend();
    }

    // ... (speech recognition code existing) -> Update onResult to not auto send, or auto send if desired.
    // For now we keep stt updating input.

    const toggleListening = () => {
        if (!recognitionRef.current) {
            alert("Voice recognition not supported in this browser.");
            return;
        }
        if (isListening) {
            recognitionRef.current.stop();
        } else {
            recognitionRef.current.start();
        }
    };

    return (
        <Drawer.Root shouldScaleBackground>
            <Drawer.Trigger asChild>
                <button className="fixed bottom-6 right-6 z-50 p-4 bg-cyan-500 text-black rounded-full shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:bg-cyan-400 transition-transform hover:scale-105 active:scale-95">
                    <MessageSquare className="w-6 h-6" />
                </button>
            </Drawer.Trigger>

            <Drawer.Portal>
                <Drawer.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" />
                <Drawer.Content className="bg-zinc-900 flex flex-col rounded-t-[10px] h-[85vh] mt-24 fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-800">
                    <div className="p-4 bg-zinc-900 rounded-t-[10px] flex-1 flex flex-col max-w-md mx-auto w-full relative">

                        {/* Handle for drag */}
                        <div className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-zinc-700 mb-6" />

                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-teal-500">
                                AI Bio-Navigator
                            </h2>
                            <span className="text-xs text-green-500 flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                Online
                            </span>
                        </div>

                        {/* Chat Area (Mock) */}
                        <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
                            <div className="bg-zinc-800/50 p-3 rounded-2xl rounded-tl-sm self-start max-w-[80%] border border-zinc-700/50">
                                <p className="text-sm text-gray-300">
                                    Hello. I am the Architect. How can I assist you with the longevity protocols today?
                                </p>
                            </div>
                            {isProcessing && (
                                <div className="bg-zinc-800/50 p-3 rounded-2xl rounded-tl-sm self-start max-w-[80%] border border-zinc-700/50 flex items-center gap-2">
                                    <span className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                    <span className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                    <span className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce"></span>
                                </div>
                            )}
                        </div>

                        {/* Input Area */}
                        <div className="relative">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask about MPS or Epigenetics..."
                                className={`w-full bg-zinc-950/50 border border-zinc-700 rounded-full py-3 pl-10 pr-12 focus:outline-none focus:border-cyan-500/50 text-white placeholder:text-zinc-600 ${isListening ? 'animate-pulse border-cyan-500' : ''}`}
                            />

                            {/* Mic Button */}
                            <button
                                onClick={toggleListening}
                                className={`absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full transition-colors ${isListening ? 'text-red-500 bg-red-500/10' : 'text-gray-400 hover:text-white'}`}
                            >
                                {isListening ? <MicOff size={16} /> : <Mic size={16} />}
                            </button>

                            <button
                                onClick={handleSend}
                                disabled={isProcessing}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-cyan-600/20 text-cyan-400 rounded-full hover:bg-cyan-600/40 transition-colors disabled:opacity-50"
                            >
                                <Send size={16} />
                            </button>
                        </div>
                    </div>
                </Drawer.Content>
            </Drawer.Portal>
        </Drawer.Root>
    );
}
