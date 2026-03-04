"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Database, Code2, Waypoints, Sparkles } from "lucide-react";

export function HeroSection() {
    return (
        <section className="relative overflow-hidden w-full text-white pt-24 pb-32 md:pt-36 md:pb-48" style={{ background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 50%, #7f1d1d 100%)' }}>
            {/* Subtle Geometric Pattern Overlay */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.05]"
                style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                    backgroundSize: '40px 40px'
                }}
            />

            <div className="container relative mx-auto px-4 z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="space-y-8"
                    >
                        <div className="inline-flex items-center rounded-full border border-white/20 bg-black/10 px-4 py-1.5 text-sm font-semibold text-white/90 backdrop-blur-sm">
                            <span className="flex h-2 w-2 rounded-full bg-white mr-2 animate-pulse"></span>
                            The Ultimate Training Ground
                        </div>

                        <h1 className="text-5xl md:text-7xl font-outfit font-bold tracking-tight text-white leading-[1.1]">
                            Train Your <br />
                            <span className="text-white/90">Data Skills</span>
                        </h1>

                        <p className="text-lg md:text-xl text-white/80 max-w-xl leading-relaxed font-plus-jakarta">
                            Master SQL, Python, PySpark & AI with interactive practice problems from real FAANG interviews. Level up like a data warrior.
                        </p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="flex flex-col sm:flex-row gap-4 pt-2"
                        >
                            <Button size="lg" className="bg-white hover:bg-gray-100 text-accent-crimson font-outfit font-bold text-lg px-8 h-14 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5" asChild>
                                <Link href="/practice/sql">Start Practicing</Link>
                            </Button>
                            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white font-outfit font-semibold text-lg px-8 h-14 bg-transparent backdrop-blur-sm transition-all" asChild>
                                <Link href="/topics">Explore Topics</Link>
                            </Button>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                        className="hidden lg:grid grid-cols-2 gap-4 relative"
                    >
                        {/* Decorative Connection Lines */}
                        <div className="absolute inset-0 border border-white/10 rounded-2xl -m-4 xl:-m-8 border-dashed" />

                        <StatCard
                            icon={<Database className="w-8 h-8 text-white" />}
                            number="50+"
                            text="SQL Challenges"
                            delay={0.4}
                        />
                        <StatCard
                            icon={<Code2 className="w-8 h-8 text-white" />}
                            number="200+"
                            text="Practice Problems"
                            delay={0.5}
                            className="translate-y-8"
                        />
                        <StatCard
                            icon={<Waypoints className="w-8 h-8 text-white" />}
                            number="15"
                            text="Learning Paths"
                            delay={0.6}
                        />
                        <StatCard
                            icon={<Sparkles className="w-8 h-8 text-white" />}
                            number="100%"
                            text="Real Company Qs"
                            delay={0.7}
                            className="translate-y-8"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

function StatCard({ icon, number, text, delay, className = "" }: { icon: React.ReactNode, number: string, text: string, delay: number, className?: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            className={`bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-white/20 transition-colors ${className}`}
        >
            <div className="bg-black/20 p-3 rounded-xl mb-4">
                {icon}
            </div>
            <h3 className="font-outfit font-bold text-3xl text-white mb-1">{number}</h3>
            <p className="font-plus-jakarta font-medium text-white/80 text-sm">{text}</p>
        </motion.div>
    );
}
