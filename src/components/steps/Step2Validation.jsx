import React, { useState, useEffect } from 'react';
import { Card } from '../ui/Card';
import { motion } from 'framer-motion';

export function Step2Validation({ contractData, onProceed, onEdit }) {
    const [isScanning, setIsScanning] = useState(true);

    useEffect(() => {
        // Simulate AI scanning
        const timer = setTimeout(() => setIsScanning(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    // Mock validation logic based on input
    const score = contractData.creditScore >= 700 ? 92 : contractData.creditScore >= 600 ? 84 : 65;
    const status = score >= 90 ? 'Valid Contract' : score >= 80 ? 'Warnings Detected' : 'Validation Errors';
    const statusColor = score >= 90 ? 'text-[var(--accent-success)]' : score >= 80 ? 'text-[var(--accent-warn)]' : 'text-[var(--accent-danger)]';
    const bgGlow = score >= 90 ? 'bg-[var(--accent-success)]' : score >= 80 ? 'bg-[var(--accent-warn)]' : 'bg-[var(--accent-danger)]';

    if (isScanning) {
        return (
            <Card className="flex flex-col items-center justify-center min-h-[400px] gap-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[var(--bg-main)]/80 backdrop-blur-sm z-0"></div>
                <div className="relative z-10 flex flex-col items-center">
                    <div className="w-64 h-1 bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)] bg-[length:200%_100%] animate-shimmer rounded-full mb-6"></div>
                    <div className="font-mono text-sm text-[var(--text-primary)] tracking-widest animate-pulse text-center">
                        <div className="mb-2 text-[var(--accent-secondary)]">AI CONTRACT VALIDATION IN PROGRESS</div>
                        <div className="text-[10px] text-[var(--text-dim)]">Checking logical consistency, financial accuracy, and risk clauses...</div>
                    </div>
                </div>
            </Card>
        );
    }

    return (
        <Card className="flex flex-col gap-8 relative">
            {/* Header Section */}
            <div>
                <div className="font-mono text-xs tracking-widest uppercase text-[var(--accent-primary)] mb-2">Step 02 — Contract Validation</div>
                <h2 className="text-3xl font-bold mb-2">AI Contract Validation</h2>
                <p className="text-[var(--text-dim)] text-sm mb-2">AI and rule-based checks verify the completeness, consistency, and reliability of the uploaded financial contract before ACTUS conversion.</p>
            </div>

            {/* Top Row: Status & Score */}
            <div className={`glass-panel border-white/30 p-8 rounded relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6 shadow-md`}>
                <div className={`absolute top-0 left-0 w-1 h-full ${bgGlow}`}></div>

                <div>
                    <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--text-dim)] mb-2 font-bold">Official Validation Status</div>
                    <div className={`font-sans text-3xl font-black mb-2 uppercase tracking-tight ${statusColor}`}>{status}</div>
                    <div className="text-sm text-[var(--text-secondary)] font-medium max-w-md">
                        {score >= 90 ? 'Contract successfully parsed and validated. No major issues found.' :
                            score >= 80 ? 'Contract successfully parsed. Minor warnings detected.' :
                                'Critical inconsistencies found. Review required before conversion.'}
                    </div>
                </div>

                <div className="text-center md:text-right border-t md:border-t-0 md:border-l border-[var(--border-light)] pt-6 md:pt-0 md:pl-8">
                    <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--text-dim)] mb-2 font-bold">Compliance Score</div>
                    <div className="text-5xl font-black text-[var(--text-primary)] tracking-tighter">{score}<span className="text-lg text-[var(--text-dim)] font-normal">/100</span></div>
                </div>
            </div>

            {/* Extracted Overview & Logical Checks Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* 1. Extracted Contract Overview */}
                <div className="glass-panel border-white/20 rounded p-6 shadow-sm">
                    <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-5 pb-3 border-b border-[var(--border-light)] font-bold">Standard Parameters</div>
                    <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-sm">
                        <OverviewItem label="Principal Amount" value={`$${contractData.loanAmount.toLocaleString()}`} />
                        <OverviewItem label="Interest Rate" value={`${contractData.interestRate}%`} />
                        <OverviewItem label="Loan Tenure" value="5 Years" />
                        <OverviewItem label="Credit Rating" value={contractData.creditScore} />
                        <OverviewItem label="Payment Frequency" value={contractData.payFreq.replace('P', '').replace('L0', '')} />
                        <OverviewItem label="Maturity Date" value={contractData.maturityDate} />
                        <OverviewItem label="Collateral Type" value={contractData.collateralType} />
                        <OverviewItem label="Contract Type" value={contractData.loanType} />
                    </div>
                </div>

                {/* 5. Logical Consistency Checks */}
                <div className="glass-panel border-white/20 rounded p-6 shadow-sm">
                    <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-5 pb-3 border-b border-[var(--border-light)] font-bold">Logical Consistency</div>
                    <div className="flex flex-col gap-3">
                        <CheckRow label="Tenure vs Maturity Match" status="pass" />
                        <CheckRow label="Interest Rate Tolerance" status={contractData.interestRate > 15 ? "warning" : "pass"} />
                        <CheckRow label="Repayment Cycle Integrity" status="pass" />
                        <CheckRow label="Minimum Principal Threshold" status={contractData.loanAmount < 5000 ? "fail" : "pass"} />
                        <CheckRow label="Field Presence Validation" status={contractData.payFreq ? "pass" : "fail"} />
                    </div>
                </div>

            </div>

            {/* 4. Detected Issues Panel */}
            {score < 100 && (
                <div className="glass-panel border-white/20 rounded p-6 shadow-sm">
                    <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--accent-danger)] mb-5 pb-3 border-b border-[var(--border-light)] font-bold">Detected Compliance Issues</div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm border-collapse">
                            <thead>
                                <tr className="text-[var(--text-dim)] font-sans text-[9px] uppercase tracking-[0.2em] border-b border-[var(--border-light)] font-bold">
                                    <th className="pb-3 pr-4">Issue Type</th>
                                    <th className="pb-3 pr-4">Data Field</th>
                                    <th className="pb-3 pr-4">Analytical Description</th>
                                    <th className="pb-3">Impact</th>
                                </tr>
                            </thead>
                            <motion.tbody
                                initial="hidden"
                                animate="visible"
                                variants={{
                                    visible: { transition: { staggerChildren: 0.1 } }
                                }}
                                className="divide-y divide-[var(--border-light)]"
                            >
                                {contractData.collateralType === 'None' && (
                                    <IssueRow type="Missing Field" field="Collateral Value" desc="No collateral specified for loan backing." severity="Critical" />
                                )}
                                {contractData.interestRate > 10 && (
                                    <IssueRow type="Data Flag" field="Interest Rate" desc="Rate is higher than standard market variance (10%)." severity="Warning" />
                                )}
                                {contractData.creditScore < 600 && (
                                    <IssueRow type="Risk Indicator" field="Borrower Credit" desc="Credit score implies extremely high default risk." severity="Critical" />
                                )}
                                <IssueRow type="Ambiguous Clause" field="Late Fee Policy" desc="Grace period for late payments is not explicitly stated." severity="Minor" />
                            </motion.tbody>
                        </table>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 6. Ambiguous Clause Detection */}
                <div className="glass-panel border-white/20 rounded p-6 shadow-sm">
                    <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--accent-warn)] mb-5 font-bold pb-3 border-b border-[var(--border-light)]">Ambiguity Detection</div>
                    <div className="bg-slate-50 p-4 rounded text-sm text-[var(--text-secondary)] font-mono mb-3 border-l-2 border-[var(--accent-warn)] italic">
                        "The lender may revise interest rates as needed based on market conditions."
                    </div>
                    <div className="text-xs text-[var(--accent-warn)] font-bold uppercase tracking-wide">
                        <span className="text-[var(--text-primary)]">Analytical Issue:</span> Revision conditions lack specific benchmark indexing.
                    </div>
                </div>

                {/* 7. Risky Term Alerts */}
                <div className="glass-panel border-white/20 rounded p-6 shadow-sm">
                    <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-5 font-bold pb-3 border-b border-[var(--border-light)]">Technical Alerts</div>
                    <ul className="list-disc pl-5 text-sm text-[var(--text-secondary)] space-y-2">
                        {contractData.creditScore < 650 && <li>Sub-standard credit rating ({contractData.creditScore}).</li>}
                        {contractData.collateralType === 'None' && <li>High-value unsecured exposure.</li>}
                        {contractData.loanAmount > 100000 && <li>Exposure exceeds SME standard deviation.</li>}
                        <li>Open-ended interest revision clause.</li>
                    </ul>
                </div>
            </div>

            {/* 8. Recommendations */}
            <div className="glass-panel border-white/20 rounded p-6 shadow-sm">
                <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--accent-success)] mb-5 font-bold uppercase tracking-widest">Standards Alignment Recommendations</div>
                <div className="flex flex-wrap gap-3">
                    <RecoBadge text="Benchmark interest clause indexing" />
                    {contractData.collateralType === 'None' && <RecoBadge text="Require collateralized backing" />}
                    <RecoBadge text="Specify grace period parameters" />
                </div>
            </div>

            {/* 9. Bottom Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 border-t border-[var(--border-light)] pt-8">
                <div className="flex gap-6">
                    <button onClick={onEdit} className="text-[var(--accent-primary)] hover:underline font-bold text-[10px] uppercase tracking-widest transition-colors">
                        ← Return to Input
                    </button>
                    <button className="text-[var(--text-dim)] hover:text-[var(--accent-secondary)] font-bold text-[10px] uppercase tracking-widest transition-colors">
                        Re-scan Document
                    </button>
                </div>

                <div className="flex gap-4 items-center">
                    <button className="text-[var(--accent-primary)] font-bold text-[10px] uppercase tracking-widest border border-[var(--border-strong)] px-6 py-3 rounded hover:bg-slate-50 transition-colors shadow-sm">
                        Export Report PDF
                    </button>
                    <button onClick={onProceed} className="bg-[var(--accent-primary)] text-white font-bold text-[10px] uppercase tracking-[0.1em] px-8 py-3 rounded hover:bg-[var(--accent-primary-alt)] transition-colors shadow-md">
                        Proceed to Conversion →
                    </button>
                </div>
            </div>

        </Card>
    );
}

// Subcomponents for cleaner code
function OverviewItem({ label, value }) {
    return (
        <div>
            <div className="text-[10px] uppercase font-mono text-[var(--text-dim)] tracking-wider mb-1">{label}</div>
            <div className="text-[var(--text-primary)] font-medium truncate group-hover:text-[var(--accent-primary)] transition-colors">{value}</div>
        </div>
    );
}

function CheckRow({ label, status }) {
    const isPass = status === 'pass';
    const isWarn = status === 'warning';

    return (
        <motion.div
            whileHover={{ x: 10, backgroundColor: "rgba(197, 160, 89, 0.05)" }}
            className="flex justify-between items-center py-1.5 border-b border-[var(--border-light)] last:border-0 transition-colors cursor-default px-2 -mx-2"
        >
            <span className="text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">{label}</span>
            <span className={`font-mono text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest 
                ${isPass ? 'bg-[var(--accent-success)]/10 text-[var(--accent-success)]'
                    : isWarn ? 'bg-[var(--accent-warn)]/10 text-[var(--accent-warn)]'
                        : 'bg-[var(--accent-danger)]/10 text-[var(--accent-danger)]'}`}>
                {status}
            </span>
        </motion.div>
    );
}

function IssueRow({ type, field, desc, severity }) {
    const isHigh = severity === 'Critical' || severity === 'High';
    return (
        <motion.tr
            variants={{
                hidden: { opacity: 0, x: -10 },
                visible: { opacity: 1, x: 0 }
            }}
            whileHover={{ backgroundColor: "rgba(197, 160, 89, 0.05)", x: 5 }}
            className="border-t border-[var(--border-light)] transition-colors cursor-default"
        >
            <td className="py-3 pr-4 font-mono text-[11px] text-[var(--text-secondary)] whitespace-nowrap">{type}</td>
            <td className="py-3 pr-4 text-[var(--text-primary)] font-medium whitespace-nowrap group-hover:text-[var(--accent-primary)] transition-colors">{field}</td>
            <td className="py-3 pr-4 text-[var(--text-dim)]">{desc}</td>
            <td className="py-3">
                <span className={`font-mono text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest whitespace-nowrap
                    ${isHigh ? 'bg-[var(--accent-danger)]/10 text-[var(--accent-danger)]' :
                        'bg-[var(--accent-warn)]/10 text-[var(--accent-warn)]'}`}>
                    {severity}
                </span>
            </td>
        </motion.tr>
    );
}

function RecoBadge({ text }) {
    return (
        <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-[var(--bg-main)] border border-[var(--border-light)] text-[var(--text-secondary)] text-xs px-4 py-2 rounded-full cursor-default hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
        >
            + {text}
        </motion.span>
    );
}
