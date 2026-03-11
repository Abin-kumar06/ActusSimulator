import React from 'react';
import { Card } from '../ui/Card';
import { fmtMoney } from '../../lib/actusEngine';
import { motion } from 'framer-motion';

export function Step3Simulation({ cashflows }) {
    if (!cashflows || cashflows.length === 0) return null;

    const totalInterest = cashflows.reduce((s, c) => s + c.interest, 0);
    const totalPaid = cashflows.reduce((s, c) => s + c.total, 0);
    const firstPayment = cashflows[0]?.total || 0;

    // Bar chart prep
    const maxVal = Math.max(...cashflows.map(c => c.total));
    const step = Math.max(1, Math.floor(cashflows.length / 60));
    const sampleCashflows = cashflows.filter((_, i) => i % step === 0);

    // Table display logic
    const displayCashflows = cashflows.length > 28
        ? [...cashflows.slice(0, 24), { separator: true }, ...cashflows.slice(-3)]
        : cashflows;

    return (
        <Card className="flex flex-col gap-6">
            <div>
                <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-2 font-bold">Standard Simulation — Step 04</div>
                <h2 className="text-3xl font-black mb-2 uppercase tracking-tight text-[var(--accent-primary)]">Projected Cash Flows</h2>
                <p className="text-[var(--text-secondary)] text-sm mb-6 border-l-2 border-[var(--border-strong)] pl-6">Deterministic cash flow projection based on the ACTUS algorithmic engine. This represents the expected payment schedule under normal economic conditions.</p>
            </div>

            {/* Stats Row */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                    visible: { transition: { staggerChildren: 0.1 } }
                }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
                <StatBox label="Aggregate Total" value={fmtMoney(totalPaid)} />
                <StatBox label="Total Interest" value={fmtMoney(totalInterest)} />
                <StatBox label="Installment Value" value={fmtMoney(firstPayment)} />
                <StatBox label="Term Count" value={`${cashflows.length} Periods`} />
            </motion.div>

            {/* Bar Chart */}
            <div className="glass-panel border-white/30 p-6 shadow-md">
                <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-6 font-bold">Payment Distribution Timeline</div>
                <div className="flex items-end gap-1 h-36 border-b border-l border-[var(--border-strong)] pl-2 pb-1 mb-6">
                    {sampleCashflows.map((c, i) => {
                        const h = Math.round((c.total / maxVal) * 100);
                        const bgClass = c.type === 'MD'
                            ? 'bg-[var(--accent-success)]'
                            : (c.principal > c.interest ? 'bg-[var(--accent-primary)]' : 'bg-[var(--accent-secondary)]');

                        return (
                            <motion.div
                                key={i}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: `${h}%`, opacity: 0.8 }}
                                transition={{ duration: 0.5, delay: i * 0.02 }}
                                className={`flex-1 min-h-[4px] rounded-t-sm hover:opacity-100 transition-opacity cursor-crosshair ${bgClass}`}
                                title={`${c.date}: ${fmtMoney(c.total)}`}
                            />
                        );
                    })}
                </div>
                <div className="flex flex-wrap gap-6 text-[10px] font-bold uppercase tracking-wider text-[var(--text-dim)]">
                    <LegendItem color="bg-[var(--accent-secondary)]" label="Interest Component" />
                    <LegendItem color="bg-[var(--accent-primary)]" label="Principal Component" />
                    <LegendItem color="bg-[var(--accent-success)]" label="Final Maturity" />
                </div>
            </div>

            {/* Table */}
            <div className="glass-panel border-white/20 p-6 shadow-sm">
                <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-5 pb-3 border-b border-[var(--border-light)] font-bold">Amortization Schedule</div>
                <div className="overflow-x-auto custom-scrollbar pb-2">
                    <table className="w-full text-left border-collapse text-sm">
                        <thead>
                            <tr className="border-b border-[var(--border-strong)]">
                                <Th>#</Th>
                                <Th>Date</Th>
                                <Th>Event</Th>
                                <Th>Interest</Th>
                                <Th>Principal</Th>
                                <Th>Payment</Th>
                                <Th>Outstanding</Th>
                            </tr>
                        </thead>
                        <motion.tbody
                            initial="hidden"
                            animate="visible"
                            variants={{
                                visible: { transition: { staggerChildren: 0.05 } }
                            }}
                            className="divide-y divide-[var(--border-light)]"
                        >
                            {displayCashflows.map((c, i) => {
                                if (c.separator) {
                                    return (
                                        <tr key={`sep-${i}`}>
                                            <td colSpan="7" className="text-center text-[var(--text-dim)] font-bold text-[9px] py-4 bg-slate-50 uppercase tracking-widest">
                                                ··· {cashflows.length - 27} more payments ···
                                            </td>
                                        </tr>
                                    );
                                }
                                return (
                                    <motion.tr
                                        key={i}
                                        variants={{
                                            hidden: { opacity: 0, x: -5 },
                                            visible: { opacity: 1, x: 0 }
                                        }}
                                        whileHover={{ backgroundColor: "rgba(197, 160, 89, 0.03)", x: 3 }}
                                        className="transition-colors cursor-default"
                                    >
                                        <td className="py-3 px-3 font-mono text-[11px] text-[var(--text-dim)]">{c.period}</td>
                                        <td className="py-3 px-3 font-bold text-[11px] text-[var(--text-primary)] uppercase">{c.date}</td>
                                        <td className="py-3 px-3">
                                            <span className="font-bold text-[9px] uppercase tracking-widest text-[var(--accent-primary)]">{c.type}</span>
                                        </td>
                                        <td className="py-3 px-3 font-mono text-[11px] text-[var(--text-secondary)]">{fmtMoney(c.interest)}</td>
                                        <td className="py-3 px-3 font-mono text-[11px] text-[var(--text-secondary)]">{c.principal > 0 ? fmtMoney(c.principal) : '—'}</td>
                                        <td className="py-3 px-3 font-black text-[11px] text-[var(--accent-primary)]">{fmtMoney(c.total)}</td>
                                        <td className="py-3 px-3 font-mono text-[11px] text-[var(--text-dim)]">{fmtMoney(c.balance)}</td>
                                    </motion.tr>
                                );
                            })}
                        </motion.tbody>
                    </table>
                </div>
            </div>
        </Card>
    );
}

function StatBox({ label, value }) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, scale: 0.95 },
                visible: { opacity: 1, scale: 1 }
            }}
            whileHover={{
                scale: 1.02,
                y: -3,
                borderColor: "rgba(197, 160, 89, 0.3)",
                boxShadow: "0 8px 16px -4px rgba(0, 0, 0, 0.06)"
            }}
            className="glass-panel border-white/30 p-5 shadow-sm cursor-default"
        >
            <div className="font-sans text-[9px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-2 font-black">{label}</div>
            <div className={`font-sans text-2xl font-black tracking-tighter text-[var(--text-primary)]`}>{value}</div>
        </motion.div>
    );
}

function LegendItem({ color, label }) {
    return (
        <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-sm ${color}`}></span>
            <span>{label}</span>
        </div>
    );
}

function Th({ children }) {
    return <th className="font-sans text-[9px] tracking-[0.2em] uppercase text-[var(--text-dim)] py-3 px-3 font-black min-w-[100px]">{children}</th>;
}
