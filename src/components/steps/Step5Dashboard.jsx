import React from 'react';
import { Card } from '../ui/Card';
import { simpleHash, fmtMoney } from '../../lib/actusEngine';
import { motion } from 'framer-motion';

export function Step5Dashboard({ contractData, actusJSON, riskData, cashflows, resetAll }) {
    if (!riskData || !contractData || !actusJSON) return null;

    const totalInterest = cashflows.reduce((s, c) => s + c.interest, 0);
    const totalPaid = cashflows.reduce((s, c) => s + c.total, 0);
    const firstPayment = cashflows[0]?.total || 0;

    return (
        <Card className="flex flex-col gap-6">
            <div>
                <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-2 font-bold">Consolidated Dashboard — Step 06</div>
                <h2 className="text-3xl font-black mb-2 uppercase tracking-tight text-[var(--accent-primary)]">Contract Intelligence Report</h2>
                <p className="text-[var(--text-secondary)] text-sm mb-6 border-l-2 border-[var(--border-strong)] pl-6">Final technical analysis incorporating ACTUS algorithmic results and AI-driven risk indicators. This report is ready for institutional decision-making.</p>
            </div>

            {/* Header / Summary Banner */}
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-[var(--accent-primary)] text-white p-8 rounded border-l-4 border-[var(--accent-royal)] mb-2 relative overflow-hidden shadow-lg"
            >
                <div className="flex flex-col md:flex-row justify-between items-start gap-4 relative z-10">
                    <div>
                        <div className="font-sans text-[10px] text-white/70 tracking-[0.2em] uppercase mb-2 font-black">Official Issuance Report</div>
                        <div className="font-sans text-4xl font-black mb-2 text-white uppercase tracking-tighter">{contractData.borrowerName}</div>
                        <div className="font-sans text-[11px] text-white/80 font-bold uppercase tracking-widest">{actusJSON.contractID} · {contractData.loanType} · {contractData.currency}</div>
                    </div>
                    <div className="text-right border-l border-white/20 pl-8 hidden md:block">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                            className="font-sans text-[56px] font-black leading-none text-[var(--accent-royal)] tracking-tighter"
                        >
                            {riskData.score}
                        </motion.div>
                        <div className="font-sans text-[10px] text-white/80 tracking-[0.2em] uppercase mt-1 font-black">INDEX SCORE</div>
                    </div>
                </div>
            </motion.div>

            {/* Key Metrics Grid */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                    visible: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } }
                }}
                className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-2"
            >
                <DashboardStat label="Face Value" value={`$${contractData.loanAmount.toLocaleString()}`} />
                <DashboardStat label="Nominal Rate" value={`${contractData.interestRate}% p.a.`} />
                <DashboardStat label="Contract Type" value={contractData.loanType} />
                <DashboardStat label="Total Liability" value={`$${Math.round(totalPaid).toLocaleString()}`} />
                <DashboardStat label="Interest Expense" value={`$${Math.round(totalInterest).toLocaleString()}`} />
                <DashboardStat label="Installment" value={fmtMoney(firstPayment)} />
                <DashboardStat label="Default Risk" value={`${riskData.defaultProb}%`} />
                <DashboardStat label="Expected Loss" value={`$${riskData.expectedLoss.toLocaleString()}`} />
                <DashboardStat label="LTV Metric" value={`${(riskData.ltv * 100).toFixed(1)}%`} />
            </motion.div>

            {/* Hash & Final Summary */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="glass-panel border-[var(--accent-royal)]/20 p-6 shadow-sm bg-white/10 backdrop-blur-md"
            >
                <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--accent-royal)] mb-3 font-black border-b border-[var(--accent-royal)]/20 pb-2">Technical Verification</div>
                <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed mb-6 font-medium">
                    The ACTUS engine has computed all deterministic events. The resulting contract signature (SHA256) ensures immutability of these projected cash flows across the pipeline. This document complies with standard financial reporting requirements.
                </p>
                <div className="bg-slate-900/80 backdrop-blur-sm border-l-4 border-[var(--accent-royal)] p-4 font-mono text-[11px] text-emerald-400 break-all rounded shadow-inner">
                    <span className="text-slate-500 mr-2 uppercase font-bold text-[9px] tracking-widest">Digital Signature:</span>
                    {simpleHash(JSON.stringify(actusJSON))}
                </div>
            </motion.div>

            {/* Actions */}
            <div className="mt-8 flex flex-col sm:flex-row gap-6 justify-between items-center border-t border-[var(--border-light)] pt-8">
                <button
                    onClick={resetAll}
                    className="font-sans text-[10px] font-black uppercase tracking-[0.2em] text-[var(--accent-primary)] hover:underline transition-all"
                >
                    + Initiatate New Analysis
                </button>
                <div className="flex gap-4">
                    <motion.button
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => window.print()}
                        className="bg-white border border-[var(--border-strong)] text-[var(--accent-primary)] font-black text-[10px] uppercase tracking-[0.15em] px-8 py-3 rounded hover:bg-slate-50 transition-all shadow-sm"
                    >
                        Print Full Report
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05, y: -2, backgroundColor: "var(--accent-primary-alt)" }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-[var(--accent-primary)] text-white font-black text-[10px] uppercase tracking-[0.15em] px-8 py-3 rounded transition-all shadow-md"
                    >
                        Finalize & Archive
                    </motion.button>
                </div>
            </div>
        </Card >
    );
}

function DashboardStat({ label, value }) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 }
            }}
            whileHover={{
                scale: 1.02,
                y: -3,
                borderColor: "rgba(197, 160, 89, 0.3)",
                boxShadow: "0 8px 16px -4px rgba(0, 0, 0, 0.06)"
            }}
            className="glass-panel border-white/25 p-5 shadow-sm cursor-default"
        >
            <div className="font-sans text-[9px] font-black uppercase tracking-[0.2em] text-[var(--accent-primary)] mb-2">{label}</div>
            <div className="font-sans text-xl font-black text-[var(--text-primary)] tracking-tighter uppercase">{value}</div>
        </motion.div>
    );
}
