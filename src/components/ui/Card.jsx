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
                y: -8,
                scale: 1.01,
                boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.1), 0 0 20px rgba(197, 160, 89, 0.1)"
            }}
            transition={{
                duration: 0.5,
                ease: 'easeOut',
                scale: { type: "spring", stiffness: 400, damping: 17 }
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
