"use client";

import { motion } from "framer-motion";

interface TimelineEvent {
    year: string;
    title: string;
    description: string;
    era: string;
    highlight?: boolean;
}

const TIMELINE_EVENTS: TimelineEvent[] = [
    {
        year: "1984",
        title: "Generation 1 Debuts",
        description:
            "The original Transformers animated series premieres, introducing Optimus Prime, Megatron, and the war between Autobots and Decepticons to audiences worldwide.",
        era: "Generation 1",
        highlight: true,
    },
    {
        year: "1986",
        title: "The Animated Movie",
        description:
            "Transformers: The Movie stuns audiences with Optimus Prime's heroic sacrifice. \"One shall stand, one shall fall\" becomes one of the most iconic lines in animation history.",
        era: "Generation 1",
        highlight: true,
    },
    {
        year: "1996",
        title: "Beast Wars Begins",
        description:
            "Beast Wars: Transformers revolutionizes the franchise with CGI animation and introduces animal alt-modes. Optimus Primal carries on the legacy of Optimus Prime.",
        era: "Beast Wars",
    },
    {
        year: "1999",
        title: "Beast Machines",
        description:
            "The sequel to Beast Wars takes a darker, more philosophical turn as the Maximals fight to free Cybertron from Megatron's techno-organic virus.",
        era: "Beast Wars",
    },
    {
        year: "2001",
        title: "Robots in Disguise",
        description:
            "A new continuity brings Transformers back to vehicle alt-modes with Optimus Prime leading the Autobots against Megatron's Predacons and Decepticons on Earth.",
        era: "Modern Era",
    },
    {
        year: "2007",
        title: "Live-Action Film",
        description:
            "Michael Bay's Transformers movie brings the franchise to the big screen with groundbreaking visual effects. Optimus Prime's arrival scene becomes instantly iconic.",
        era: "Movies",
        highlight: true,
    },
    {
        year: "2010",
        title: "Transformers: Prime",
        description:
            "The critically acclaimed animated series wins an Emmy. Peter Cullen returns as the voice of Optimus Prime in a darker, more mature storyline.",
        era: "Modern Era",
    },
    {
        year: "2014",
        title: "Age of Extinction",
        description:
            "The fourth live-action film introduces the Dinobots and takes the franchise in a new direction with Optimus riding Grimlock into battle.",
        era: "Movies",
    },
    {
        year: "2018",
        title: "Bumblebee",
        description:
            "A critical and fan favorite, the Bumblebee solo film features a G1-accurate Optimus Prime design that delights longtime fans of the franchise.",
        era: "Movies",
    },
    {
        year: "2023",
        title: "Rise of the Beasts",
        description:
            "Optimus Prime teams up with the Maximals in a story bridging Beast Wars heritage with the live-action universe, culminating in a G.I. Joe crossover tease.",
        era: "Movies",
    },
    {
        year: "2024",
        title: "Transformers One",
        description:
            "An animated origin film explores the friendship between Orion Pax and D-16 before they became Optimus Prime and Megatron. A return to Cybertron's golden age.",
        era: "Modern Era",
        highlight: true,
    },
];

const fadeInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
} as const;

const fadeInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
} as const;

const dotPop = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
        scale: 1,
        opacity: 1,
        transition: { type: "spring" as const, stiffness: 300, damping: 20 },
    },
} as const;

function EraBadge({ era }: { era: string }) {
    const colors: Record<string, string> = {
        "Generation 1": "border-red-500/30 text-red-400/80",
        "Beast Wars": "border-green-500/30 text-green-400/80",
        Movies: "border-blue-500/30 text-blue-400/80",
        "Modern Era": "border-purple-500/30 text-purple-400/80",
    };

    return (
        <span
            className={`inline-block rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest ${colors[era] || "border-white/20 text-white/50"}`}
            style={{ fontFamily: "var(--font-orbitron)" }}
        >
            {era}
        </span>
    );
}

