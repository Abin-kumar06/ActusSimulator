import React from 'react';
import { Card } from '../ui/Card';
import { motion } from 'framer-motion';

export function Step4RiskAnalysis({ contractData, riskData, cashflows }) {
    if (!riskData || !contractData || cashflows.length === 0) return null;

    const cs = contractData.creditScore;
    const ltv = contractData.loanAmount / contractData.collateralValue;
    const rate = contractData.interestRate;
    const defaults = contractData.prevDefaults;
    const totalInterest = cashflows.reduce((s, c) => s + c.interest, 0);

    const factors = [
        { name: 'Credit Score', value: Math.min(100, cs / 9), good: cs >= 670 },
        { name: 'Collateral Coverage', value: Math.min(100, (1 / ltv) * 70), good: ltv <= 0.8 },
        { name: 'Payment History', value: defaults === 0 ? 90 : defaults === 1 ? 50 : 20, good: defaults === 0 },
        { name: 'Interest Rate Risk', value: Math.max(10, 100 - (rate * 5)), good: rate < 8 },
        { name: 'Sector Risk', value: contractData.sector === 'Information Technology' ? 85 : contractData.sector === 'Agriculture' ? 40 : 60, good: true }
    ];

    let recoHTML = '';
    if (riskData.score >= 75) {
        recoHTML = `<span class="text-[var(--accent-success)] font-semibold">✓ APPROVE</span> — This contract presents acceptable risk. The borrower's credit profile is strong, collateral coverage is adequate, and projected cash flows are stable. Recommend approval with standard terms.`;
    } else if (riskData.score >= 50) {
        recoHTML = `<span class="text-[var(--accent-warn)] font-semibold">⚠ CONDITIONAL APPROVAL</span> — Risk is moderate. Consider: (1) Increase collateral requirement to reduce LTV below 70%, (2) Add a loan protection clause, (3) Monthly monitoring of borrower financials for first 12 months.`;
    } else {
        recoHTML = `<span class="text-[var(--accent-danger)] font-semibold">✗ RENEGOTIATE</span> — High risk detected. Suggested changes: (1) Increase interest rate by 1.5–2% to compensate for risk, (2) Reduce tenure by 2 years, (3) Require additional collateral, (4) Add co-borrower requirement. Expected loss of $${riskData.expectedLoss.toLocaleString()} if default occurs.`;
    }

    // Determine the border color for the cards based on score
    const getBorderColor = () => {
        if (riskData.score >= 75) return 'border-[var(--accent-success)]';
        if (riskData.score >= 50) return 'border-[var(--accent-warn)]';
        return 'border-[var(--accent-danger)]';
    };

    return (
        <Card className="flex flex-col gap-6">
            <div>
                <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-2 font-bold">Risk Assessment — Step 05</div>
                <h2 className="text-3xl font-black mb-2 uppercase tracking-tight text-[var(--accent-primary)]">AI Predictive Analysis</h2>
                <p className="text-[var(--text-secondary)] text-sm mb-6 border-l-2 border-[var(--border-strong)] pl-6">Deep learning models have evaluated the contract against historical default patterns, sector volatility, and macroeconomic indicators.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-2">
                {/* Risk Score */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className={`bg-white border-l-4 border-y border-r border-[var(--border-strong)] p-6 rounded-r rounded-l-sm shadow-sm ${getBorderColor()}`}
                >
                    <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--text-dim)] mb-6 font-bold">Aggregate Risk Index</div>
                    <div className="flex items-center gap-6">
                        <div className="text-center">
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 0.5 }}
                                className="font-sans text-6xl font-black leading-none tracking-tighter"
                                style={{ color: riskData.color }}
                            >
                                {riskData.score}
                            </motion.div>
                            <div className="font-sans text-[9px] font-black tracking-[0.2em] text-[var(--text-dim)] mt-2">TECHNICAL SCORE</div>
                        </div>
                        <div>
                            <div className="text-lg font-black uppercase tracking-tight mb-1" style={{ color: riskData.color }}>{riskData.category}</div>
                            <div className="text-xs text-[var(--text-secondary)] font-medium leading-relaxed">
                                {riskData.score >= 75 ? 'Meets all institutional credit criteria.' : riskData.score >= 50 ? 'Moderate variance detected.' : 'High variance. Immediate review required.'}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* KPI Table */}
                <div className="glass-panel border-white/20 p-6 shadow-sm">
                    <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-4 font-bold">Key Risk Metrics</div>
                    <div className="flex flex-col gap-3">
                        <IndicatorRow label="Default Probability" val={`${riskData.defaultProb}%`} bad={riskData.defaultProb > 40} warn={riskData.defaultProb > 20} />
                        <IndicatorRow label="Expected Exposure" val={`$${riskData.expectedLoss.toLocaleString()}`} color="text-[var(--text-primary)]" />
                        <IndicatorRow label="LTV Ratio" val={`${(ltv * 100).toFixed(1)}%`} bad={ltv > 0.85} />
                        <IndicatorRow label="Credit Rating" val={cs} bad={cs < 600} warn={cs >= 600 && cs < 700} />
                        <IndicatorRow label="Cumulative Interest" val={`$${Math.round(totalInterest).toLocaleString()}`} color="text-[var(--text-primary)]" />
                        <IndicatorRow label="Legacy Defaults" val={defaults} bad={defaults > 0} />
                    </div>
                </div>
            </div>

            {/* Risk Factor Breakdown Bars */}
            <div className="glass-panel border-white/30 p-6 shadow-md">
                <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-6 font-bold">Statistical Breakdown</div>
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        visible: { transition: { staggerChildren: 0.1 } }
                    }}
                    className="flex flex-col gap-5"
                >
                    {factors.map((f, i) => (
                        <motion.div
                            key={i}
                            variants={{
                                hidden: { opacity: 0, x: -10 },
                                visible: { opacity: 1, x: 0 }
                            }}
                            whileHover={{ scale: 1.02, x: 5 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                            className="group/bar cursor-default"
                        >
                            <div className="flex justify-between mb-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)]">{f.name}</span>
                                <span className={`font-mono text-[11px] font-bold ${f.good ? 'text-[var(--accent-success)]' : 'text-[var(--accent-danger)]'}`}>{Math.round(f.value)}/100</span>
                            </div>
                            <div className="h-1.5 bg-slate-100 rounded-sm overflow-hidden border border-slate-200">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${f.value}%` }}
                                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 + (i * 0.1) }}
                                    className={`h-full ${f.good ? 'bg-[var(--accent-success)]' : 'bg-[var(--accent-danger)]'}`}
                                />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* AI Recommendation */}
            <div className={`glass-panel border-white/40 p-6 relative overflow-hidden shadow-lg`}>
                <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: riskData.color }}></div>
                <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--text-dim)] mb-4 font-bold">Compliance Recommendation</div>
                <div className="text-sm leading-relaxed text-[var(--text-secondary)] font-medium" dangerouslySetInnerHTML={{ __html: recoHTML }} />
            </div>
        </Card>
    );
}

function IndicatorRow({ label, val, bad, warn, color }) {
    let finalColor = color || (bad ? 'text-[var(--accent-danger)]' : warn ? 'text-[var(--accent-warn)]' : 'text-[var(--accent-success)]');

    return (
        <motion.div
            whileHover={{ x: 10, backgroundColor: "rgba(197, 160, 89, 0.05)" }}
            className="flex justify-between items-center py-2 border-b border-slate-100 last:border-0 transition-colors px-2 -mx-2 cursor-default"
        >
            <span className="text-[11px] font-bold uppercase tracking-tight text-[var(--text-dim)]">{label}</span>
            <span className={`font-mono text-[11px] font-bold ${finalColor}`}>{val}</span>
        </motion.div>
    );
}
