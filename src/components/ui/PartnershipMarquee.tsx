"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const partners = [
    "DeepMind", "Altos Labs", "Calico", "Retro Biosciences", "Insilico Medicine", "Unity Biotechnology"
];

export default function PartnershipMarquee() {
    const [selectedPartner, setSelectedPartner] = useState<string | null>(null);

    return (
        <section className="py-10 bg-black overflow-hidden border-t border-zinc-900 relative">
            <div className="relative w-full flex overflow-x-hidden group">
                {/* Gradient Masks */}
                <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-black to-transparent z-10" />

                <motion.div
                    className="flex gap-20 py-4 items-center whitespace-nowrap"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 30, // Slower for mobile readability
                    }}
                    // Hover to pause is native css behavior usually, but frame requires specific handling or controls.
                    // Actually framer's animate prop overrides hover unless handled.
                    // For simplicity, we keep it running or add a hover state if needed.
                    onHoverStart={() => { }} // Could pause here if using useAnimation
                >
                    {[...partners, ...partners, ...partners].map((partner, i) => (
                        <div
                            key={i}
                            className="text-2xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-gray-500 to-gray-800 hover:from-cyan-400 hover:to-teal-500 transition-all cursor-pointer opacity-50 hover:opacity-100 uppercase tracking-widest"
                            onClick={() => setSelectedPartner(partner)}
                        >
                            {partner}
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Mobile Bottom Bar for Selected Partner */}
            {selectedPartner && (
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="fixed bottom-0 left-0 right-0 bg-zinc-900 border-t border-zinc-800 p-4 z-40 flex justify-between items-center"
                >
                    <div>
                        <span className="text-xs text-gray-500 uppercase">Selected Partner</span>
                        <h4 className="text-lg font-bold text-white">{selectedPartner}</h4>
                    </div>
                    <button
                        onClick={() => setSelectedPartner(null)}
                        className="text-gray-400 hover:text-white px-3 py-1 bg-zinc-800 rounded-full text-sm"
                    >
                        Close
                    </button>
                </motion.div>
            )}
        </section>
    );
}
