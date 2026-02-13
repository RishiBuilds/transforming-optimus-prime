"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ABILITIES = [
    { label: "Strength", value: 95 },
    { label: "Intelligence", value: 98 },
    { label: "Speed", value: 78 },
    { label: "Endurance", value: 92 },
    { label: "Firepower", value: 88 },
    { label: "Leadership", value: 100 },
];

const QUOTES = [
    {
        text: "Freedom is the right of all sentient beings.",
        source: "Transformers: Generation 1",
    },
    {
        text: "One shall stand, one shall fall.",
        source: "Transformers: The Movie (1986)",
    },
    {
        text: "Autobots, roll out!",
        source: "Transformers: Generation 1",
    },
    {
        text: "Fate rarely calls upon us at a moment of our choosing.",
        source: "Transformers: Revenge of the Fallen",
    },
    {
        text: "In any war, there are calms between storms. There will be days when we lose faith. Days when our allies turn against us.",
        source: "Transformers: Dark of the Moon",
    },
];

const SPECS = [
    { label: "Allegiance", value: "Autobot" },
    { label: "Function", value: "Commander" },
    { label: "Alt Mode", value: "Freightliner FL86" },
    { label: "Height", value: "28 feet (8.5m)" },
    { label: "Weight", value: "4.3 metric tons" },
    { label: "Fuel", value: "Energon" },
    { label: "Weapon", value: "Ion Blaster / Energon Axe" },
    { label: "First Appearance", value: "1984" },
];

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
    }),
} as const;

const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
};

function StatBar({ label, value, index }: { label: string; value: number; index: number }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            custom={index}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="group"
        >
            <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                    {label}
                </span>
                <span
                    className="text-sm font-bold text-white/80"
                    style={{ fontFamily: "var(--font-orbitron)" }}
                >
                    {value}
                </span>
            </div>
            <div className="stat-bar">
                <div
                    className="stat-bar-fill"
                    style={{ width: isInView ? `${value}%` : "0%" }}
                />
            </div>
        </motion.div>
    );
}

export default function LorePage() {
    return (
        <main className="min-h-screen bg-base-dark pt-24">
            <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-6">
                <div className="absolute inset-0">
                    <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-metal/5 blur-[120px]" />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 max-w-4xl text-center"
                >
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-accent-metal"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        Autobot Commander
                    </motion.p>
                    <h1
                        className="heading-xl mb-6 glow-text"
                    >
                        OPTIMUS PRIME
                    </h1>
                    <p className="body-lg mx-auto max-w-2xl text-white/60">
                        The legendary leader of the Autobots, Optimus Prime has fought
                        for millions of years to protect freedom across the galaxy. A
                        symbol of courage, wisdom, and unwavering justice.
                    </p>
                </motion.div>
            </section>

            <section className="page-section px-6">
                <div className="mx-auto max-w-4xl">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={staggerContainer}
                    >
                        <motion.h2
                            variants={fadeUp}
                            custom={0}
                            className="heading-lg heading-accent mb-8"
                        >
                            Origin
                        </motion.h2>

                        <div className="grid gap-6 md:grid-cols-2">
                            <motion.div
                                variants={fadeUp}
                                custom={1}
                                className="glass-card rounded-2xl p-8"
                            >
                                <h3
                                    className="mb-4 text-sm font-bold uppercase tracking-widest text-accent-metal"
                                    style={{ fontFamily: "var(--font-orbitron)" }}
                                >
                                    Before the War
                                </h3>
                                <p className="body-md text-white/60">
                                    Before he was Optimus Prime, he was Orion Pax — a humble
                                    data clerk in the Hall of Records on Cybertron. He was chosen
                                    by the Matrix of Leadership to become the next Prime,
                                    transforming from an ordinary citizen into the greatest
                                    leader their civilization would ever know.
                                </p>
                            </motion.div>

                            <motion.div
                                variants={fadeUp}
                                custom={2}
                                className="glass-card rounded-2xl p-8"
                            >
                                <h3
                                    className="mb-4 text-sm font-bold uppercase tracking-widest text-accent-metal"
                                    style={{ fontFamily: "var(--font-orbitron)" }}
                                >
                                    The Great War
                                </h3>
                                <p className="body-md text-white/60">
                                    When Megatron and his Decepticons rose to conquer Cybertron,
                                    Optimus Prime rallied the Autobots in a war that spanned
                                    millions of years. The conflict eventually brought both
                                    factions to Earth, where Optimus became its greatest
                                    protector.
                                </p>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section className="page-section px-6">
                <div className="mx-auto max-w-3xl">
                    <motion.h2
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUp}
                        custom={0}
                        className="heading-lg heading-accent mb-12 text-center"
                    >
                        Abilities
                    </motion.h2>

                    <div className="glass-card rounded-2xl p-8 md:p-12">
                        <div className="flex flex-col gap-6">
                            {ABILITIES.map((ability, i) => (
                                <StatBar
                                    key={ability.label}
                                    label={ability.label}
                                    value={ability.value}
                                    index={i}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="page-section px-6">
                <div className="mx-auto max-w-4xl">
                    <motion.h2
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUp}
                        custom={0}
                        className="heading-lg heading-accent mb-12 text-center"
                    >
                        Iconic Words
                    </motion.h2>

                    <div className="flex flex-col gap-6">
                        {QUOTES.map((quote, i) => (
                            <motion.blockquote
                                key={i}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-50px" }}
                                variants={fadeUp}
                                custom={i}
                                className="glass-card group relative overflow-hidden rounded-2xl p-8 transition-all duration-500 hover:border-white/10"
                            >
                                <div className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-accent-metal to-transparent" />

                                <p className="body-lg mb-3 pl-4 italic text-white/80">
                                    &ldquo;{quote.text}&rdquo;
                                </p>
                                <cite
                                    className="block pl-4 text-xs font-semibold not-italic uppercase tracking-widest text-white/30"
                                    style={{ fontFamily: "var(--font-orbitron)" }}
                                >
                                    — {quote.source}
                                </cite>
                            </motion.blockquote>
                        ))}
                    </div>
                </div>
            </section>

            <section className="page-section px-6">
                <div className="mx-auto max-w-3xl">
                    <motion.h2
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUp}
                        custom={0}
                        className="heading-lg heading-accent mb-12 text-center"
                    >
                        Specifications
                    </motion.h2>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="glass-card glow-accent rounded-2xl p-8 md:p-12"
                    >
                        <div className="grid gap-0 divide-y divide-white/5">
                            {SPECS.map((spec, i) => (
                                <motion.div
                                    key={spec.label}
                                    variants={fadeUp}
                                    custom={i}
                                    className="flex items-center justify-between py-4"
                                >
                                    <span className="text-xs font-semibold uppercase tracking-widest text-white/40">
                                        {spec.label}
                                    </span>
                                    <span
                                        className="text-sm font-semibold text-white/80"
                                        style={{ fontFamily: "var(--font-orbitron)" }}
                                    >
                                        {spec.value}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
