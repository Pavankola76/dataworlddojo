"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { PYSPARK_PROBLEMS } from "@/content/problems/pyspark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Circle, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"];
const COMPANIES = ["All", ...Array.from(new Set(PYSPARK_PROBLEMS.map((p) => p.company)))];
const TOPICS = ["All", ...Array.from(new Set(PYSPARK_PROBLEMS.flatMap((p) => p.topics)))];

const diffColor: Record<string, string> = {
    Easy: "bg-accent-emerald text-white",
    Medium: "bg-accent-amber text-white",
    Hard: "bg-accent-crimson text-white",
};

export default function PySparkPracticePage() {
    const [search, setSearch] = useState("");
    const [difficulty, setDifficulty] = useState("All");
    const [company, setCompany] = useState("All");
    const [topic, setTopic] = useState("All");

    const filtered = useMemo(() => {
        return PYSPARK_PROBLEMS.filter((p) => {
            const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.company.toLowerCase().includes(search.toLowerCase());
            const matchDiff = difficulty === "All" || p.difficulty === difficulty;
            const matchComp = company === "All" || p.company === company;
            const matchTopic = topic === "All" || p.topics.some((t) => t === topic);
            return matchSearch && matchDiff && matchComp && matchTopic;
        });
    }, [search, difficulty, company, topic]);

    const easyCount = PYSPARK_PROBLEMS.filter((p) => p.difficulty === "Easy").length;
    const medCount = PYSPARK_PROBLEMS.filter((p) => p.difficulty === "Medium").length;
    const hardCount = PYSPARK_PROBLEMS.filter((p) => p.difficulty === "Hard").length;

    return (
        <div className="min-h-screen bg-bg-primary">
            {/* Header */}
            <div className="text-white py-12 border-b-4 border-orange-500" style={{ background: 'linear-gradient(135deg, #ea580c 0%, #c2410c 50%, #9a3412 100%)' }}>
                <div className="container mx-auto px-4 md:px-6">
                    <h1 className="text-3xl md:text-4xl font-outfit font-bold mb-2">🔥 PySpark Practice Problems</h1>
                    <p className="text-white/70 font-plus-jakarta text-lg mb-6">Master Apache Spark DataFrames, window functions, joins, and distributed data processing.</p>

                    <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
                            <Zap className="w-4 h-4 text-orange-300 fill-orange-300" />
                            <span className="font-bold">{PYSPARK_PROBLEMS.length}</span> Problems
                        </div>
                        <div className="flex items-center gap-2 bg-accent-emerald/20 px-3 py-1.5 rounded-full text-accent-emerald">
                            <span className="font-bold">{easyCount}</span> Easy
                        </div>
                        <div className="flex items-center gap-2 bg-accent-amber/20 px-3 py-1.5 rounded-full text-accent-amber">
                            <span className="font-bold">{medCount}</span> Medium
                        </div>
                        <div className="flex items-center gap-2 bg-accent-crimson/20 px-3 py-1.5 rounded-full text-accent-crimson">
                            <span className="font-bold">{hardCount}</span> Hard
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="container mx-auto px-4 md:px-6 py-6">
                <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center mb-6">
                    <div className="relative flex-1 w-full lg:max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                        <Input
                            placeholder="Search problems..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-10 bg-bg-secondary border-border-light focus-visible:ring-orange-500 font-plus-jakarta"
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {DIFFICULTIES.map((d) => (
                            <Button
                                key={d}
                                size="sm"
                                variant={difficulty === d ? "default" : "outline"}
                                onClick={() => setDifficulty(d)}
                                className={cn(
                                    "font-outfit text-xs font-bold",
                                    difficulty === d ? "bg-orange-600 hover:bg-orange-700 text-white border-0" : "border-border-light text-text-secondary hover:border-orange-500 hover:text-orange-600"
                                )}
                            >
                                {d}
                            </Button>
                        ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <select value={company} onChange={(e) => setCompany(e.target.value)} className="h-9 rounded-md border border-border-light bg-bg-secondary px-3 text-sm font-plus-jakarta text-text-secondary focus:ring-orange-500">
                            {COMPANIES.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <select value={topic} onChange={(e) => setTopic(e.target.value)} className="h-9 rounded-md border border-border-light bg-bg-secondary px-3 text-sm font-plus-jakarta text-text-secondary focus:ring-orange-500">
                            {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                </div>

                {/* Problem Table */}
                <div className="border border-border-light rounded-xl overflow-hidden shadow-sm">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-bg-tertiary border-b border-border-light text-left">
                                <th className="px-4 py-3 text-xs font-outfit font-bold text-text-muted uppercase tracking-wider w-12">Status</th>
                                <th className="px-4 py-3 text-xs font-outfit font-bold text-text-muted uppercase tracking-wider">Title</th>
                                <th className="px-4 py-3 text-xs font-outfit font-bold text-text-muted uppercase tracking-wider hidden md:table-cell">Company</th>
                                <th className="px-4 py-3 text-xs font-outfit font-bold text-text-muted uppercase tracking-wider hidden lg:table-cell">Topics</th>
                                <th className="px-4 py-3 text-xs font-outfit font-bold text-text-muted uppercase tracking-wider w-24">Difficulty</th>
                                <th className="px-4 py-3 text-xs font-outfit font-bold text-text-muted uppercase tracking-wider hidden sm:table-cell w-20 text-right">Accept</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((problem) => (
                                <tr key={problem.id} className="border-b border-border-light hover:bg-orange-50/50 transition-colors group">
                                    <td className="px-4 py-4">
                                        <Circle className="w-5 h-5 text-border-light" />
                                    </td>
                                    <td className="px-4 py-4">
                                        <Link href={`/practice/pyspark/${problem.id}`} className="font-outfit font-semibold text-text-primary group-hover:text-orange-600 transition-colors">
                                            {problem.title}
                                        </Link>
                                    </td>
                                    <td className="px-4 py-4 hidden md:table-cell">
                                        <span className="text-sm font-outfit font-medium text-text-muted bg-bg-tertiary px-2 py-1 rounded">{problem.company}</span>
                                    </td>
                                    <td className="px-4 py-4 hidden lg:table-cell">
                                        <div className="flex flex-wrap gap-1">
                                            {problem.topics.slice(0, 2).map((t) => (
                                                <Badge key={t} variant="secondary" className="text-xs bg-bg-secondary text-text-muted border-0 font-medium">{t}</Badge>
                                            ))}
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <Badge className={cn("text-xs font-bold border-0", diffColor[problem.difficulty])}>{problem.difficulty}</Badge>
                                    </td>
                                    <td className="px-4 py-4 hidden sm:table-cell text-right">
                                        <span className="text-sm font-jetbrains text-text-muted">{problem.acceptanceRate}%</span>
                                    </td>
                                </tr>
                            ))}
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-4 py-12 text-center text-text-muted font-plus-jakarta">
                                        No problems match your filters. Try adjusting your search.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
