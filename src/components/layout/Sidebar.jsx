import React from 'react';
import { motion } from 'framer-motion';
import {
    Activity,
    Zap,
    BarChart3,
    ShieldCheck,
    LayoutDashboard,
    ChevronRight
} from 'lucide-react';

export function Sidebar({ activeView, setActiveView }) {
    const navItems = [
        { id: 'pipeline', label: 'Core Pipeline', icon: LayoutDashboard, desc: 'Main contract flow' },
        { id: 'stress', label: 'Stress Testing', icon: Activity, desc: 'Economic shock simulation' },
        { id: 'negotiation', label: 'AI Negotiation', icon: Zap, desc: 'Smart term optimization' },
        { id: 'liquidity', label: 'Liquidity Engine', icon: BarChart3, desc: 'Portfolio forecasting' },
        { id: 'registry', label: 'Blockchain Registry', icon: ShieldCheck, desc: 'Immutable audit trail' }
    ];

    return (
        <aside className="fixed left-0 top-20 bottom-0 w-64 md:w-72 hidden lg:flex flex-col z-[40] transition-all duration-300">
            {/* Sidebar Glass Backset */}
            <div className="absolute inset-0 bg-[var(--bg-glass)] backdrop-blur-3xl border-r border-[var(--border-light)] shadow-xl"></div>

            <div className="relative z-10 p-6 flex flex-col h-full overflow-y-auto custom-scrollbar">
                <div className="mb-8 pl-1">
                    <div className="text-[10px] uppercase tracking-[0.3em] font-black text-[var(--accent-primary)] opacity-60 mb-1">Intelligence</div>
                    <div className="text-xs font-bold text-[var(--text-dim)]">Advanced Modules</div>
                </div>

                <nav className="flex-1 space-y-2">
                    {navItems.map((item) => {
                        const isActive = activeView === item.id;
                        const Icon = item.icon;

                        return (
                            <motion.button
                                key={item.id}
                                onClick={() => setActiveView(item.id)}
                                whileHover={{ x: 4 }}
                                whileTap={{ scale: 0.98 }}
                                className={`w-full group relative flex items-center p-3 rounded-lg transition-all duration-300 
                                    ${isActive
                                        ? 'bg-[var(--accent-primary)] text-white shadow-lg'
                                        : 'text-[var(--text-secondary)] hover:bg-[var(--accent-soft-blue)]/50 border border-transparent'
                                    }`}
                            >
                                <div className={`mr-4 p-2 rounded-md transition-colors ${isActive ? 'bg-white/20' : 'bg-slate-50 group-hover:bg-white'}`}>
                                    <Icon size={18} strokeWidth={isActive ? 2.5 : 2} className={isActive ? 'text-white' : 'text-[var(--accent-primary)]'} />
                                </div>

                                <div className="text-left flex-1 min-w-0">
                                    <div className={`text-xs font-black uppercase tracking-tight ${isActive ? 'text-white' : 'text-[var(--text-primary)]'}`}>
                                        {item.label}
                                    </div>
                                    <div className={`text-[9px] font-bold mt-0.5 opacity-60 truncate ${isActive ? 'text-white' : 'text-[var(--text-dim)]'}`}>
                                        {item.desc}
                                    </div>
                                </div>

                                {isActive && (
                                    <motion.div
                                        layoutId="active-indicator"
                                        className="absolute right-2 opacity-60"
                                    >
                                        <ChevronRight size={14} />
                                    </motion.div>
                                )}
                            </motion.button>
                        );
                    })}
                </nav>

                {/* Footer Insight */}
                <div className="mt-8 p-4 bg-slate-900 rounded-xl border border-slate-800 shadow-inner">
                    <div className="text-[10px] font-black text-[var(--accent-royal)] uppercase tracking-widest mb-2 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        System Online
                    </div>
                    <div className="text-[9px] text-slate-400 font-bold leading-relaxed">
                        Precision data provided by ACTUS Standard. All models verified.
                    </div>
                </div>
            </div>
        </aside>
    );
}
