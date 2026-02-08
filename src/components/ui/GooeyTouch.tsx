"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { triggerHaptic } from "@/lib/haptics";

export default function GooeyTouch() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 300 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent | TouchEvent) => {
            let clientX, clientY;

            if (e instanceof TouchEvent) {
                clientX = e.touches[0].clientX;
                clientY = e.touches[0].clientY;
                triggerHaptic(); // Vibrate on tough move (throttled ideally, but okay for demo)
            } else {
                clientX = (e as MouseEvent).clientX;
                clientY = (e as MouseEvent).clientY;
            }

            mouseX.set(clientX - 16);
            mouseY.set(clientY - 16);
        };

        window.addEventListener("mousemove", moveCursor);
        window.addEventListener("touchmove", moveCursor); // Adding touch support

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            window.removeEventListener("touchmove", moveCursor as any);
        };
    }, [mouseX, mouseY]);

    return (
        <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden mix-blend-screen">
            <motion.div
                ref={cursorRef}
                style={{ x: cursorX, y: cursorY }}
                className="absolute w-8 h-8 rounded-full bg-cyan-400 opacity-50 blur-[2px]"
            />
            {/* 
        For a true "Gooey" effect, we would need an SVG filter applied to a container 
        of multiple particles. For performance on mobile, a simple trailing spring 
        glow is often more effective and less battery intensive.
      */}
            <style jsx global>{`
        /* Optional: Add custom cursor styles if needed */
      `}</style>
        </div>
    );
}
