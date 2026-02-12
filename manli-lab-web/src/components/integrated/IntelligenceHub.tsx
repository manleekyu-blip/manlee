"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';
import { ShieldCheck, TrendingUp, Bot } from 'lucide-react';

export default function IntelligenceHub() {
    const [data, setData] = useState<{ teer: number, iptValue: number }[]>([]);
    const [aiMessage, setAiMessage] = useState("Analyzing Research Data...");

    useEffect(() => {
        const interval = setInterval(() => {
            const newTeer = 980 + Math.random() * 50;
            const newIptValue = 4.2 + (newTeer > 1000 ? 0.05 : -0.01); // 수치 안정성에 따른 가치 변동

            setData(prev => [...prev.slice(-10), { teer: newTeer, iptValue: newIptValue }]);

            // AI Navigator 실시간 분석 피드백 [cite: 28, 57]
            if (newTeer > 1010) {
                setAiMessage("Medive™ BBB model is forming optimal barrier function. Asset value increasing.");
            } else {
                setAiMessage("Monitoring barrier integrity fluctuations. Analyzing kinetic data.");
            }
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="p-6 bg-black/40 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] space-y-6">
            {/* 1. 실시간 데이터 & IPT 가치 상단 바 */}
            <div className="flex justify-between items-center px-2">
                <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Live Sensing</span>
                </div>
                <div className="flex items-center gap-2">
                    <TrendingUp size={14} className="text-emerald-400" />
                    <span className="text-sm font-bold text-white">IPT: ${(data[data.length - 1]?.iptValue || 4.2).toFixed(2)}M</span>
                </div>
            </div>

            {/* 2. 통합 리서치 그래프 [cite: 83, 85] */}
            <div className="h-48 w-full bg-white/5 rounded-3xl p-4">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <YAxis hide domain={[950, 1050]} />
                        <Line type="monotone" dataKey="teer" stroke="#22d3ee" strokeWidth={3} dot={false} isAnimationActive={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* 3. AI Navigator 브리핑 섹션 [cite: 53, 58] */}
            <div className="p-5 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex gap-4 items-start">
                <div className="p-2 bg-cyan-500/20 rounded-xl">
                    <Bot className="text-cyan-400" size={20} />
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-cyan-500/70 font-bold uppercase">AI Architect Briefing</span>
                    <p className="text-sm text-gray-200 leading-relaxed">{aiMessage}</p>
                </div>
            </div>

            <button className="w-full py-4 bg-white/5 border border-white/10 text-xs text-gray-400 rounded-2xl hover:bg-white/10 transition-all">
                View Full On-chain Report
            </button>
        </section>
    );
}
