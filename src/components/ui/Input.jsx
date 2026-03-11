import React from 'react';
import { cn } from './Card';

export function Input({ label, id, className, ...props }) {
    return (
        <div className="flex flex-col gap-2 w-full">
            {label && (
                <label htmlFor={id} className="text-xs font-semibold text-[var(--text-secondary)] tracking-wider">
                    {label}
                </label>
            )}
            <input
                id={id}
                className={cn(
                    "w-full bg-[var(--bg-main)] border border-[var(--border-light)] rounded-lg px-4 py-3 text-[var(--text-primary)] text-sm",
                    "focus:outline-none focus:border-[var(--accent-primary)] focus:shadow-[0_0_15px_rgba(168,85,247,0.2)]",
                    "transition-all duration-300 placeholder:text-[var(--text-dim)]",
                    className
                )}
                {...props}
            />
        </div>
    );
}

export function Select({ label, id, options, className, ...props }) {
    return (
        <div className="flex flex-col gap-2 w-full">
            {label && (
                <label htmlFor={id} className="text-xs font-semibold text-[var(--text-secondary)] tracking-wider">
                    {label}
                </label>
            )}
            <div className="relative">
                <select
                    id={id}
                    className={cn(
                        "w-full bg-[var(--bg-main)] border border-[var(--border-light)] rounded-lg px-4 py-3 text-[var(--text-primary)] text-sm appearance-none",
                        "focus:outline-none focus:border-[var(--accent-primary)] focus:shadow-[0_0_15px_rgba(168,85,247,0.2)]",
                        "transition-all duration-300 cursor-pointer",
                        className
                    )}
                    {...props}
                >
                    {options.map((opt, i) => (
                        <option key={i} value={typeof opt === 'string' ? opt : opt.value}>
                            {typeof opt === 'string' ? opt : opt.label}
                        </option>
                    ))}
                </select>
                {/* Custom Chevron for select */}
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--text-dim)]">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </div>
            </div>
        </div>
    );
}
