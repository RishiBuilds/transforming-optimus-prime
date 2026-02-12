"use client";

import { useEffect, useState } from "react";
import { useScroll } from "framer-motion";
import { FrameCanvas } from "@/components/FrameCanvas";

const TOTAL_FRAMES = 200;

export default function Home() {
    const [reducedMotion, setReducedMotion] = useState(false);
    const { scrollYProgress } = useScroll();

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        setReducedMotion(mq.matches);
        const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
        mq.addEventListener("change", handler);
        return () => mq.removeEventListener("change", handler);
    }, []);

    return (
        <>
            <div className="sr-only" role="region" aria-label="Page description">
                <h1>Optimus Prime Transformation Sequence</h1>
                <p>
                    A cinematic scroll-controlled animation showing a mechanical truck
                    transforming into a humanoid robot across 200 high-resolution frames.
                    Scroll down to advance the transformation sequence.
                </p>
            </div>

            <section className="relative h-[500vh] w-screen">
                <div className="sticky top-0 h-screen w-screen overflow-hidden">
                    <FrameCanvas
                        scrollYProgress={scrollYProgress}
                        totalFrames={TOTAL_FRAMES}
                        reducedMotion={reducedMotion}
                    />
                </div>
            </section>
        </>
    );
}
