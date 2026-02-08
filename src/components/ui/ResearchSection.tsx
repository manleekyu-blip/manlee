"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Microscope, Brain, Activity } from "lucide-react";

const researchItems = [
    {
        id: "mps-01",
        title: "Long-term Chip (MPS)",
        description: "Micro-Physiological System mimicking human organ complexity.",
        icon: <Microscope className="w-8 h-8 text-cyan-400" />,
        stats: "Viability > 28 Days",
    },
    {
        id: "bbb-02",
        title: "BBB Model",
        description: "Blood-Brain Barrier on a chip for drug permeability testing.",
        icon: <Brain className="w-8 h-8 text-purple-400" />,
        stats: "TEER > 1000 Ω·cm²",
    },
    {
        id: "aging-03",
        title: "Cellular Aging",
        description: "Real-time tracking of senescence markers in neuronal cells.",
        icon: <Activity className="w-8 h-8 text-green-400" />,
        stats: "Senolysis Rate: 45%",
    },
    {
        id: "gen-04",
        title: "Genetic Reprogramming",
        description: "Partial reprogramming vectors for cellular rejuvenation.",
        icon: <Microscope className="w-8 h-8 text-pink-400" />,
        stats: "Epigenetic Reset: 99%",
    },
];

export default function ResearchSection() {
    const carouselRef = useRef<HTMLDivElement>(null);

    return (
        <section className="py-20 bg-black text-white overflow-hidden">
            <div className="container mx-auto px-6 mb-10">
                <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
                    Research Pipeline
                </h2>
                <p className="text-gray-400 mt-2">
                    Pioneering Bio-Medical Engineering
                </p>
            </div>

            {/* Mobile: Horizontal Swipe / Desktop: Grid */}
            <div
                ref={carouselRef}
                className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 px-6 overflow-x-auto snap-x snap-mandatory pb-8 md:pb-0 scrollbar-hide"
                style={{ scrollBehavior: "smooth" }}
            >
                {researchItems.map((item) => (
                    <motion.div
                        key={item.id}
                        className="min-w-[85vw] md:min-w-0 snap-center p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm hover:border-cyan-500/50 transition-colors group"
                        whileHover={{ y: -5 }}
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 rounded-full bg-zinc-800/80 group-hover:bg-cyan-500/10 transition-colors">
                                {item.icon}
                            </div>
                            <span className="text-xs font-mono text-gray-500 border border-zinc-700 px-2 py-1 rounded">
                                {item.id.toUpperCase()}
                            </span>
                        </div>

                        <h3 className="text-xl font-semibold mb-2 text-gray-100">
                            {item.title}
                        </h3>
                        <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                            {item.description}
                        </p>

                        <div className="mt-auto pt-4 border-t border-zinc-800">
                            <span className="block text-xs uppercase tracking-wider text-cyan-600 mb-1">
                                Verified Benchmark
                            </span>
                            <span className="text-lg md:text-xl font-bold font-mono text-cyan-300">
                                {item.stats}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
