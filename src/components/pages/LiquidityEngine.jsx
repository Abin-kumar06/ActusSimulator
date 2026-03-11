import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { fmtMoney } from '../../lib/actusEngine';
import {
    BarChart3,
    TrendingUp,
    AlertCircle,
    Download,
    Search,
    Calendar,
    ArrowUpRight,
    ArrowDownRight,
    FileSpreadsheet
} from 'lucide-react';

export function LiquidityEngine({ cashflows }) {
    // Generate aggregate quarters from cashflows
    const hasData = cashflows && cashflows.length > 0;

    // Mock Aggregation
    const quarters = [
        { id: 'Q1-24', inflow: 12500, outflow: 4500, net: 8000, risk: 'Low' },
        { id: 'Q2-24', inflow: 11200, outflow: 5200, net: 6000, risk: 'Low' },
        { id: 'Q3-24', inflow: 9800, outflow: 8500, net: 1300, risk: 'Moderate' },
        { id: 'Q4-24', inflow: 10500, outflow: 12000, net: -1500, risk: 'High' },
        { id: 'Q1-25', inflow: 14200, outflow: 3800, net: 10400, risk: 'Low' }
    ];

    const totalInflow = quarters.reduce((s, q) => s + q.inflow, 0);
    const totalOutflow = quarters.reduce((s, q) => s + q.outflow, 0);

    return (
        <div className="flex flex-col gap-8">
            {/* Page Header */}
            <div>
                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--accent-soft-blue)]/50 border border-[var(--accent-primary)]/10 text-[var(--accent-primary)] font-sans text-[9px] tracking-[0.2em] uppercase mb-4 font-black rounded-full"
                >
                    <BarChart3 size={12} className="text-[var(--accent-secondary)]" />
                    Intelligence Module 03
                </motion.div>
                <h1 className="text-4xl font-black mb-3 uppercase tracking-tight text-[var(--text-primary)]">Liquidity Forecasting Engine</h1>
                <p className="text-[var(--text-secondary)] text-lg max-w-3xl font-medium leading-relaxed">
                    Aggregate portfolio cashflows to forecast future liquidity gaps. Detect structural shortages and support institutional reserve planning using ACTUS deterministic simulations.
                </p>
            </div>

            {/* Portfolio Overview Cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <OverviewCard label="Total Inflow" value={fmtMoney(totalInflow)} icon={ArrowUpRight} trend="+12.4%" color="text-emerald-600" />
                <OverviewCard label="Projected Outflow" value={fmtMoney(totalOutflow)} icon={ArrowDownRight} trend="+5.2%" color="text-red-500" />
                <OverviewCard label="Net Position" value={fmtMoney(totalInflow - totalOutflow)} icon={TrendingUp} trend="+8.1%" />
                <OverviewCard label="Reserve Req." value={fmtMoney(totalOutflow * 0.15)} icon={AlertCircle} trend="Stable" isNeutral={true} />
                <OverviewCard label="Stability Index" value="84/100" icon={Calendar} trend="+2pts" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Timeline Chart */}
                <Card className="lg:col-span-2 flex flex-col border-l-4 border-l-[var(--accent-secondary)]">
                    <div className="font-sans text-[11px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-8 font-black flex items-center justify-between">
                        12-Month Liquidity Forecast
                        <div className="flex gap-2">
                            <div className="flex items-center gap-1.5 text-[9px] text-[var(--text-dim)] mr-2">
                                <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)]"></span> Net Liquidity
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 min-h-[300px] flex items-end gap-3 px-4 pb-4 border-b border-l border-slate-100">
                        {quarters.map((q, i) => {
                            const maxVal = 15000;
                            const h1 = (q.inflow / maxVal) * 100;
                            const h2 = (q.outflow / maxVal) * 100;
                            const netH = Math.abs((q.net / maxVal) * 100);
                            const isNeg = q.net < 0;

                            return (
                                <div key={i} className="flex-1 flex flex-col items-center gap-1 group relative">
                                    <div className="flex items-end gap-1 w-full h-40">
                                        <div
                                            className="w-full bg-emerald-100/50 rounded-t-sm transition-all group-hover:bg-emerald-200/50"
                                            style={{ height: `${h1}%` }}
                                        ></div>
                                        <div
                                            className="w-full bg-red-100/50 rounded-t-sm transition-all group-hover:bg-red-200/50"
                                            style={{ height: `${h2}%` }}
                                        ></div>
                                    </div>
                                    <div className="w-full h-0.5 bg-slate-200 my-1"></div>
                                    {/* Net Line Component */}
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: `${netH}%` }}
                                        className={`w-1 rounded-sm ${isNeg ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.4)]' : 'bg-[var(--accent-primary)]'}`}
                                    ></motion.div>
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 mt-2">{q.id}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-6 flex justify-between items-center bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                        <div className="flex gap-4">
                            <LegendItem color="bg-emerald-500/30" label="Inflow" />
                            <LegendItem color="bg-red-500/30" label="Outflow" />
                            <LegendItem color="bg-[var(--accent-primary)]" label="Net Position" />
                        </div>
                        <Button variant="secondary" className="text-[10px] py-2.5 px-4 h-auto border-slate-200">
                            Adjust Parameters
                        </Button>
                    </div>
                </Card>

                {/* Risk Detection & Actions */}
                <div className="flex flex-col gap-6">
                    <Card className="flex flex-col gap-6">
                        <div className="font-sans text-[11px] tracking-[0.2em] uppercase text-[var(--accent-primary)] font-black flex items-center justify-between">
                            Risk Detection
                            <AlertCircle size={14} className="text-[var(--accent-warn)]" />
                        </div>

                        <div className="space-y-4">
                            <RiskAlert
                                title="Projected Gap in Q4-24"
                                desc="- $1,500 deficit due to overlapping maturity outflows."
                                severity="High"
                            />
                            <RiskAlert
                                title="Reserve Margin Compression"
                                desc="Capital buffers nearing regulatory minimum in Q3-24."
                                severity="Moderate"
                            />
                        </div>

                        <div className="mt-auto space-y-3">
                            <Button variant="accent" className="w-full py-4 text-[10px]">
                                <FileSpreadsheet size={14} className="mr-2" /> Send Regulatory Report
                            </Button>
                            <Button variant="secondary" className="w-full py-4 text-[10px] bg-slate-50">
                                <Download size={14} className="mr-2" /> Export Aggregation
                            </Button>
                        </div>
                    </Card>

                    <Card className="bg-slate-900 border-slate-800 flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                                <TrendingUp size={18} className="text-emerald-500" />
                            </div>
                            <div>
                                <div className="text-[9px] font-black uppercase text-emerald-500 tracking-widest">Stability Status</div>
                                <div className="text-sm font-bold text-white">Institutional-Grade</div>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}

function OverviewCard({ label, value, icon: Icon, trend, color, isNeutral }) {
    return (
        <motion.div
            whileHover={{ y: -4 }}
            className="glass-panel border-white/40 p-5 shadow-sm space-y-2 cursor-default"
        >
            <div className="flex justify-between items-start">
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[var(--text-dim)]">{label}</span>
                <Icon size={14} className={color || 'text-[var(--accent-primary)]'} />
            </div>
            <div className="text-xl font-black text-[var(--text-primary)] tracking-tight">{value}</div>
            <div className={`text-[10px] font-bold ${isNeutral ? 'text-slate-400' : (trend.includes('+') ? 'text-emerald-600' : 'text-red-500')}`}>
                {trend} <span className="text-[8px] uppercase tracking-normal text-slate-300 ml-1">vs LQA</span>
            </div>
        </motion.div>
    );
}

function RiskAlert({ title, desc, severity }) {
    const isHigh = severity === 'High';
    return (
        <div className={`p-4 rounded-xl border ${isHigh ? 'bg-red-50/50 border-red-100' : 'bg-amber-50/50 border-amber-100'}`}>
            <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase text-[var(--text-primary)]">{title}</span>
                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${isHigh ? 'bg-red-500 text-white' : 'bg-amber-500 text-white'}`}>
                    {severity}
                </span>
            </div>
            <p className="text-[10px] font-bold text-slate-500 leading-relaxed">{desc}</p>
        </div>
    );
}

function LegendItem({ color, label }) {
    return (
        <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${color}`}></span>
            <span className="text-[10px] font-black uppercase text-[var(--text-dim)]">{label}</span>
        </div>
    );
}
