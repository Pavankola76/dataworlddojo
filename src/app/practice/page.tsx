"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Database, Code2, Flame, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const practiceCategories = [
    {
        title: "SQL Practice",
        description: "50+ real SQL interview problems from Amazon, Google, Meta, Netflix & more. Run queries directly in your browser with instant validation.",
        href: "/practice/sql",
        icon: <Database className="w-8 h-8 text-white" />,
        bgColor: "bg-accent-sky",
        problems: "50+",
        companies: "Amazon, Google, Meta, Netflix",
    },
    {
        title: "Python Practice",
        description: "22 Python coding challenges focused on data engineering — ETL pipelines, file parsing, API integration, decorators, and data transformations.",
        href: "/practice/python",
        icon: <Code2 className="w-8 h-8 text-white" />,
        bgColor: "bg-accent-violet",
        problems: "22",
        companies: "Google, Amazon, Meta, Netflix",
    },
    {
        title: "PySpark Practice",
        description: "22 Apache Spark challenges covering DataFrame operations, window functions, joins, UDFs, and distributed data processing.",
        href: "/practice/pyspark",
        icon: <Flame className="w-8 h-8 text-white" />,
        bgColor: "bg-accent-orange",
        problems: "22",
        companies: "Uber, Netflix, Amazon, Google",
    },
];

export default function PracticeHubPage() {
    return (
        <div className="min-h-screen bg-bg-primary">
            {/* Hero */}
            <div className="text-white py-16" style={{ background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 50%, #7f1d1d 100%)' }}>
                <div className="container mx-auto px-4 md:px-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-outfit font-bold mb-3"
                    >
                        🥋 Practice Arena
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-white/80 text-xl font-plus-jakarta max-w-2xl"
                    >
                        Choose your weapon. Sharpen your skills on real interview problems with instant browser-based execution.
                    </motion.p>
                </div>
            </div>

            {/* Categories */}
            <div className="container mx-auto px-4 md:px-6 py-16">
                <div className="grid md:grid-cols-3 gap-8">
                    {practiceCategories.map((cat, i) => (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.15 }}
                        >
                            <Link href={cat.href} className="group block h-full">
                                <div className="bg-white border border-border-light rounded-xl p-8 shadow-sm hover:shadow-md hover:border-red-200 transition-all h-full flex flex-col">
                                    <div className={`w-14 h-14 ${cat.bgColor} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-md`}>
                                        {cat.icon}
                                    </div>

                                    <h2 className="text-2xl font-outfit font-bold text-text-primary mb-3 group-hover:text-accent-crimson transition-colors">
                                        {cat.title}
                                    </h2>

                                    <p className="text-text-secondary font-plus-jakarta text-sm leading-relaxed mb-6 flex-1">
                                        {cat.description}
                                    </p>

                                    <div className="flex items-center gap-4 pt-4 border-t border-border-light">
                                        <div className="text-sm">
                                            <span className="font-jetbrains font-bold text-accent-crimson">{cat.problems}</span>
                                            <span className="text-text-muted ml-1">problems</span>
                                        </div>
                                        <span className="text-text-primary font-outfit font-bold text-sm flex items-center gap-1 ml-auto group-hover:text-accent-crimson transition-colors">
                                            Start <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
