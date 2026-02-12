"use client";

import React, { useState } from 'react';
import { ExternalLink, ShieldCheck, Database, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// 가상의 트랜잭션 해시 생성 함수
const generateHash = (id: string) => `0x${Buffer.from(id + "MANLI").toString('hex').slice(0, 40)}...`;

interface IPNFTCardProps {
    id: string;
    title: string;
    abstract?: string;
    onViewExplorer?: () => void;
}

export default function IPNFTCard({ id, title, abstract, onViewExplorer }: IPNFTCardProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const txHash = generateHash(id);

    const handleOpenExplorer = () => {
        if (onViewExplorer) {
            onViewExplorer();
        } else {
            setIsModalOpen(true);
        }
    }

    return (
        <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] backdrop-blur-xl relative overflow-hidden group">
            {/* 배경 장식: 블록체인 노드 느낌 [cite: 8] */}
            <div className="absolute -right-10 -top-10 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                <Cpu size={150} />
            </div>

            <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded w-fit mb-2">
                        {id} (Verified)
                    </span>
                    <h3 className="text-2xl font-bold text-white leading-tight">{title}</h3>
                </div>
                <ShieldCheck className="text-emerald-400 shrink-0 ml-4" />
            </div>

            <p className="text-sm text-gray-400 mb-6 line-clamp-2 relative z-10">
                {abstract || "Plant-based cyclic peptide demonstrating 42% increased cellular reprogramming efficiency via enhanced stability against proteolysis."}
            </p>

            {/* View on Explorer 링크 섹션  */}
            <div className="pt-4 border-t border-white/5 flex flex-col gap-3 relative z-10">
                <button
                    onClick={handleOpenExplorer}
                    className="flex items-center gap-2 text-xs text-gray-400 hover:text-cyan-400 transition-colors w-fit"
                >
                    <ExternalLink size={14} />
                    <span>View on Explorer: <span className="font-mono text-[9px]">{txHash}</span></span>
                </button>

                <button className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-cyan-900/20 active:scale-95 transition-transform">
                    View Data Proof
                </button>
            </div>

            {/* Explorer Modal Overlay (Only used if onViewExplorer is NOT provided) */}
            <AnimatePresence>
                {isModalOpen && !onViewExplorer && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-[#161b22] w-full max-w-lg p-8 rounded-3xl border border-white/10 shadow-2xl relative"
                        >
                            <h4 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                                <Database className="text-cyan-400" /> On-chain Provenance
                            </h4>
                            <div className="space-y-4 font-mono text-xs text-gray-300">
                                <DataRow label="Transaction Hash" value={txHash} />
                                <DataRow label="Status" value="Confirmed (Success)" color="text-emerald-400" />
                                <DataRow label="Block Number" value="19283746" />
                                <DataRow label="Minted To" value="0xManliLab...7E2a" />
                                <DataRow label="IP Rights" value="Cyclic Peptide $C_n H_m N_o O_p$" />
                                <div className="p-4 bg-black/40 rounded-xl mt-4">
                                    <p className="text-gray-500 mb-2 uppercase text-[9px]">Data Integrity Hash (SHA-256)</p>
                                    <p className="text-cyan-400 break-all text-[10px]">e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="w-full mt-8 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors text-white"
                            >
                                Close Explorer
                            </button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

function DataRow({ label, value, color = "text-white" }: any) {
    return (
        <div className="flex justify-between border-b border-white/5 pb-2">
            <span className="text-gray-500 uppercase text-[9px]">{label}</span>
            <span className={`${color} break-all text-right ml-4`}>{value}</span>
        </div>
    );
}
