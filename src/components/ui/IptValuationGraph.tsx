"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const dataPoints = [
    { month: "Jan", value: 40 },
    { month: "Feb", value: 55 },
    { month: "Mar", value: 45 },
    { month: "Apr", value: 70 },
    { month: "May", value: 65 },
    { month: "Jun", value: 85 },
];

export default function IptValuationGraph() {
    const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

    // SVG dimensions
    const width = 350;
    const height = 200;
    const padding = 20;

    // Scaling logic
    const maxX = dataPoints.length - 1;
    const maxY = 100;

    const getX = (index: number) => padding + (index / maxX) * (width - 2 * padding);
    const getY = (value: number) => height - padding - (value / maxY) * (height - 2 * padding);

    const pathD = `M ${getX(0)},${getY(dataPoints[0].value)} ` +
        dataPoints.map((p, i) => {
            if (i === 0) return "";
            // Bezier curve for smooth graph
            const prev = dataPoints[i - 1];
            const cx1 = getX(i - 1) + (getX(i) - getX(i - 1)) / 2;
            const cy1 = getY(prev.value);
            const cx2 = cx1;
            const cy2 = getY(p.value);
            return `C ${cx1},${cy1} ${cx2},${cy2} ${getX(i)},${getY(p.value)}`;
        }).join(" ");

    return (
        <div className="w-full bg-zinc-900/50 rounded-xl p-4 border border-zinc-800">
            <div className="flex justify-between items-center mb-4">
                <h4 className="text-gray-300 font-semibold text-sm">IPT Valuation Trend</h4>
                <span className="text-cyan-400 font-mono text-xs">+112.5% YTD</span>
            </div>

            <div className="relative w-full aspect-[16/9] flex items-center justify-center">
                <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
                    {/* Grid lines */}
                    <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#333" strokeDasharray="4 4" />

                    {/* Graph Path */}
                    <motion.path
                        d={pathD}
                        fill="none"
                        stroke="#06b6d4"
                        strokeWidth="3"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                    />

                    {/* Touch Points (Larger Interaction Area) */}
                    {dataPoints.map((p, i) => (
                        <g key={i}>
                            {/* Visible small dot */}
                            <circle cx={getX(i)} cy={getY(p.value)} r="4" fill="#22d3ee" className="pointer-events-none" />

                            {/* Invisible large touch target */}
                            <rect
                                x={getX(i) - 15}
                                y={0}
                                width="30"
                                height={height}
                                fill="transparent"
                                onTouchStart={() => setHoveredPoint(i)}
                                onMouseEnter={() => setHoveredPoint(i)}
                                className="cursor-pointer"
                            />
                        </g>
                    ))}
                </svg>

                {/* Tooltip Overlay */}
                {hoveredPoint !== null && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute bg-zinc-800 border border-zinc-700 px-3 py-2 rounded-lg pointer-events-none shadow-xl z-20"
                        style={{
                            left: `${(hoveredPoint / maxX) * 80 + 10}%`,
                            top: "10%"
                        }}
                    >
                        <div className="text-xs text-gray-400">{dataPoints[hoveredPoint].month}</div>
                        <div className="text-lg font-bold text-white">${dataPoints[hoveredPoint].value}k</div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
