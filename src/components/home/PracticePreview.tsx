"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const SAMPLE_PROBLEMS = [
    {
        company: "Amazon",
        title: "Average Review Ratings by Month",
        difficulty: "Easy",
        topics: ["GROUP BY", "AVG"],
        acceptance: "78%",
        color: "bg-accent-emerald text-white"
    },
    {
        company: "Google",
        title: "Active User Retention",
        difficulty: "Medium",
        topics: ["Window Functions", "Self-Join"],
        acceptance: "45%",
        color: "bg-accent-amber text-white"
    },
    {
        company: "Meta",
        title: "Median Search Frequency",
        difficulty: "Hard",
        topics: ["PERCENTILE_CONT", "Median"],
        acceptance: "22%",
        color: "bg-accent-crimson text-white"
    },
    {
        company: "Netflix",
        title: "Top Streaming Content",
        difficulty: "Easy",
        topics: ["RANK", "ORDER BY"],
        acceptance: "85%",
        color: "bg-accent-emerald text-white"
    },
    {
        company: "Uber",
        title: "User's Third Transaction",
        difficulty: "Medium",
        topics: ["ROW_NUMBER", "CTE"],
        acceptance: "51%",
        color: "bg-accent-amber text-white"
    },
    {
        company: "Spotify",
        title: "Rolling Average Streams",
        difficulty: "Hard",
        topics: ["Moving Average", "Windows"],
        acceptance: "18%",
        color: "bg-accent-crimson text-white"
    }
];

export function PracticePreview() {
    return (
        <section className="py-24 bg-red-50 border-y border-red-100">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-outfit font-bold text-text-primary mb-4 relative inline-block">
                            Practice Like the Pros
                            <div className="absolute -bottom-2 left-0 w-full h-[3px] bg-accent-crimson" />
                        </h2>
                        <p className="text-lg text-text-secondary font-plus-jakarta mt-6">
                            SQL and Python problems from Amazon, Google, Meta, Netflix & more. Validated directly against real data constraints in your browser.
                        </p>
                    </div>
                    <Button variant="outline" className="hidden md:flex border-accent-crimson text-accent-crimson hover:bg-accent-crimson hover:text-white font-outfit font-semibold transition-all" asChild>
                        <Link href="/practice/sql">View All Problems <ArrowRight className="ml-2 w-4 h-4" /></Link>
                    </Button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SAMPLE_PROBLEMS.map((prob, i) => (
                        <motion.div
                            key={prob.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                            className="bg-white border border-border-light rounded-xl p-6 shadow-sm hover:shadow-md hover:border-red-200 transition-all group flex flex-col"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-sm font-outfit font-bold text-text-muted px-2 py-1 bg-bg-tertiary rounded">
                                    {prob.company}
                                </span>
                                <span className={cn("text-xs font-bold px-2.5 py-1 rounded-full", prob.color)}>
                                    {prob.difficulty}
                                </span>
                            </div>

                            <h3 className="text-lg font-outfit font-bold text-text-primary mb-3 leading-tight group-hover:text-accent-crimson transition-colors">
                                {prob.title}
                            </h3>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {prob.topics.map(t => (
                                    <span key={t} className="text-xs font-medium text-text-secondary bg-bg-secondary px-2 py-1 rounded">
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-auto flex items-center justify-between pt-4 border-t border-border-light">
                                <div className="text-sm text-text-muted">
                                    Acceptance: <span className="font-semibold text-text-primary">{prob.acceptance}</span>
                                </div>
                                <Link href={`/practice/sql`} className="text-accent-crimson font-semibold text-sm hover:underline flex items-center gap-1">
                                    Solve <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <Button variant="outline" className="mt-8 w-full md:hidden border-accent-crimson text-accent-crimson hover:bg-red-50" asChild>
                    <Link href="/practice/sql">View All Problems</Link>
                </Button>
            </div>
        </section>
    );
}
