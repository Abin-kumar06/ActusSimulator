import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../ui/Card';

const steps = [
    { id: 1, label: 'Contract Input' },
    { id: 2, label: 'Validation' },
    { id: 3, label: 'ACTUS Conversion' },
    { id: 4, label: 'Simulation' },
    { id: 5, label: 'Risk Analysis' },
    { id: 6, label: 'Results' }
];

export function PipelineTracker({ currentStep = 1 }) {
    return (
        <div className="w-full glass-panel flex items-center px-8 py-4 mb-8 overflow-x-auto relative">
            <div className="flex items-center min-w-max justify-between w-full relative z-10">
                {steps.map((step, index) => {
                    const isActive = step.id === currentStep;
                    const isDone = step.id < currentStep;

                    return (
                        <React.Fragment key={step.id}>
                            {/* Step Node */}
                            <div className="flex flex-col items-center gap-2 relative">
                                <motion.div
                                    initial={false}
                                    animate={{
                                        backgroundColor: isActive
                                            ? 'var(--accent-royal)'
                                            : isDone
                                                ? 'var(--accent-soft-blue)'
                                                : 'white',
                                        borderColor: isActive ? 'var(--accent-royal)' : isDone ? 'var(--accent-primary)' : 'var(--border-light)',
                                    }}
                                    className={cn(
                                        "w-8 h-8 rounded flex items-center justify-center border font-sans text-xs font-black transition-all duration-300 relative z-10 shadow-sm",
                                        isActive ? "text-white" :
                                            isDone ? "text-[var(--accent-primary)]" : "text-[var(--text-dim)]"
                                    )}
                                >
                                    {isDone ? (
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                    ) : (
                                        step.id
                                    )}
                                </motion.div>
                                <span className={cn(
                                    "text-[9px] uppercase tracking-widest font-black transition-colors",
                                    isActive ? "text-[var(--accent-royal)]" : "text-[var(--text-dim)]"
                                )}>
                                    {step.label}
                                </span>
                            </div>

                            {/* Connector Line */}
                            {index < steps.length - 1 && (
                                <div className="flex-1 h-[2px] mx-4 relative bg-slate-100 min-w-[40px]">
                                    <motion.div
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: currentStep > step.id ? 1 : 0 }}
                                        transition={{ duration: 0.5, ease: "easeInOut" }}
                                        className="absolute inset-0 bg-[var(--accent-primary)] origin-left"
                                    />
                                </div>
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
}
