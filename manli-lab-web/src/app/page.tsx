"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, MessageSquare } from 'lucide-react';
import MobileOptimizedGenesis from '@/components/genesis/MobileOptimizedGenesis';
import LiveStatsWidget from '@/components/dashboard/LiveStatsWidget';
import IPNFTCard from '@/components/desci/IPNFTCard';
import SafetyBadge from '@/components/security/SafetyBadge';
import SecurityReportModal from '@/components/security/SecurityReportModal';
import IntelligenceHub from '@/components/integrated/IntelligenceHub';

export default function ManliLabMobile() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);

  useEffect(() => {
    // 5초 후 로딩 종료 및 페이지 리빌
    const timer = setTimeout(() => setIsLoading(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-[#0b0e14] min-h-screen text-white font-sans overflow-x-hidden selection:bg-cyan-500/30">

      {/* Security Report Modal */}
      <SecurityReportModal
        isOpen={isSecurityModalOpen}
        onClose={() => setIsSecurityModalOpen(false)}
      />

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loader"
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 bg-black"
          >
            <MobileOptimizedGenesis />
          </motion.div>
        ) : (
          <motion.main
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative pb-24"
          >
            {/* Header */}
            <nav className="p-6 flex justify-between items-center sticky top-0 bg-[#0b0e14]/80 backdrop-blur-md z-40 border-b border-white/5">
              <span className="font-bold tracking-tighter text-xl text-cyan-400">MANLI LAB</span>
              <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <Menu className="text-white" />
              </button>
            </nav>

            {/* Hero Section */}
            <header className="px-6 pt-10 pb-12">
              <Badge>Architect of Thought</Badge>
              <h1 className="text-5xl font-extrabold mt-6 leading-[1.1] tracking-tight">
                From Lab to <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
                  Liquid Asset
                </span>
              </h1>
              <p className="text-gray-400 mt-6 text-lg leading-relaxed max-w-xl">
                Combining <strong>BBB Models</strong> and <strong>Anti-Aging Tech</strong> into verifiable IP-NFTs.
              </p>
            </header>

            {/* Dashboard Section */}
            <section className="px-6 space-y-8">

              {/* 1. Live Stats Widget */}
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-[2.6rem] blur opacity-20 animate-pulse"></div>
                <LiveStatsWidget />
              </div>

              {/* 2. Intelligence Hub (New Integrated Component) */}
              <IntelligenceHub />


              {/* 3. DeSci IP-NFT Card */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold px-2 border-l-4 border-cyan-500">Active Research Assets</h2>
                <IPNFTCard
                  id="#AG-REV-001"
                  title="Plant-based Cyclic Peptide"
                  abstract="Plant-based cyclic peptide demonstrating 42% increased cellular reprogramming efficiency via enhanced stability against proteolysis."
                  onViewExplorer={() => setIsSecurityModalOpen(true)} // Opens Security Report as a demo
                />
              </div>

              {/* 4. Safety Badge */}
              <SafetyBadge status="SSL_PROTECTED" infrastructure="Vercel_Edge" />

            </section>

            {/* AI Research Navigator Placeholder */}
            <motion.div
              whileTap={{ scale: 0.9 }}
              className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.4)] z-40 cursor-pointer hover:shadow-[0_0_50px_rgba(34,211,238,0.6)] transition-shadow"
            >
              <MessageSquare className="text-white" />
            </motion.div>

          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block text-[10px] uppercase tracking-[0.2em] border border-cyan-500/50 text-cyan-400 px-3 py-1.5 rounded-full bg-cyan-950/30 font-semibold mb-2">
      {children}
    </span>
  );
}
