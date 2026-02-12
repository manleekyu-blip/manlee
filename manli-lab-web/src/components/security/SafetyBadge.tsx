"use client";

import React from 'react';
import { ShieldCheck, Lock, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

interface SafetyBadgeProps {
    status?: string;
    infrastructure?: string;
}

export default function SafetyBadge({ status, infrastructure }: SafetyBadgeProps) {
    return (
        <div className="flex flex-col gap-4 py-8 border-t border-white/5">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest text-center mb-2">
                Infrastructure Security
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
                {/* Vercel SSL 인증 배지 */}
                <TrustIndicator
                    icon={<Lock className="text-emerald-400" size={16} />}
                    label="SSL/TLS Secured"
                    description={infrastructure || "Encrypted via Vercel Edge"}
                    status="Active"
                />

                {/* 데이터 무결성 배지 */}
                <TrustIndicator
                    icon={<ShieldCheck className="text-cyan-400" size={16} />}
                    label="Data Integrity"
                    description="On-chain Verified Assets"
                    status={status === "SSL_PROTECTED" ? "Protected" : "Verified"}
                />

                {/* 글로벌 인프라 배지 */}
                <TrustIndicator
                    icon={<Globe className="text-blue-400" size={16} />}
                    label="Global Network"
                    description="Multi-region Availability"
                    status="Optimized"
                />
            </div>
        </div>
    );
}

function TrustIndicator({ icon, label, description, status }: any) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md min-w-[200px]"
        >
            <div className="p-2 bg-white/5 rounded-xl">
                {icon}
            </div>
            <div className="flex flex-col">
                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">{label}</span>
                    <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <span className="text-[9px] text-gray-500">{description}</span>
            </div>
        </motion.div>
    );
}
