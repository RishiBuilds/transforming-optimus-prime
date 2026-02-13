"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
    { href: "/", label: "Home" },
    { href: "/lore", label: "Lore" },
    { href: "/gallery", label: "Gallery" },
    { href: "/timeline", label: "Timeline" },
];

export function Navbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50">
            <div className="glass-card mx-4 mt-4 flex items-center justify-between rounded-2xl px-6 py-3 md:mx-8">
                <Link href="/" className="flex items-center gap-3 no-underline">
                    <div className="relative flex h-9 w-9 items-center justify-center">
                        <div className="absolute inset-0 rounded-lg bg-accent-metal/20" />
                        <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            className="relative z-10"
                        >
                            <path
                                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                className="text-accent-metal"
                            />
                        </svg>
                    </div>
                    <span
                        className="text-sm font-bold uppercase tracking-[0.25em] text-white/90"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        Optimus
                    </span>
                </Link>

                <div className="hidden items-center gap-1 md:flex">
                    {NAV_LINKS.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="relative px-4 py-2 text-xs font-semibold uppercase tracking-widest no-underline transition-colors"
                                style={{
                                    color: isActive
                                        ? "rgba(255,255,255,0.95)"
                                        : "rgba(255,255,255,0.5)",
                                    fontFamily: "var(--font-orbitron)",
                                }}
                            >
                                {link.label}
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-indicator"
                                        className="absolute bottom-0 left-2 right-2 h-[2px] rounded-full bg-accent-metal"
                                        transition={{
                                            type: "spring",
                                            stiffness: 380,
                                            damping: 30,
                                        }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </div>

                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="relative flex h-8 w-8 flex-col items-center justify-center gap-1.5 md:hidden"
                    aria-label="Toggle navigation"
                >
                    <motion.span
                        animate={
                            mobileOpen
                                ? { rotate: 45, y: 5 }
                                : { rotate: 0, y: 0 }
                        }
                        className="block h-[2px] w-5 bg-white/70"
                    />
                    <motion.span
                        animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                        className="block h-[2px] w-5 bg-white/70"
                    />
                    <motion.span
                        animate={
                            mobileOpen
                                ? { rotate: -45, y: -7 }
                                : { rotate: 0, y: 0 }
                        }
                        className="block h-[2px] w-5 bg-white/70"
                    />
                </button>
            </div>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="glass-card mx-4 mt-2 overflow-hidden rounded-xl md:hidden"
                    >
                        <div className="flex flex-col py-2">
                            {NAV_LINKS.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="flex items-center gap-3 px-6 py-3 text-xs font-semibold uppercase tracking-widest no-underline transition-colors"
                                        style={{
                                            color: isActive
                                                ? "rgba(255,255,255,0.95)"
                                                : "rgba(255,255,255,0.5)",
                                            fontFamily:
                                                "var(--font-orbitron)",
                                        }}
                                    >
                                        {isActive && (
                                            <span className="h-1.5 w-1.5 rounded-full bg-accent-metal" />
                                        )}
                                        {link.label}
                                    </Link>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
