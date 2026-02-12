"use client";

import { useState, useEffect } from 'react';
import { Activity, Database, Users, TrendingUp } from 'lucide-react';

export default function LiveStatsWidget() {
    // 1. 실시간 데이터 상태 관리 (실제 API 연결 시 이 부분이 데이터 소스가 됨)
    const [stats, setStats] = useState({
        teerValue: 1024,
        ipValue: 4250000,
        iptHolders: 124,
        accuracy: 98.2
    });

    useEffect(() => {
        // 2. 'Live Sensing' 느낌을 주기 위한 미세 변동 시뮬레이션
        const interval = setInterval(() => {
            setStats(prev => ({
                teerValue: prev.teerValue + (Math.random() > 0.5 ? 1 : -1),
                ipValue: prev.ipValue + Math.floor(Math.random() * 100),
                iptHolders: prev.iptHolders + (Math.random() > 0.9 ? 1 : 0),
                accuracy: 98 + (Math.random() - 0.5) * 0.1
            }));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem]">
            {/* Bio-Metric: TEER Value [cite: 78, 83, 86] */}
            <StatCard
                label="TEER Resistance"
                value={`${stats.teerValue} Ω·cm²`}
                icon={<Activity className="text-cyan-400" size={16} />}
                sub="Medive™ Real-time"
            />

            {/* DeSci: IP Value [cite: 10, 15, 85] */}
            <StatCard
                label="Total IP Value"
                value={`$${(stats.ipValue / 1000000).toFixed(2)}M`}
                icon={<TrendingUp className="text-emerald-400" size={16} />}
                sub="#AG-REV-001 Asset"
            />

            {/* Community: IPT Holders [cite: 85, 87] */}
            <StatCard
                label="Fractional Owners"
                value={stats.iptHolders}
                icon={<Users className="text-blue-400" size={16} />}
                sub="DeSci Governance"
            />

            {/* Accuracy: Research Milestones [cite: 10, 83] */}
            <StatCard
                label="Model Fidelity"
                value={`${stats.accuracy.toFixed(1)}%`}
                icon={<Database className="text-purple-400" size={16} />}
                sub="Milestone Q3 2026"
            />
        </div>
    );
}

function StatCard({ label, value, icon, sub }: { label: string, value: any, icon: any, sub: string }) {
    return (
        <div className="flex flex-col p-4 rounded-3xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-colors">
            <div className="flex items-center gap-2 mb-2">
                {icon}
                <span className="text-[10px] text-gray-500 uppercase tracking-tighter">{label}</span>
            </div>
            <div className="text-xl font-bold font-mono text-white mb-1">
                {value}
            </div>
            <div className="text-[9px] text-cyan-500/70 font-medium">{sub}</div>
        </div>
    );
}
