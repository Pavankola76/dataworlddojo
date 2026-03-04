"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, BookOpen } from "lucide-react";
import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { getTopics } from "@/lib/content-data";

export default function TopicsPage() {
    const [search, setSearch] = useState("");

    // Fetch the canonical topics list
    const topics = getTopics();

    const filtered = useMemo(() => {
        return topics.filter((t) =>
            t.title.toLowerCase().includes(search.toLowerCase()) ||
            t.description.toLowerCase().includes(search.toLowerCase())
        );
    }, [search, topics]);

    return (
        <div className="min-h-screen bg-bg-primary">
            {/* Header */}
            <div className="bg-bg-dark text-white py-12 border-b-4 border-accent-crimson">
                <div className="container mx-auto px-4 md:px-6">
                    <h1 className="text-3xl md:text-4xl font-outfit font-bold mb-2 flex items-center gap-3">
                        <BookOpen className="w-8 h-8 text-accent-crimson" /> Learning Paths
                    </h1>
                    <p className="text-white/70 font-plus-jakarta text-lg">Comprehensive tutorials from fundamentals to advanced mastery.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-6 py-8">
                <div className="relative max-w-md mb-8">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                    <Input
                        placeholder="Search topics..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-10 bg-bg-secondary border-border-light focus-visible:ring-accent-crimson"
                    />
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((topic) => (
                        <Link
                            key={topic.id}
                            href={`/topics/${topic.id}`}
                            className={cn(
                                "group bg-white border border-border-light rounded-xl p-6 shadow-sm hover:shadow-md transition-all border-l-4",
                                `border-l-${topic.color}-500 hover:border-${topic.color}-400`
                            )}
                        >
                            <div className="flex items-start gap-4">
                                <span className="text-4xl bg-bg-tertiary p-3 rounded-xl group-hover:scale-110 transition-transform shrink-0">{topic.icon}</span>
                                <div>
                                    <h3 className="font-outfit font-bold text-lg text-text-primary group-hover:text-accent-crimson transition-colors mb-1">
                                        {topic.title}
                                    </h3>
                                    <div className="flex items-center gap-3 text-sm text-text-muted">
                                        <span className="font-plus-jakarta line-clamp-2">{topic.description}</span>
                                    </div>
                                    <Badge variant="secondary" className="mt-2 text-xs bg-bg-tertiary text-text-muted border-0">{topic.difficulty}</Badge>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
