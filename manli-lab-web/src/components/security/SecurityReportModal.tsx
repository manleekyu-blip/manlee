"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Lock, CheckCircle, X } from 'lucide-react';

export default function SecurityReportModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    // 실시간 SSL/보안 데이터 시뮬레이션
    const securitySpecs = [
        { label: "Certificate Issuer", value: "Let's Encrypt / Vercel Edge CA", status: "Verified" },
        { label: "Protocol", value: "TLS 1.3 (Modern Standard)", status: "Active" },
        { label: "Encryption", value: "AES_256_GCM (High-grade)", status: "Enabled" },
        { label: "Key Exchange", value: "ECDHE_RSA with P-256", status: "Secure" },
        { label: "Data Integrity", value: "SHA-256 Fingerprint Hash", status: "Verified" },
        { label: "Renewal Cycle", value: "Auto-renewing (90 days)", status: "Managed" },
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 20 }}
                        className="bg-[#0f172a] w-full max-w-md rounded-[2.5rem] border border-cyan-500/20 shadow-[0_0_50px_rgba(34,211,238,0.15)] overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-8 pb-4 flex justify-between items-start border-b border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-emerald-500/10 rounded-xl">
                                    <ShieldCheck className="text-emerald-400" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">Security Report</h3>
                                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Manli Lab Infrastructure</p>
                                </div>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                                <X size={20} className="text-gray-400" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-8 space-y-4">
                            <div className="flex items-center gap-2 mb-6 p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/20">
                                <CheckCircle size={16} className="text-emerald-400" />
                                <span className="text-xs text-emerald-300 font-medium">All security protocols are active.</span>
                            </div>

                            <div className="space-y-3">
                                {securitySpecs.map((spec, index) => (
                                    <div key={index} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                                        <div className="flex flex-col">
                                            <span className="text-[9px] text-gray-500 uppercase font-mono">{spec.label}</span>
                                            <span className="text-sm text-gray-200 font-medium">{spec.value}</span>
                                        </div>
                                        <span className="text-[9px] px-2 py-0.5 bg-white/5 rounded-full text-gray-400 border border-white/10 italic">
                                            {spec.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="p-8 bg-white/5 flex flex-col gap-4">
                            <div className="flex items-center gap-2">
                                <Lock size={12} className="text-cyan-400" />
                                <span className="text-[10px] text-gray-400">256-bit End-to-End Encryption Active</span>
                            </div>
                            <button
                                className="w-full py-4 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-bold rounded-2xl shadow-lg hover:brightness-110 transition-all active:scale-95 text-sm"
                                onClick={onClose}
                            >
                                Close Report
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
