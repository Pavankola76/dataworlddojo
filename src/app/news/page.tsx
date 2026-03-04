"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Clock, ArrowRight, ExternalLink, Flame, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";

const CATEGORIES = ["All", "AI & ML", "Data Engineering", "Cloud"];

const FALLBACK_NEWS = [
    { title: "GPT-5 rumored to support real-time data pipeline debugging", source: "TechCrunch", category: "AI & ML", timeAgo: "2h ago", trending: true, link: "#" },
    { title: "Databricks raises $2B at $63B valuation to build AI supercomputer", source: "The Verge", category: "Data Engineering", timeAgo: "5h ago", trending: true, link: "#" },
    { title: "New Apache Kafka 4.0 removes Zookeeper dependency entirely", source: "Hacker News", category: "Data Engineering", timeAgo: "8h ago", trending: false, link: "#" },
    { title: "Google announces Gemini 3.0 with native SQL understanding", source: "MIT Tech Review", category: "AI & ML", timeAgo: "1d ago", trending: false, link: "#" },
    { title: "AWS launches serverless Spark with pay-per-query pricing", source: "TechCrunch", category: "Cloud", timeAgo: "1d ago", trending: false, link: "#" },
    { title: "Open-source dbt alternative gains 10k GitHub stars in a week", source: "Hacker News", category: "Data Engineering", timeAgo: "2d ago", trending: false, link: "#" },
    { title: "Meta releases Llama 4 with 128k context window", source: "The Verge", category: "AI & ML", timeAgo: "2d ago", trending: false, link: "#" },
    { title: "Snowflake announces native Python UDFs with GPU support", source: "TechCrunch", category: "Cloud", timeAgo: "3d ago", trending: false, link: "#" },
    { title: "Vector databases surpass $5B market cap in 2025", source: "MIT Tech Review", category: "AI & ML", timeAgo: "3d ago", trending: false, link: "#" },
    { title: "Apache Airflow 3.0 ships with built-in dbt integration", source: "Hacker News", category: "Data Engineering", timeAgo: "4d ago", trending: false, link: "#" },
    { title: "Google Cloud launches BigQuery Continuous SQL for streaming", source: "Google Cloud", category: "Cloud", timeAgo: "4d ago", trending: false, link: "#" },
    { title: "Anthropic's Claude achieves 95% on SWE-bench coding benchmark", source: "TechCrunch", category: "AI & ML", timeAgo: "5d ago", trending: false, link: "#" },
];

type NewsItem = { title: string; source: string; category: string; timeAgo: string; trending: boolean; link: string };

export default function NewsPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [news, setNews] = useState<NewsItem[]>(FALLBACK_NEWS);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            try {
                const res = await fetch("/api/news");
                if (res.ok) {
                    const data = await res.json();
                    if (data.length > 0) setNews(data);
                }
            } catch { /* use fallback */ }
            setLoading(false);
        })();
    }, []);

    const filtered = activeCategory === "All" ? news : news.filter((n) => n.category === activeCategory);

    return (
        <div className="min-h-screen bg-bg-primary">
            {/* Header */}
            <div className="bg-bg-dark text-white py-12 border-b-4 border-accent-crimson">
                <div className="container mx-auto px-4 md:px-6">
                    <h1 className="text-3xl md:text-4xl font-outfit font-bold mb-2 flex items-center gap-3">
                        <Flame className="w-8 h-8 text-accent-crimson fill-accent-crimson" /> AI & Tech News
                    </h1>
                    <p className="text-white/70 font-plus-jakarta text-lg">Live feed from TechCrunch, Hacker News, The Verge & more — refreshed every 30 minutes.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-6 py-8">
                {/* Category Tabs */}
                <div className="flex gap-2 flex-wrap mb-8 border-b border-border-light pb-4">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-outfit font-bold transition-all ${activeCategory === cat
                                ? "bg-accent-crimson text-white shadow-red"
                                : "bg-bg-tertiary text-text-muted hover:bg-red-50 hover:text-accent-crimson"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Loading state */}
                {loading && (
                    <div className="flex items-center justify-center py-12 gap-3 text-text-muted">
                        <Loader2 className="w-5 h-5 animate-spin" /> Fetching latest news...
                    </div>
                )}

                {/* News Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((item, idx) => (
                        <a
                            key={idx}
                            href={item.link || "#"}
                            target={item.link && item.link !== "#" ? "_blank" : undefined}
                            rel="noopener noreferrer"
                            className="bg-white border border-border-light rounded-xl p-6 shadow-sm hover:shadow-md hover:border-red-200 transition-all group flex flex-col no-underline"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <Badge variant="secondary" className="text-xs bg-bg-tertiary text-text-muted border-0 font-outfit font-bold">{item.source}</Badge>
                                {item.trending && (
                                    <Badge className="text-xs bg-accent-crimson text-white border-0 font-bold">🔥 Trending</Badge>
                                )}
                            </div>
                            <h3 className="font-outfit font-bold text-lg text-text-primary mb-3 leading-snug group-hover:text-accent-crimson transition-colors flex-1">
                                {item.title}
                            </h3>
                            <div className="flex items-center justify-between pt-4 border-t border-border-light mt-auto">
                                <span className="flex items-center gap-1 text-xs text-text-muted font-jetbrains">
                                    <Clock className="w-3 h-3" /> {item.timeAgo}
                                </span>
                                <span className="text-accent-crimson font-outfit font-bold text-sm flex items-center gap-1 hover:underline">
                                    Read <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>

            {/* Newsletter Section */}
            <div className="bg-bg-dark py-16 border-t-4 border-accent-crimson mt-12">
                <div className="container mx-auto px-4 md:px-6 text-center max-w-xl">
                    <h2 className="text-2xl font-outfit font-bold text-white mb-3">Stay in the Loop</h2>
                    <p className="text-white/60 font-plus-jakarta mb-6">Get the top 5 AI & data stories delivered to your inbox every morning.</p>
                    <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                        <Input placeholder="you@company.com" className="bg-white/10 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-accent-crimson" />
                        <Button className="bg-accent-crimson hover:bg-red-700 text-white font-outfit font-bold shrink-0 shadow-red">Subscribe</Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
