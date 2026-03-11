import React from 'react';
import { motion } from 'framer-motion';
import { cn } from './Card';

export function Button({
    children,
    variant = 'primary',
    className,
    icon,
    ...props
}) {
    const baseStyle = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 relative overflow-hidden group";

    const variants = {
        primary: "bg-[var(--accent-primary)] text-white font-bold uppercase tracking-wider text-xs hover:bg-[var(--accent-primary-alt)] shadow-sm",
        secondary: "bg-white border border-[var(--border-strong)] text-[var(--accent-primary)] font-bold uppercase tracking-wider text-xs hover:bg-slate-50 shadow-sm",
        accent: "bg-[var(--accent-primary)] text-white font-bold uppercase tracking-wider text-xs hover:bg-[var(--accent-primary-alt)] shadow-sm"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={cn(baseStyle, variants[variant], className)}
            {...props}
        >
            <span className="relative z-10 flex items-center gap-2">
                {children}
                {icon && <span className="ml-1">{icon}</span>}
            </span>
        </motion.button>
    );
}
