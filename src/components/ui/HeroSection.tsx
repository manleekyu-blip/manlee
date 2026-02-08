"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import BioParticles from "@/components/canvas/BioParticles";
import { motion } from "framer-motion";

export default function HeroSection() {
    return (
        <section className="relative w-full h-[100dvh] bg-black overflow-hidden flex items-center justify-center">
            {/* 3D Background */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 6], fov: 60 }} dpr={[1, 2]}> {/* DPR adaptation for mobile */}
                    <Suspense fallback={null}>
                        <ambientLight intensity={0.5} />
                        <BioParticles />
                    </Suspense>
                </Canvas>
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 text-center px-4 w-full pointer-events-none"> {/* Allow touch through to canvas via pointer-events-none, need to re-enable for buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="flex flex-col items-center"
                >
                    <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-teal-500 tracking-tighter drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
                        BIO-MEDICAL AI LAB
                    </h1>
                    <p className="mt-4 text-gray-400 text-sm md:text-lg max-w-lg mx-auto font-light tracking-widest uppercase">
                        Architecting the Future of Cellular Longevity
                    </p>

                    <div className="mt-10 pointer-events-auto"> {/* Enable pointer events only for buttons */}
                        <button className="px-8 py-3 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 backdrop-blur-md hover:bg-cyan-500/20 transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.15)] text-sm font-semibold">
                            ENTER THE LAB
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Overlay Gradient for Fade effect */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
        </section>
    );
}
