"use client";

import { useRef, useEffect, useCallback } from "react";
import { type MotionValue, useMotionValueEvent } from "framer-motion";

const FRAME_PATH = "/frames/ezgif-frame-";

function getFrameSrc(index: number): string {
    const num = String(index + 1).padStart(3, "0");
    return `${FRAME_PATH}${num}.jpg`;
}

interface FrameCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    reducedMotion: boolean;
}

export function FrameCanvas({
    scrollYProgress,
    totalFrames,
    reducedMotion,
}: FrameCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const currentFrameRef = useRef(0);
    const rafIdRef = useRef<number>(0);
    const isDrawingRef = useRef(false);

    const drawFrame = useCallback((frameIndex: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = imagesRef.current[frameIndex];
        if (!img || !img.complete || img.naturalWidth === 0) return;

        const dpr = window.devicePixelRatio || 1;
        const vw = window.innerWidth;
        const vh = window.innerHeight;

        // Resize canvas buffer for DPR
        if (canvas.width !== vw * dpr || canvas.height !== vh * dpr) {
            canvas.width = vw * dpr;
            canvas.height = vh * dpr;
            canvas.style.width = "100vw";
            canvas.style.height = "100vh";
            ctx.scale(dpr, dpr);
        }

        // Clear and black fill
        ctx.clearRect(0, 0, vw, vh);
        ctx.fillStyle = "#0b0b0b";
        ctx.fillRect(0, 0, vw, vh);

        // Cover
        const scale = Math.max(vw / img.naturalWidth, vh / img.naturalHeight);
        const drawW = img.naturalWidth * scale;
        const drawH = img.naturalHeight * scale;
        const x = (vw - drawW) / 2;
        const y = (vh - drawH) / 2;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, x, y, drawW, drawH);
    }, []);

    const scheduleRender = useCallback(() => {
        if (isDrawingRef.current) return;
        isDrawingRef.current = true;
        rafIdRef.current = requestAnimationFrame(() => {
            drawFrame(currentFrameRef.current);
            isDrawingRef.current = false;
        });
    }, [drawFrame]);

    // Preload all frames
    useEffect(() => {
        const images: HTMLImageElement[] = [];
        for (let i = 0; i < totalFrames; i++) {
            const img = new Image();
            img.src = getFrameSrc(i);
            img.decoding = "async";
            img.onload = () => {
                if (i === 0) scheduleRender();
            };
            images.push(img);
        }
        imagesRef.current = images;
        return () => cancelAnimationFrame(rafIdRef.current);
    }, [totalFrames, scheduleRender]);

    // Scroll 
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (reducedMotion) return;
        const frameIndex = Math.min(
            Math.floor(latest * totalFrames),
            totalFrames - 1
        );
        if (frameIndex !== currentFrameRef.current) {
            currentFrameRef.current = frameIndex;
            scheduleRender();
        }
    });

    // Resize handler
    useEffect(() => {
        const handleResize = () => scheduleRender();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [scheduleRender]);

    // Keyboard frame stepping
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault();
                currentFrameRef.current = Math.min(
                    currentFrameRef.current + 1,
                    totalFrames - 1
                );
                scheduleRender();
            } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault();
                currentFrameRef.current = Math.max(currentFrameRef.current - 1, 0);
                scheduleRender();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [totalFrames, scheduleRender]);

    if (reducedMotion) {
        return (
            <div style={{ position: "fixed", inset: 0, background: "#0b0b0b" }}>
                <img
                    src={getFrameSrc(0)}
                    alt="Optimus Prime — truck form"
                    style={{
                        width: "100vw",
                        height: "100vh",
                        objectFit: "cover",
                    }}
                />
            </div>
        );
    }

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            style={{
                position: "fixed",
                inset: 0,
                width: "100vw",
                height: "100vh",
                display: "block",
                pointerEvents: "none",
            }}
        />
    );
}
