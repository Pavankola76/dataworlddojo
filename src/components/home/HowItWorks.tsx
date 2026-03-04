"use client";

import { motion } from "framer-motion";
import { BookOpen, Terminal, Trophy } from "lucide-react";

const steps = [
    {
        number: "1",
        icon: <BookOpen className="w-8 h-8 text-white" />,
        title: "Learn",
        description: "Read concise, expert-written tutorials on each topic, from basic SQL to advanced PySpark optimizations.",
        color: "bg-accent-slate"
    },
    {
        number: "2",
        icon: <Terminal className="w-8 h-8 text-white" />,
        title: "Practice",
        description: "Solve real interview SQL & Python problems in our browser editor. Instant feedback, no setup required.",
        color: "bg-accent-crimson"
    },
    {
        number: "3",
        icon: <Trophy className="w-8 h-8 text-white" />,
        title: "Master",
        description: "Track your progress, earn streaks, and build the confidence to ace your next technical data interview.",
        color: "bg-accent-emerald"
    }
];

export function HowItWorks() {
    return (
        <section className="py-24 bg-bg-primary relative">
            <div className="container mx-auto px-4 md:px-6 z-10 relative">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-outfit font-bold text-text-primary mb-4">
                        How Data World Dojo Works
                    </h2>
                    <div className="h-1 w-20 bg-accent-crimson mx-auto rounded-full mb-6"></div>
                    <p className="text-lg text-text-muted font-plus-jakarta">
                        A proven methodology designed specifically for data professionals to level up their coding skills rapidly.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 lg:gap-12 relative">
                    {/* Connecting Line (Desktop Only) */}
                    <div className="hidden md:block absolute top-[4.5rem] left-[15%] right-[15%] h-0.5 bg-border-light z-0">
                        <div className="absolute inset-0 bg-accent-crimson/50 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />
                    </div>

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="relative z-10 flex flex-col items-center text-center group"
                        >
                            <div className={`w-20 h-20 rounded-2xl rotate-3 group-hover:rotate-6 transition-transform flex items-center justify-center shadow-lg mb-6 relative ${step.color}`}>
                                {/* Decorative Number */}
                                <span className="absolute -top-3 -right-3 w-8 h-8 bg-white text-accent-crimson font-outfit font-bold rounded-full border-2 border-border flex items-center justify-center shadow-sm">
                                    {step.number}
                                </span>
                                {step.icon}
                            </div>
                            <h3 className="text-xl font-outfit font-bold text-text-primary mb-3">
                                {step.title}
                            </h3>
                            <p className="text-text-secondary leading-relaxed font-plus-jakarta max-w-[280px]">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
