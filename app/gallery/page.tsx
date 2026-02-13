"use client";

import { useState, useMemo, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, type Variants } from "framer-motion";

const TOTAL_FRAMES = 200;
const FRAME_PATH = "/frames/ezgif-frame-";

type FilterTab = "all" | "truck" | "transforming" | "robot";

const TABS: { id: FilterTab; label: string; range: [number, number] }[] = [
    { id: "all", label: "All Frames", range: [0, 199] },
    { id: "truck", label: "Truck", range: [0, 49] },
    { id: "transforming", label: "Transforming", range: [50, 149] },
    { id: "robot", label: "Robot", range: [150, 199] },
];

function getFrameSrc(index: number): string {
    const num = String(index + 1).padStart(3, "0");
    return `${FRAME_PATH}${num}.jpg`;
}

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: i * 0.03, ease: [0.22, 1, 0.36, 1] as const },
    }),
};

function Lightbox({
    frameIndex,
    onClose,
    onPrev,
    onNext,
    total,
}: {
    frameIndex: number;
    onClose: () => void;
    onPrev: () => void;
    onNext: () => void;
    total: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 25 }}
                className="relative max-h-[90vh] max-w-[90vw]"
                onClick={(e) => e.stopPropagation()}
            >
                <Image
                    src={getFrameSrc(frameIndex)}
                    alt={`Transformation frame ${frameIndex + 1}`}
                    width={1280}
                    height={720}
                    className="rounded-lg object-contain"
                    priority
                />

                {/* Frame counter */}
                <div
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-2 text-xs font-bold text-white/70 backdrop-blur-sm"
                    style={{ fontFamily: "var(--font-orbitron)" }}
                >
                    {frameIndex + 1} / {total}
                </div>

                {/* Close */}
                <button
                    onClick={onClose}
                    className="absolute -top-4 -right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/80 backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                    ✕
                </button>

                {/* Prev */}
                <button
                    onClick={onPrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-black/40 text-xl text-white/70 backdrop-blur-sm transition-colors hover:bg-black/60"
                >
                    ‹
                </button>

                {/* Next */}
                <button
                    onClick={onNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-black/40 text-xl text-white/70 backdrop-blur-sm transition-colors hover:bg-black/60"
                >
                    ›
                </button>
            </motion.div>
        </motion.div>
    );
}

export default function GalleryPage() {
    const [activeTab, setActiveTab] = useState<FilterTab>("all");
    const [lightbox, setLightbox] = useState<number | null>(null);

    const frames = useMemo(() => {
        const tab = TABS.find((t) => t.id === activeTab)!;
        const [start, end] = tab.range;
        const totalInRange = end - start + 1;
        const step = activeTab === "all" ? 7 : Math.max(1, Math.floor(totalInRange / 25));
        const result: number[] = [];
        for (let i = start; i <= end; i += step) {
            result.push(i);
        }
        return result;
    }, [activeTab]);

    const handlePrev = useCallback(() => {
        setLightbox((prev) => {
            if (prev === null) return null;
            const idx = frames.indexOf(prev);
            return frames[(idx - 1 + frames.length) % frames.length];
        });
    }, [frames]);

    const handleNext = useCallback(() => {
        setLightbox((prev) => {
            if (prev === null) return null;
            const idx = frames.indexOf(prev);
            return frames[(idx + 1) % frames.length];
        });
    }, [frames]);

    return (
        <main className="min-h-screen bg-base-dark pt-24">
            <section className="px-6 pb-12 text-center">
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-accent-metal"
                    style={{ fontFamily: "var(--font-orbitron)" }}
                >
                    200 Frames
                </motion.p>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="heading-xl glow-text mb-6"
                >
                    GALLERY
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="body-lg mx-auto max-w-xl text-white/50"
                >
                    Every frame of the transformation, captured in
                    high-resolution detail.
                </motion.p>
            </section>

            <section className="mb-12 px-6">
                <div className="mx-auto flex max-w-2xl items-center justify-center gap-2">
                    {TABS.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className="relative rounded-xl px-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-colors"
                            style={{
                                fontFamily: "var(--font-orbitron)",
                                color:
                                    activeTab === tab.id
                                        ? "rgba(255,255,255,0.95)"
                                        : "rgba(255,255,255,0.35)",
                            }}
                        >
                            {activeTab === tab.id && (
                                <motion.div
                                    layoutId="gallery-tab"
                                    className="absolute inset-0 rounded-xl bg-white/5 border border-white/10"
                                    transition={{
                                        type: "spring",
                                        stiffness: 400,
                                        damping: 30,
                                    }}
                                />
                            )}
                            <span className="relative z-10">{tab.label}</span>
                        </button>
                    ))}
                </div>
            </section>

            <section className="px-6 pb-24">
                <motion.div
                    key={activeTab}
                    initial="hidden"
                    animate="visible"
                    className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
                >
                    {frames.map((frameIdx, i) => (
                        <motion.div
                            key={frameIdx}
                            custom={i}
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                            className="group relative cursor-pointer overflow-hidden rounded-xl border border-white/5 bg-neutral-carbon/30 transition-all duration-300 hover:border-accent-metal/30 hover:shadow-[0_0_30px_rgba(183,28,28,0.1)]"
                            onClick={() => setLightbox(frameIdx)}
                        >
                            <div className="aspect-video overflow-hidden">
                                <Image
                                    src={getFrameSrc(frameIdx)}
                                    alt={`Frame ${frameIdx + 1}`}
                                    width={400}
                                    height={225}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            {/* Hover overlay */}
                            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/40">
                                <span className="translate-y-4 text-xs font-bold uppercase tracking-widest text-white/0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-white/80"
                                    style={{ fontFamily: "var(--font-orbitron)" }}
                                >
                                    Frame {frameIdx + 1}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            <AnimatePresence>
                {lightbox !== null && (
                    <Lightbox
                        frameIndex={lightbox}
                        onClose={() => setLightbox(null)}
                        onPrev={handlePrev}
                        onNext={handleNext}
                        total={TOTAL_FRAMES}
                    />
                )}
            </AnimatePresence>
        </main>
    );
}
