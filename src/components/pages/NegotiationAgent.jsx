import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { fmtMoney } from '../../lib/actusEngine';
import {
    Zap,
    ShieldAlert,
    TrendingDown,
    ArrowRight,
    CheckCircle2,
    RefreshCcw,
    Save,
    Sparkles
} from 'lucide-react';

export function NegotiationAgent({ contractData, riskData }) {
    const [isGenerating, setIsGenerating] = useState(false);
    const [suggestions, setSuggestions] = useState(null);

    const generateSuggestions = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setSuggestions([
                { id: 1, field: 'Interest Rate', current: `${contractData.interestRate}%`, suggested: '8.5%', impact: '-12% Risk', type: 'Profitability' },
                { id: 2, field: 'Loan Tenure', current: '5 Years', suggested: '3.5 Years', impact: '-22% Default Prob', type: 'Safety' },
                { id: 3, field: 'Collateral Requirement', current: 'Property', suggested: 'Property + Liquid Assets', impact: '+35% Recovery', type: 'Stability' },
                { id: 4, field: 'Repayment Schedule', current: 'Monthly', suggested: 'Quarterly with Balloon', impact: '+15% Cash Stability', type: 'Structure' }
            ]);
            setIsGenerating(false);
        }, 1500);
    };

    return (
        <div className="flex flex-col gap-8">
            {/* Page Header */}
            <div>
                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--accent-soft-blue)]/50 border border-[var(--accent-primary)]/10 text-[var(--accent-primary)] font-sans text-[9px] tracking-[0.2em] uppercase mb-4 font-black rounded-full"
                >
                    <Sparkles size={12} className="text-[var(--accent-royal)]" />
                    Intelligence Module 02
                </motion.div>
                <h1 className="text-4xl font-black mb-3 uppercase tracking-tight text-[var(--text-primary)]">AI Negotiation Agent</h1>
                <p className="text-[var(--text-secondary)] text-lg max-w-3xl font-medium leading-relaxed">
                    Automated contract term optimization. Analyze structural weaknesses and generate AI-driven recommendations to improve credit safety, profitability, and institutional stability.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Current Risk Summary */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                    <Card className="border-t-4 border-t-[var(--accent-danger)] flex flex-col gap-6 h-full">
                        <div className="font-sans text-[11px] tracking-[0.2em] uppercase text-[var(--accent-danger)] font-black flex items-center justify-between">
                            Risk Baseline
                            <ShieldAlert size={14} />
                        </div>

                        <div className="space-y-6">
                            <SmallStat label="Current Risk Category" value={riskData?.riskCategory || 'HIGH RISK'} color="text-[var(--accent-danger)]" />
                            <SmallStat label="Default Probability" value={`${(riskData?.defaultProb || 15.4).toFixed(1)}%`} />
                            <SmallStat label="Expected Loss" value={fmtMoney(contractData.loanAmount * 0.12)} />
                        </div>

                        <div className="mt-4 p-4 bg-red-50/50 rounded-lg border border-red-100 italic text-[11px] text-red-700 leading-relaxed font-bold">
                            "Principal driver of risk is the extended tenure relative to the volatile sector exposure."
                        </div>

                        <Button
                            variant="accent"
                            className="w-full mt-auto py-5 bg-[var(--accent-primary)] shadow-lg shadow-blue-900/10"
                            onClick={generateSuggestions}
                            disabled={isGenerating}
                        >
                            {isGenerating ? (
                                <RefreshCcw size={14} className="animate-spin mr-2" />
                            ) : (
                                <Zap size={14} className="mr-2" />
                            )}
                            {suggestions ? 'Regenerate terms' : 'Analyze & Optimize'}
                        </Button>
                    </Card>
                </div>

                {/* AI Suggestions & Comparison */}
                <div className="lg:col-span-3 flex flex-col gap-8">
                    {!suggestions && !isGenerating ? (
                        <div className="flex-1 min-h-[400px] border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center p-10 bg-white/30">
                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                                <Sparkles size={32} className="text-slate-300" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-400 uppercase tracking-widest mb-2">Ready for Intelligence Audit</h3>
                            <p className="text-slate-400 max-w-sm text-sm font-bold">Click 'Analyze & Optimize' to initiate the AI negotiation logic based on current ACTUS risk benchmarks.</p>
                        </div>
                    ) : (
                        <AnimatePresence>
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex flex-col gap-8"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Card className="border-l-4 border-l-[var(--accent-royal)]">
                                        <div className="font-sans text-[11px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-6 font-black">Strategic Suggestions</div>
                                        <div className="space-y-4">
                                            {suggestions?.map((item) => (
                                                <motion.div
                                                    key={item.id}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    className="flex items-center justify-between p-3 bg-slate-50/80 rounded-lg border border-slate-100 group hover:border-[var(--accent-royal)] transition-colors cursor-default"
                                                >
                                                    <div>
                                                        <div className="text-[10px] font-black uppercase text-[var(--text-dim)]">{item.field}</div>
                                                        <div className="text-sm font-bold text-[var(--text-primary)]">{item.suggested}</div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-[9px] font-black uppercase text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{item.impact}</div>
                                                        <div className="text-[9px] font-bold text-slate-400 mt-1">{item.type}</div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </Card>

                                    <Card className="border-l-4 border-l-emerald-500">
                                        <div className="font-sans text-[11px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-6 font-black">Projected Outcome Improvement</div>
                                        <div className="flex flex-col h-[70%] justify-center gap-8">
                                            <OutcomeMetric label="Risk Index" before="72/100" after="45/100" improvement="-37%" />
                                            <OutcomeMetric label="Expected Return" before="8.4%" after="11.2%" improvement="+2.8%" />
                                            <OutcomeMetric label="Collateral Coverage" before="1.2x" after="1.8x" improvement="+0.6x" />
                                        </div>
                                    </Card>
                                </div>

                                <div className="flex justify-between items-center bg-[var(--bg-surface)] p-6 rounded-2xl border border-[var(--border-light)] shadow-sm">
                                    <div className="flex items-center gap-4">
                                        <CheckCircle2 className="text-emerald-500" size={24} />
                                        <div>
                                            <div className="text-xs font-black uppercase tracking-tight text-[var(--text-primary)]">Optimize & Save terms</div>
                                            <div className="text-[10px] text-[var(--text-dim)] font-bold">Suggestions are based on institutional credit risk thresholds.</div>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <Button variant="secondary" className="text-[10px] py-3 px-6 h-auto">
                                            Discard Draft
                                        </Button>
                                        <Button variant="accent" className="text-[10px] py-3 px-6 h-auto">
                                            <CheckCircle2 size={14} className="mr-2" /> Apply Suggested Terms
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    )}
                </div>
            </div>
        </div>
    );
}

function SmallStat({ label, value, color }) {
    return (
        <div>
            <div className="text-[10px] font-black uppercase tracking-widest text-[var(--text-dim)] mb-1">{label}</div>
            <div className={`text-xl font-black ${color || 'text-[var(--text-primary)]'} uppercase tracking-tight`}>{value}</div>
        </div>
    );
}

function OutcomeMetric({ label, before, after, improvement }) {
    return (
        <div className="flex items-center justify-between">
            <div className="flex-1">
                <div className="text-[10px] font-black uppercase text-slate-400 mb-1">{label}</div>
                <div className="flex items-center gap-3">
                    <span className="text-lg font-black text-slate-300 line-through decoration-slate-400/30">{before}</span>
                    <ArrowRight size={14} className="text-slate-300" />
                    <span className="text-lg font-black text-[var(--text-primary)]">{after}</span>
                </div>
            </div>
            <div className="text-right">
                <div className="text-sm font-black text-emerald-500">{improvement}</div>
            </div>
        </div>
    );
}
