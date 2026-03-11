import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';

export function Step1ContractInput() {
    return (
        <Card className="flex flex-col gap-6">
            <div>
                <div className="font-mono text-xs tracking-widest uppercase text-[var(--accent-primary)] mb-2">Step 01 — Contract Input</div>
                <h2 className="text-3xl font-bold mb-2">Upload Financial Contract</h2>
                <p className="text-[var(--text-dim)] text-sm mb-6">Upload a document for our Intelligent OCR to extract all relevant ACTUS parameters.</p>
            </div>

            <div className="glass-panel border-white/30 p-6 shadow-sm">
                <div className="font-mono text-[11px] tracking-widest uppercase text-[var(--accent-primary)] mb-4 font-black">Upload Contract Document</div>

                <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full h-64 border border-dashed border-[var(--border-strong)] hover:border-[var(--accent-royal)] hover:border-solid transition-all duration-300 bg-white/20 backdrop-blur-sm hover:bg-white/40 rounded flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer shadow-sm hover:shadow-lg"
                >

                    <motion.div
                        whileHover={{ rotate: 5, scale: 1.1 }}
                        className="w-16 h-16 rounded bg-white/80 backdrop-blur-md border border-[var(--border-light)] group-hover:border-[var(--accent-royal)] flex items-center justify-center mb-4 transition-all duration-300 relative z-10 shadow-sm"
                    >
                        <svg className="w-8 h-8 text-[var(--accent-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                        </svg>
                    </motion.div>
                    <div className="text-sm font-black text-[var(--text-primary)] uppercase tracking-tight mb-1 relative z-10 transition-colors group-hover:text-[var(--accent-primary)]">Select Contract File</div>
                    <div className="text-[10px] text-[var(--text-dim)] font-black uppercase tracking-widest relative z-10">PDF, DOCX, or JSON (MAX. 20MB)</div>

                    <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" accept=".pdf,.doc,.docx,.txt,.json" />
                </motion.div>
            </div>
        </Card>
    );
}
