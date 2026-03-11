import React from 'react';
import { motion } from 'framer-motion';

export function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 h-16 bg-white/70 backdrop-blur-xl border-b border-[var(--accent-primary)]/10 z-50 px-6 md:px-10 flex items-center justify-between shadow-sm">
            {/* Logo Area */}
            <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded bg-[var(--accent-royal)] text-white font-bold text-lg shadow-sm">
                    A
                </div>
                <div className="font-sans text-lg font-black tracking-tighter text-[var(--accent-primary)] uppercase">
                    ACTUS<span className="text-[var(--accent-royal)] font-light px-1">|</span><span className="text-[var(--text-secondary)]">FinChain</span>
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-6">
                <div className="hidden sm:flex items-center gap-2 border border-[var(--accent-royal)]/20 bg-[var(--accent-soft-blue)] px-3 py-1.5 rounded shadow-sm">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
                    </span>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-[var(--text-secondary)]">System: Operational</span>
                </div>
                <div className="text-[10px] font-bold tracking-wider uppercase text-[var(--text-dim)] hidden md:block">
                    Official Standard v1.0
                </div>
            </div>
        </header>
    );
}
