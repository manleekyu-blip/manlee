"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { ExternalLink, ZoomIn } from "lucide-react";
import IptValuationGraph from "./IptValuationGraph";

export default function IpNftSection() {
    return (
        <section className="py-20 bg-zinc-950 text-white relative border-t border-zinc-900">
            <div className="container mx-auto px-6 mb-8 flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">
                        DeSci IP-NFT Assets
                    </h2>
                    <p className="text-gray-400 max-w-lg">
                        Tokenized Scientific Intellectual Property.
                        Touch and explore the molecular structure.
                    </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-cyan-400 border border-cyan-900/50 bg-cyan-950/20 px-3 py-1 rounded-full">
                    <ZoomIn size={14} />
                    <span>Pinch to Zoom enabled</span>
                </div>
            </div>

            <div className="w-full h-[50vh] md:h-[60vh] bg-black/40 backdrop-blur border-y border-zinc-800/50 relative overflow-hidden">
                <TransformWrapper
                    initialScale={1}
                    minScale={0.8}
                    maxScale={3}
                    centerOnInit={true}
                >
                    {({ zoomIn, zoomOut, resetTransform }) => (
                        <div className="w-full h-full flex items-center justify-center">
                            <TransformComponent wrapperClass="w-full h-full" contentClass="w-full h-full flex items-center justify-center">
                                {/* SVG Representation of Cyclic Peptide (Simplified visual) */}
                                <svg viewBox="0 0 400 400" className="w-[80vw] md:w-[400px] h-auto drop-shadow-[0_0_30px_rgba(34,211,238,0.2)]">
                                    {/* Central Ring */}
                                    <circle cx="200" cy="200" r="100" fill="none" stroke="#0891b2" strokeWidth="2" strokeDasharray="10 5" className="animate-[spin_20s_linear_infinite]" />
                                    <circle cx="200" cy="200" r="80" fill="none" stroke="#22d3ee" strokeWidth="1" opacity="0.5" />

                                    {/* Nodes */}
                                    {[0, 60, 120, 180, 240, 300].map((deg, i) => {
                                        const rad = (deg * Math.PI) / 180;
                                        const x = 200 + 100 * Math.cos(rad);
                                        const y = 200 + 100 * Math.sin(rad);
                                        return (
                                            <g key={i}>
                                                <circle cx={x} cy={y} r="8" fill="#06b6d4" className="hover:fill-white transition-colors cursor-pointer" />
                                                <text x={x + 15} y={y + 5} fill="white" fontSize="10" fontFamily="monospace" opacity="0.8">
                                                    R{i + 1}
                                                </text>
                                            </g>
                                        );
                                    })}

                                    {/* Chemical Formula Overlay */}
                                    <text x="200" y="200" textAnchor="middle" dominantBaseline="middle" fill="#fff" fontSize="14" fontFamily="monospace" className="font-bold tracking-widest">
                                        C₅₆H₈₂N₁₄O₁₆
                                    </text>
                                </svg>
                            </TransformComponent>

                            {/* Controls Overlay */}
                            <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                                <button onClick={() => zoomIn()} className="p-2 bg-zinc-800 rounded-full hover:bg-zinc-700 text-white"><ZoomIn size={16} /></button>
                                <button onClick={() => resetTransform()} className="px-3 py-1 bg-zinc-800 rounded-full text-xs hover:bg-zinc-700 text-white">Reset</button>
                            </div>
                        </div>
                    )}
                </TransformWrapper>

                {/* Data Overlay */}
                <div className="absolute top-4 left-6 pointer-events-none">
                    <div className="flex flex-col gap-1">
                        <span className="text-xs text-gray-500 uppercase tracking-widest">Current Asset</span>
                        <h3 className="text-xl font-bold text-white">IPT-X99: Senolytix</h3>
                        <span className="text-cyan-400 font-mono text-sm">Validating • Phase II</span>
                    </div>
                </div>
            </div>

            {/* IPT Valuation Graph Integration */}
            <div className="container mx-auto px-6 mt-10">
                <div className="max-w-2xl mx-auto">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <span className="w-1 h-6 bg-cyan-500 rounded-full" />
                        Market Performance
                    </h3>
                    <IptValuationGraph />
                </div>
            </div>
        </section>
    );
}
