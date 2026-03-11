import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export function Card({ children, className, glow = false }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{
                y: -4,
                scale: 1.01,
                boxShadow: "0 12px 24px -8px rgba(0, 0, 0, 0.08), 0 0 15px rgba(197, 160, 89, 0.05)"
            }}
            transition={{
                duration: 0.4,
                ease: [0.25, 1, 0.5, 1], // Decelerated ease
                scale: { type: "spring", stiffness: 300, damping: 20 }
            }}
            className={cn(
                "glass-panel p-6 relative overflow-hidden group transition-all duration-300",
                glow && "hover:border-[var(--accent-royal)]/50",
                className
            )}
        >
            <div className="relative z-10">
                {children}
            </div>
        </motion.div>
    );
}