export default function TimelinePage() {
    return (
        <main className="min-h-screen bg-base-dark pt-24">
            <section className="relative px-6 pb-16 text-center">
                <div className="absolute inset-0">
                    <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-metal/5 blur-[120px]" />
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="relative mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-accent-metal"
                    style={{ fontFamily: "var(--font-orbitron)" }}
                >
                    40 Years of Legacy
                </motion.p>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="heading-xl glow-text relative mb-6"
                >
                    TIMELINE
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="body-lg relative mx-auto max-w-xl text-white/50"
                >
                    Four decades of Transformers history — from the original
                    1984 cartoon to the latest animated feature.
                </motion.p>
            </section>

            <section className="relative px-6 pb-32">
                <div className="mx-auto max-w-5xl">
                    <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/10 to-transparent md:block" />

                    <div className="absolute left-8 top-0 h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent md:hidden" />

                    <div className="relative flex flex-col gap-16 md:gap-24">
                        {TIMELINE_EVENTS.map((event, i) => {
                            const isLeft = i % 2 === 0;

                            return (
                                <div
                                    key={event.year + event.title}
                                    className="relative"
                                >
                                    <div className="hidden md:grid md:grid-cols-2 md:gap-12">
                                        <div
                                            className={`flex ${isLeft ? "justify-end" : ""}`}
                                        >
                                            {isLeft ? (
                                                <motion.div
                                                    initial="hidden"
                                                    whileInView="visible"
                                                    viewport={{
                                                        once: true,
                                                        margin: "-80px",
                                                    }}
                                                    variants={fadeInLeft}
                                                    className={`glass-card max-w-md rounded-2xl p-8 transition-all duration-500 hover:border-white/10 ${event.highlight ? "glow-accent" : ""}`}
                                                >
                                                    <EraBadge
                                                        era={event.era}
                                                    />
                                                    <h3
                                                        className="heading-md mt-4 mb-2"
                                                        style={{
                                                            fontSize:
                                                                "clamp(1.1rem, 2vw, 1.4rem)",
                                                        }}
                                                    >
                                                        {event.title}
                                                    </h3>
                                                    <p className="body-md text-white/50">
                                                        {event.description}
                                                    </p>
                                                </motion.div>
                                            ) : (
                                                <motion.div
                                                    initial="hidden"
                                                    whileInView="visible"
                                                    viewport={{
                                                        once: true,
                                                        margin: "-80px",
                                                    }}
                                                    variants={fadeInLeft}
                                                    className="flex items-center justify-end"
                                                >
                                                    <span
                                                        className="text-4xl font-bold text-white/10"
                                                        style={{
                                                            fontFamily:
                                                                "var(--font-orbitron)",
                                                        }}
                                                    >
                                                        {event.year}
                                                    </span>
                                                </motion.div>
                                            )}
                                        </div>

                                        <div
                                            className={`flex ${!isLeft ? "justify-start" : ""}`}
                                        >
                                            {!isLeft ? (
                                                <motion.div
                                                    initial="hidden"
                                                    whileInView="visible"
                                                    viewport={{
                                                        once: true,
                                                        margin: "-80px",
                                                    }}
                                                    variants={fadeInRight}
                                                    className={`glass-card max-w-md rounded-2xl p-8 transition-all duration-500 hover:border-white/10 ${event.highlight ? "glow-accent" : ""}`}
                                                >
                                                    <EraBadge
                                                        era={event.era}
                                                    />
                                                    <h3
                                                        className="heading-md mt-4 mb-2"
                                                        style={{
                                                            fontSize:
                                                                "clamp(1.1rem, 2vw, 1.4rem)",
                                                        }}
                                                    >
                                                        {event.title}
                                                    </h3>
                                                    <p className="body-md text-white/50">
                                                        {event.description}
                                                    </p>
                                                </motion.div>
                                            ) : (
                                                <motion.div
                                                    initial="hidden"
                                                    whileInView="visible"
                                                    viewport={{
                                                        once: true,
                                                        margin: "-80px",
                                                    }}
                                                    variants={fadeInRight}
                                                    className="flex items-center"
                                                >
                                                    <span
                                                        className="text-4xl font-bold text-white/10"
                                                        style={{
                                                            fontFamily:
                                                                "var(--font-orbitron)",
                                                        }}
                                                    >
                                                        {event.year}
                                                    </span>
                                                </motion.div>
                                            )}
                                        </div>
                                    </div>

                                    <motion.div
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true, margin: "-80px" }}
                                        variants={dotPop}
                                        className="absolute left-1/2 top-8 hidden -translate-x-1/2 md:block"
                                    >
                                        <div
                                            className={`timeline-dot h-4 w-4 rounded-full border-2 ${event.highlight ? "border-accent-metal bg-accent-metal/30" : "border-white/20 bg-base-dark"}`}
                                        />
                                    </motion.div>

                                    <div className="ml-16 md:hidden">
                                        <motion.div
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{
                                                once: true,
                                                margin: "-50px",
                                            }}
                                            variants={fadeInRight}
                                            className={`glass-card rounded-2xl p-6 ${event.highlight ? "glow-accent" : ""}`}
                                        >
                                            <div className="mb-3 flex items-center gap-3">
                                                <span
                                                    className="text-lg font-bold text-white/20"
                                                    style={{
                                                        fontFamily:
                                                            "var(--font-orbitron)",
                                                    }}
                                                >
                                                    {event.year}
                                                </span>
                                                <EraBadge era={event.era} />
                                            </div>
                                            <h3
                                                className="heading-md mb-2"
                                                style={{
                                                    fontSize: "1.1rem",
                                                }}
                                            >
                                                {event.title}
                                            </h3>
                                            <p className="text-sm text-white/50">
                                                {event.description}
                                            </p>
                                        </motion.div>

                                        <motion.div
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{
                                                once: true,
                                                margin: "-50px",
                                            }}
                                            variants={dotPop}
                                            className="absolute left-8 top-6 -translate-x-1/2"
                                        >
                                            <div
                                                className={`timeline-dot h-3 w-3 rounded-full border-2 ${event.highlight ? "border-accent-metal bg-accent-metal/30" : "border-white/20 bg-base-dark"}`}
                                            />
                                        </motion.div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="mt-24 text-center"
                    >
                        <p
                            className="text-xs font-semibold uppercase tracking-[0.3em] text-white/20"
                            style={{ fontFamily: "var(--font-orbitron)" }}
                        >
                            More than meets the eye
                        </p>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
