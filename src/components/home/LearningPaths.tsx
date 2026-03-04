"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const PATHS = [
    { name: "SQL Mastery", color: "bg-accent-sky", border: "border-l-accent-sky", icon: "🔍", tutorials: "100+", problems: "50+" },
    { name: "PySpark & Spark", color: "bg-accent-orange", border: "border-l-accent-orange", icon: "⚡", tutorials: "80+", problems: "25+" },
    { name: "Python for Data", color: "bg-accent-sky", border: "border-l-accent-sky", icon: "🐍", tutorials: "120+", problems: "40+" },
    { name: "Data Engineering", color: "bg-accent-teal", border: "border-l-accent-teal", icon: "🏗️", tutorials: "95+", problems: "20+" },
    { name: "Machine Learning", color: "bg-accent-violet", border: "border-l-accent-violet", icon: "🤖", tutorials: "85+", problems: "15+" },
    { name: "Deep Learning & AI", color: "bg-red-400", border: "border-l-red-400", icon: "🧠", tutorials: "70+", problems: "10+" },
];

export function LearningPaths() {
    return (
        <section className="py-24 bg-white border-b border-border-light relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-outfit font-bold text-text-primary mb-4">
                        Choose Your Path
                    </h2>
                    <div className="h-1 w-16 bg-accent-crimson mx-auto rounded-full mb-6"></div>
                    <p className="text-lg text-text-secondary font-plus-jakarta">
                        Structured curriculums designed to take you from fundamentals to advanced data mastery.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {PATHS.map((path, idx) => (
                        <Link
                            key={idx}
                            href={`/topics`}
                            className={cn(
                                "group bg-white border border-border-light rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between border-l-4",
                                path.border
                            )}
                        >
                            <div>
                                <div className="flex justify-between items-start mb-4">
                                    <span className="text-4xl bg-bg-secondary p-3 rounded-xl group-hover:scale-110 transition-transform">{path.icon}</span>
                                </div>
                                <h3 className="font-outfit font-bold text-xl text-text-primary mb-3">
                                    {path.name}
                                </h3>

                                <div className="flex gap-4 mb-2 text-sm">
                                    <div className="flex flex-col">
                                        <span className="text-text-muted font-medium">Tutorials</span>
                                        <span className="text-text-primary font-bold font-jetbrains">{path.tutorials}</span>
                                    </div>
                                    <div className="w-px bg-border-light"></div>
                                    <div className="flex flex-col">
                                        <span className="text-text-muted font-medium">Problems</span>
                                        <span className="text-text-primary font-bold font-jetbrains">{path.problems}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Difficulty Distribution Bar */}
                            <div className="mt-6 pt-4 border-t border-border-light">
                                <div className="flex justify-between text-xs text-text-muted mb-2 font-medium">
                                    <span>Difficulty Spread</span>
                                </div>
                                <div className="w-full flex h-2 rounded-full overflow-hidden">
                                    <div className="bg-accent-emerald w-1/3 border-r border-white"></div>
                                    <div className="bg-accent-amber w-1/3 border-r border-white"></div>
                                    <div className="bg-accent-crimson w-1/3"></div>
                                </div>
                                <div className="mt-4 flex justify-between items-center text-sm font-bold text-text-primary group-hover:text-accent-crimson transition-colors">
                                    Start Path <span className="text-lg leading-none transition-transform group-hover:translate-x-1">→</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Link href="/topics" className="inline-flex items-center text-accent-crimson font-outfit font-bold hover:underline transition-all group">
                        View all 15 Learning Paths <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
