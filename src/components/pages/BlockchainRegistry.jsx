import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import {
    ShieldCheck,
    Hash,
    Link as LinkIcon,
    Calendar,
    Search,
    FileCheck,
    Clock,
    History,
    Database,
    Zap,
    ExternalLink
} from 'lucide-react';

export function BlockchainRegistry({ contractData }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [isVerifying, setIsVerifying] = useState(false);

    const contracts = [
        { id: 'ACT-9921-01', type: 'ANN', hash: '0x7f2e...91b2', risk: 'Low', timestamp: '2024-03-10 14:22', status: 'Verified' },
        { id: 'ACT-9921-02', type: 'LAM', hash: '0x3a4b...d0e4', risk: 'Med', timestamp: '2024-03-11 09:12', status: 'Verified' },
        { id: 'ACT-9921-03', type: 'RPA', hash: '0x1c8f...a1c3', risk: 'High', timestamp: '2024-03-11 11:45', status: 'Pending' },
        { id: 'ACT-9921-04', type: 'ANN', hash: '0x9d4e...f2a9', risk: 'Low', timestamp: '2024-03-11 13:05', status: 'Verified' }
    ];

    const currentHash = '0x8b3f' + (contractData.borrowerID?.slice(-4) || '91a2') + 'e' + Date.now().toString().slice(-6);

    return (
        <div className="flex flex-col gap-8">
            {/* Page Header */}
            <div>
                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--accent-soft-blue)]/50 border border-[var(--accent-primary)]/10 text-[var(--accent-primary)] font-sans text-[10px] tracking-[0.2em] uppercase mb-4 font-black rounded-full"
                >
                    <ShieldCheck size={12} className="text-emerald-500" />
                    Compliance Module 04
                </motion.div>
                <h1 className="text-4xl font-black mb-3 uppercase tracking-tight text-[var(--text-primary)]">Blockchain Registry</h1>
                <p className="text-[var(--text-secondary)] text-lg max-w-3xl font-medium leading-relaxed">
                    Store and verify financial contract records on-chain with immutable audit trails. Track smart contract execution status and provide cryptographic proof of compliance for regulators.
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <MiniStat label="Registrations" value="1,284" icon={Database} />
                <MiniStat label="Verified Nodes" value="12" icon={LinkIcon} />
                <MiniStat label="Avg. Risk Score" value="34/100" icon={Zap} />
                <MiniStat label="Registry Status" value="Active" icon={ShieldCheck} isStatus={true} />
                <MiniStat label="Block Height" value="842,911" icon={Hash} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Registered Contracts Table */}
                <Card className="lg:col-span-2 border-t-4 border-t-emerald-500">
                    <div className="font-sans text-[11px] tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-6 font-black flex items-center justify-between">
                        On-Chain Registry Ledger
                        <span className="text-[9px] text-[var(--text-dim)] font-bold">Updated: Just Now</span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-100">
                                    <Th>Contract ID</Th>
                                    <Th>Hash (SHA-256)</Th>
                                    <Th>Risk</Th>
                                    <Th>Status</Th>
                                    <Th>Actions</Th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {contracts.map((c, i) => (
                                    <tr key={i} className="hover:bg-slate-50/50 transition-colors group cursor-default">
                                        <td className="py-4 font-black text-xs text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">{c.id}</td>
                                        <td className="py-4 font-mono text-[10px] text-slate-400">{c.hash}</td>
                                        <td className={`py-4 font-bold text-[10px] uppercase ${c.risk === 'High' ? 'text-red-500' : 'text-emerald-600'}`}>{c.risk}</td>
                                        <td className="py-4">
                                            <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${c.status === 'Verified' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                                                {c.status}
                                            </span>
                                        </td>
                                        <td className="py-4">
                                            <button className="text-[var(--text-dim)] hover:text-[var(--accent-primary)] transition-colors">
                                                <ExternalLink size={14} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-6 pt-6 border-t border-slate-50 flex justify-center">
                        <Button variant="secondary" className="text-[10px] font-black py-2.5 px-6 uppercase tracking-widest border-slate-200">
                            Load Previous Blocks
                        </Button>
                    </div>
                </Card>

                {/* Verification Panel & Audit Trail */}
                <div className="flex flex-col gap-6">
                    <Card className="flex flex-col gap-6">
                        <div className="font-sans text-[11px] tracking-[0.2em] uppercase text-[var(--accent-primary)] font-black flex items-center justify-between">
                            Verifier Hub
                            <FileCheck size={14} className="text-emerald-500" />
                        </div>

                        <div className="space-y-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                                <input
                                    type="text"
                                    placeholder="Enter Hash or ID..."
                                    className="w-full bg-slate-50 border border-slate-100 rounded-lg p-3 pl-10 text-xs font-bold outline-none focus:border-[var(--accent-primary)] transition-all"
                                />
                            </div>
                            <Button variant="accent" className="w-full py-4 text-[10px] uppercase font-black tracking-widest">
                                Verify cryptographic Proof
                            </Button>
                        </div>

                        <div className="pt-6 border-t border-slate-100">
                            <div className="text-[9px] font-black uppercase text-[var(--text-dim)] mb-3">Active Smart Contract</div>
                            <div className="p-3 bg-slate-900 rounded-lg font-mono text-[10px] text-emerald-400 break-all leading-relaxed relative overflow-hidden group">
                                {currentHash}
                                <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                        </div>
                    </Card>

                    <Card className="flex flex-col gap-4">
                        <div className="font-sans text-[11px] tracking-[0.2em] uppercase text-[var(--accent-primary)] font-black flex items-center gap-2">
                            <History size={14} />
                            Recent Events
                        </div>
                        <div className="space-y-4">
                            <AuditItem time="2m ago" event="Contract Registered" id="9921-04" />
                            <AuditItem time="15m ago" event="Risk Score Attested" id="9921-03" />
                            <AuditItem time="1h ago" event="Maturity Event Logged" id="8812-11" />
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}

function MiniStat({ label, value, icon: Icon, isStatus }) {
    return (
        <Card className="p-4 flex flex-col items-center text-center gap-2 group hover:border-[var(--accent-primary)]/20 transition-all cursor-default">
            <div className="w-8 h-8 rounded bg-slate-50 flex items-center justify-center text-[var(--accent-primary)] group-hover:bg-[var(--accent-soft-blue)] transition-colors">
                <Icon size={16} />
            </div>
            <div className="text-[9px] font-black uppercase tracking-widest text-slate-400">{label}</div>
            <div className={`text-sm font-black text-[var(--text-primary)] ${isStatus ? 'text-emerald-500' : ''}`}>{value}</div>
        </Card>
    );
}

function Th({ children }) {
    return <th className="py-3 text-[9px] font-black uppercase tracking-widest text-[var(--text-dim)]">{children}</th>;
}

function AuditItem({ time, event, id }) {
    return (
        <div className="flex items-start gap-3">
            <div className="mt-1 w-1.5 h-1.5 rounded-full bg-slate-200"></div>
            <div>
                <div className="text-[10px] font-black text-[var(--text-primary)] uppercase tracking-tight">{event}</div>
                <div className="text-[9px] font-black text-[var(--text-dim)] flex items-center gap-2 mt-0.5">
                    {time} • ID: {id}
                </div>
            </div>
        </div>
    );
}
