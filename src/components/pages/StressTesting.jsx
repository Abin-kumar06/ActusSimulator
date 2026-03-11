import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { fmtMoney } from '../../lib/actusEngine';
import {
    TrendingUp,
    AlertTriangle,
    ChevronRight,
    Activity,
    Save,
    Play,
    Zap,
    ArrowRightLeft,
    Download
} from 'lucide-react';

export function StressTesting({ contractData, riskData, cashflows }) {
    const [scenarios, setScenarios] = useState({
        interestRate: 2, // Percentage increase
        creditScore: -50, // Point drop
        inflation: 3.5, // Percentage
        defaultMonth: 12,
        recoveryRate: 40,
        collateralValue: -10
    });

    const isCalculated = riskData && cashflows.length > 0;

    // Mock stressed calculations based on inputs
    const stressFactor = (Math.abs(scenarios.interestRate) + Math.abs(scenarios.creditScore / 50) + Math.abs(scenarios.collateralValue / 10)) / 10;
    const stressedDefaultProb = isCalculated ? Math.min(100, (riskData.defaultProb || 15) * (1 + stressFactor)) : 0;
    const stressedExpectedLoss = isCalculated ? (contractData.loanAmount * (stressedDefaultProb / 100) * (1 - scenarios.recoveryRate / 100)) : 0;

    const InputControl = ({ label, value, unit, onChange, min, max }) => (
        <div className="space-y-2">
            <div className="flex justify-between items-center">
                <label className="text-[10px] font-black uppercase tracking-tight text-[var(--text-secondary)]">{label}</label>
                <span className="text-[10px] font-mono font-bold text-[var(--accent-primary)] bg-slate-100 px-1.5 py-0.5 rounded">
                    {value > 0 ? '+' : ''}{value}{unit}
                </span>
            </div>
            <input
                type="range"
                min={min}
                max={max}
                step="0.1"
                value={value}
                onChange={(e) => onChange(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[var(--accent-primary)]"
            />
        </div>
    );

    return (
        <div className="flex flex-col gap-8">
            {/* Page Header */}
            <div>
                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--accent-soft-blue)]/50 border border-[var(--accent-primary)]/10 text-[var(--accent-primary)] font-sans text-[9px] tracking-[0.2em] uppercase mb-4 font-black rounded-full"
                >
                    <Activity size={12} />
                    Intelligence Module 01
                </motion.div>
                <h1 className="text-4xl font-black mb-3 uppercase tracking-tight text-[var(--text-primary)]">Scenario Stress Testing</h1>
                <p className="text-[var(--text-secondary)] text-lg max-w-3xl font-medium leading-relaxed">
                    Simulate user-defined economic shocks and evaluate their effect on financial contracts, cashflows, and risk exposure using the ACTUS stochastic engine.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Scenario Input Panel */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                    <Card className="h-full border-l-4 border-l-[var(--accent-primary)]">
                        <div className="font-sans text-[11px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-6 font-black flex items-center justify-between">
                            Shock Parameters
                            <Zap size={14} className="text-[var(--accent-royal)]" />
                        </div>

                        <div className="space-y-6">
                            <InputControl
                                label="Interest Rate Shift"
                                value={scenarios.interestRate}
                                unit="%"
                                min={-5} max={10}
                                onChange={(val) => setScenarios(s => ({ ...s, interestRate: val }))}
                            />
                            <InputControl
                                label="Credit Score Adjustment"
                                value={scenarios.creditScore}
                                unit="pts"
                                min={-200} max={100}
                                onChange={(val) => setScenarios(s => ({ ...s, creditScore: val }))}
                            />
                            <InputControl
                                label="Inflation Forecast"
                                value={scenarios.inflation}
                                unit="%"
                                min={0} max={15}
                                onChange={(val) => setScenarios(s => ({ ...s, inflation: val }))}
                            />
                            <InputControl
                                label="Recovery Rate"
                                value={scenarios.recoveryRate}
                                unit="%"
                                min={0} max={100}
                                onChange={(val) => setScenarios(s => ({ ...s, recoveryRate: val }))}
                            />
                            <InputControl
                                label="Collateral Valuation"
                                value={scenarios.collateralValue}
                                unit="%"
                                min={-50} max={20}
                                onChange={(val) => setScenarios(s => ({ ...s, collateralValue: val }))}
                            />
                        </div>

                        <div className="mt-10 pt-6 border-t border-slate-100 grid grid-cols-2 gap-3">
                            <Button variant="accent" className="w-full text-[10px] py-4">
                                <Play size={14} className="mr-2" /> Run Analysis
                            </Button>
                            <Button variant="secondary" className="w-full text-[10px] py-4 bg-slate-50">
                                <Save size={14} className="mr-2" /> Save Set
                            </Button>
                        </div>
                    </Card>
                </div>

                {/* Analysis Section */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    {/* Summary Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <StressStat
                            label="Default Probability"
                            baseline={isCalculated ? (riskData.defaultProb || 15).toFixed(1) : '--'}
                            stressed={stressedDefaultProb.toFixed(1)}
                            unit="%"
                            increasingBad={true}
                        />
                        <StressStat
                            label="Expected Loss"
                            baseline={isCalculated ? fmtMoney(contractData.loanAmount * (riskData.defaultProb / 100) * 0.6) : '--'}
                            stressed={fmtMoney(stressedExpectedLoss)}
                            unit=""
                            increasingBad={true}
                        />
                        <StressStat
                            label="Liquidity Stability"
                            baseline="Stable"
                            stressed={stressFactor > 0.5 ? 'Critical' : 'Moderate'}
                            unit=""
                            increasingBad={true}
                            isText={true}
                        />
                    </div>

                    {/* Chart Placeholder */}
                    <Card className="flex-1 min-h-[300px] flex flex-col">
                        <div className="font-sans text-[11px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-6 font-black flex items-center gap-2">
                            <Activity size={14} />
                            Projected Cashflow Delta (Baseline vs Stressed)
                        </div>
                        <div className="flex-1 bg-slate-50/50 rounded-lg border border-dashed border-slate-200 flex flex-col items-center justify-center relative overflow-hidden group">
                            {/* Visual Mock of Comparison */}
                            <div className="w-full px-10 h-40 flex items-end gap-2">
                                {[...Array(20)].map((_, i) => {
                                    const h1 = 30 + Math.random() * 40;
                                    const h2 = h1 * (1 - stressFactor * (i / 20));
                                    return (
                                        <div key={i} className="flex-1 flex flex-col gap-0.5 items-center">
                                            <div className="w-full bg-[var(--accent-primary)]/20 rounded-t-sm" style={{ height: `${h1}%` }}></div>
                                            <div className="w-full bg-[var(--accent-danger)]/60 rounded-t-sm" style={{ height: `${h2}%` }}></div>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="mt-8 flex gap-6 text-[10px] font-black uppercase tracking-widest text-[var(--text-dim)]">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-[var(--accent-primary)]/20 rounded-sm"></div> Baseline Inflow
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-[var(--accent-danger)]/60 rounded-sm"></div> Stressed Inflow
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end gap-3">
                            <Button variant="secondary" className="text-[10px] py-3 h-auto px-4 border-slate-200">
                                <ArrowRightLeft size={14} className="mr-2" /> Compare Cycles
                            </Button>
                            <Button variant="secondary" className="text-[10px] py-3 h-auto px-4 border-slate-200">
                                <Download size={14} className="mr-2" /> Export PDF
                            </Button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}

function StressStat({ label, baseline, stressed, unit, increasingBad, isText }) {
    const parseVal = (val) => {
        if (typeof val !== 'string') return val;
        return parseFloat(val.replace(/[$,]/g, ''));
    };

    const bNum = parseVal(baseline);
    const sNum = parseVal(stressed);

    const isWorse = isText ? stressed === 'Critical' : (sNum > bNum);
    const delta = (isText || isNaN(bNum) || isNaN(sNum) || bNum === 0) ? null : (((sNum - bNum) / bNum) * 100).toFixed(1);

    return (
        <motion.div
            whileHover={{ y: -4, borderColor: "rgba(197, 160, 89, 0.3)" }}
            className="glass-panel border-white/40 p-5 shadow-sm space-y-3 cursor-default"
        >
            <div className="text-[9px] font-black uppercase tracking-[0.2em] text-[var(--text-dim)]">{label}</div>

            <div className="flex items-baseline justify-between gap-2">
                <div className="text-xl font-black text-[var(--text-primary)] leading-none">{stressed}{unit}</div>
                {!isText && delta !== "NaN" && (
                    <div className={`text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center ${isWorse ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                        {isWorse ? '↑' : '↓'} {Math.abs(delta)}%
                    </div>
                )}
            </div>

            <div className="pt-3 border-t border-slate-100/50 flex flex-col gap-1">
                <div className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Baseline Position</div>
                <div className="text-[11px] font-mono font-bold text-slate-500">{baseline}{unit}</div>
            </div>
        </motion.div>
    );
}
