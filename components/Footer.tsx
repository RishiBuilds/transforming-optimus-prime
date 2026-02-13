"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function Footer() {
    return (
        <footer className="relative border-t border-white/5 bg-base-dark">
            <div className="absolute top-0 left-1/2 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent-metal/60 to-transparent" />

            <div className="mx-auto max-w-6xl px-6 py-16 md:px-8">
                <div className="flex flex-col items-center gap-10 md:flex-row md:justify-between">
                    <div className="flex flex-col items-center gap-3 md:items-start">
                        <div className="flex items-center gap-3">
                            <div className="relative flex h-8 w-8 items-center justify-center">
                                <div className="glow-accent absolute inset-0 rounded-lg bg-accent-metal/10" />
                                <svg
                                    width="18"
                                    height="18"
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
                                className="text-xs font-bold uppercase tracking-[0.3em] text-white/70"
                                style={{ fontFamily: "var(--font-orbitron)" }}
                            >
                                Optimus Prime
                            </span>
                        </div>
                        <p className="text-center text-xs text-white/30 md:text-left">
                            Freedom is the right of all sentient beings.
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        {[
                            { href: "/", label: "Home" },
                            { href: "/lore", label: "Lore" },
                            { href: "/gallery", label: "Gallery" },
                            { href: "/timeline", label: "Timeline" },
                        ].map((link) => (
                            <motion.div
                                key={link.href}
                                whileHover={{ y: -2 }}
                                transition={{ type: "spring", stiffness: 400 }}
                            >
                                <Link
                                    href={link.href}
                                    className="text-xs font-semibold uppercase tracking-widest text-white/40 no-underline transition-colors hover:text-white/80"
                                    style={{
                                        fontFamily: "var(--font-orbitron)",
                                    }}
                                >
                                    {link.label}
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center gap-4 border-t border-white/5 pt-8 md:flex-row md:justify-between">
                    <p className="text-xs text-white/20">
                        © {new Date().getFullYear()} Transformers • Scroll
                        Animation Experience
                    </p>
                    <p className="text-xs text-white/20">
                        Built with Next.js, React, Framer Motion & Canvas API
                    </p>
                </div>
            </div>
        </footer>
    );
}
