"use client";

import { useEffect, useState } from "react";
import { useScroll, motion, useTransform, useMotionValueEvent } from "framer-motion";
import { FrameCanvas } from "@/components/FrameCanvas";

const TOTAL_FRAMES = 200;

export default function Home() {
    const [reducedMotion, setReducedMotion] = useState(false);
    const [scrollPercent, setScrollPercent] = useState(0);
    const { scrollYProgress } = useScroll();

    useMotionValueEvent(scrollYProgress, "change", (v) => {
        setScrollPercent(Math.round(v * 100));
    });

    const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);
    const midOpacity = useTransform(scrollYProgress, [0.3, 0.45, 0.6], [0, 1, 0]);
    const endOpacity = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]);

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        setReducedMotion(mq.matches);
        const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
        mq.addEventListener("change", handler);
        return () => mq.removeEventListener("change", handler);
    }, []);

    return (
        <>
            {/* Accessibility */}
            <div className="sr-only" role="region" aria-label="Page description">
                <h1>Optimus Prime Transformation Sequence</h1>
                <p>
                    A cinematic scroll-controlled animation showing a mechanical truck
                    transforming into a humanoid robot across 200 high-resolution frames.
                    Scroll down to advance the transformation sequence.
                </p>
            </div>

            {/* Main scroll container */}
            <section className="relative h-[500vh] w-screen">
                {/* Sticky viewport */}
                <div className="sticky top-0 h-screen w-screen overflow-hidden">
                    {/* Frame animation canvas */}
                    <FrameCanvas
                        scrollYProgress={scrollYProgress}
                        totalFrames={TOTAL_FRAMES}
                        reducedMotion={reducedMotion}
                    />

                    {/* Content overlay */}
                    <div className="pointer-events-none absolute inset-0 z-10">
                        {/* Hero section */}
                        <motion.div
                            style={{ opacity: heroOpacity, scale: heroScale }}
                            className="flex h-screen w-full flex-col items-center justify-center px-6 text-center"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="max-w-4xl"
                            >
                                <h2
                                    className="heading-xl mb-6"
                                    style={{
                                        textShadow: "0 0 40px rgba(183, 28, 28, 0.5)",
                                    }}
                                >
                                    OPTIMUS PRIME
                                </h2>
                                <p className="body-lg mb-8 text-white/80">
                                    Freedom is the right of all sentient beings
                                </p>
                                <div className="flex items-center justify-center gap-2 text-sm text-white/60">
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        className="animate-bounce"
                                    >
                                        <path d="M12 5v14M19 12l-7 7-7-7" />
                                    </svg>
                                    <span>Scroll to witness the transformation</span>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Mid-section */}
                        <motion.div
                            style={{ opacity: midOpacity }}
                            className="absolute inset-0 flex items-center justify-center px-6"
                        >
                            <div className="max-w-2xl text-center">
                                <h3 className="heading-lg mb-4">TRANSFORMATION</h3>
                                <p className="body-lg text-white/70">
                                    More than meets the eye
                                </p>
                            </div>
                        </motion.div>

                        {/* End section */}
                        <motion.div
                            style={{ opacity: endOpacity }}
                            className="absolute inset-0 flex items-center justify-center px-6"
                        >
                            <div className="max-w-3xl text-center">
                                <h3 className="heading-lg mb-6">AUTOBOTS, ROLL OUT</h3>
                                <p className="body-md mb-8 text-white/60">
                                    The transformation is complete. The Autobot leader stands
                                    ready to defend freedom and protect all sentient life.
                                </p>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                                    className="pointer-events-auto rounded-lg border border-white/20 bg-white/5 px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-sm transition-all hover:border-accent-metal hover:bg-accent-metal/20"
                                >
                                    Replay Transformation
                                </motion.button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Progress indicator */}
                    <div className="pointer-events-none absolute bottom-8 right-8 z-20">
                        <div className="flex flex-col items-end gap-2">
                            <div className="text-xs font-semibold uppercase tracking-widest text-white/40">
                                Progress
                            </div>
                            <div className="flex items-center gap-3">
                                <motion.div
                                    className="text-2xl font-bold text-white/80"
                                    style={{
                                        fontFamily: "var(--font-orbitron)",
                                    }}
                                >
                                    {scrollPercent}
                                    %
                                </motion.div>
                                <div className="h-20 w-1 overflow-hidden rounded-full bg-white/10">
                                    <motion.div
                                        className="h-full w-full bg-accent-metal"
                                        style={{
                                            scaleY: scrollYProgress,
                                            transformOrigin: "top",
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation hint */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2, duration: 1 }}
                        className="pointer-events-none absolute bottom-8 left-8 z-20 text-xs text-white/40"
                    >
                        <div className="flex items-center gap-2">
                            <kbd className="rounded border border-white/20 bg-white/5 px-2 py-1 font-mono">
                                ↑ ↓
                            </kbd>
                            <span>Use arrow keys to navigate frames</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer spacer */}
            <div className="relative h-screen w-screen bg-base-dark">
                <div className="flex h-full items-center justify-center px-6 text-center">
                    <div className="max-w-2xl">
                        <h3 className="heading-md mb-4 text-white/90">
                            Built with Modern Web Technologies
                        </h3>
                        <p className="body-md text-white/60">
                            Next.js 15, React 19, Framer Motion, and Canvas API
                        </p>
                        <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs text-white/40">
                            <span>© 2026 Transformers</span>
                            <span>•</span>
                            <span>Scroll Animation Demo</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}