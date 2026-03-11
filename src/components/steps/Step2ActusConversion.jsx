import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { monthsBetween } from '../../lib/actusEngine';

export function Step2ActusConversion({ contractData, actusJSON }) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate loading time
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1200);
        return () => clearTimeout(timer);
    }, []);

    const months = monthsBetween(contractData.startDate, contractData.maturityDate);
    const years = (months / 12).toFixed(1);

    return (
        <Card className="flex flex-col gap-6 relative overflow-hidden">
            {/* Loading Overlay */}
            {loading && (
                <div className="absolute inset-0 bg-[var(--bg-main)]/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
                    <div className="w-64 h-1 bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)] bg-[length:200%_100%] animate-shimmer rounded-full mb-4"></div>
                    <div className="font-mono text-xs text-[var(--accent-secondary)] tracking-widest animate-pulse">
                        ⟳ Converting contract to ACTUS format...
                    </div>
                </div>
            )}

            <div>
                <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-2 font-bold">Standardized Model — Step 03</div>
                <h2 className="text-3xl font-black mb-2 uppercase tracking-tight text-[var(--accent-primary)]">ACTUS Contract Conversion</h2>
                <p className="text-[var(--text-secondary)] text-sm mb-6 border-l-2 border-[var(--border-strong)] pl-6">The legal contract logic has been mapped to the Algorithmic Contract Types Unified Standards. This machine-executable format enables deterministic simulation across any financial system.</p>
            </div>

            <div className="bg-white border border-[var(--border-strong)] p-6 rounded shadow-sm">
                <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--text-dim)] mb-4 font-bold">Technical Specification (JSON)</div>
                <pre className="bg-slate-900 text-emerald-400 font-mono text-[11px] p-6 rounded overflow-x-auto max-h-[320px] overflow-y-auto custom-scrollbar border border-slate-800 shadow-inner">
                    {JSON.stringify(actusJSON, null, 2)}
                </pre>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                <StatBox label="Contract Class" value={actusJSON.contractType || '—'} />
                <StatBox label="Face Value" value={`$${contractData.loanAmount?.toLocaleString() || '—'}`} />
                <StatBox label="Nominal Rate" value={`${contractData.interestRate}%`} />
                <StatBox label="Life Tenure" value={`${years}Y`} />
            </div>
        </Card>
    );
}

function StatBox({ label, value }) {
    return (
        <motion.div
            whileHover={{ scale: 1.02, y: -3, borderColor: "rgba(197, 160, 89, 0.3)" }}
            className="bg-white border border-[var(--border-strong)] p-5 rounded shadow-sm cursor-default"
        >
            <div className="font-sans text-[9px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-2 font-black">{label}</div>
            <div className={`font-sans text-2xl font-black tracking-tighter text-[var(--text-primary)]`}>{value}</div>
        </motion.div>
    );
}
