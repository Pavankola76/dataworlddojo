import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const PLACEHOLDER_NEWS = [
    {
        source: "TechCrunch AI",
        title: "Databricks launches new automated pipeline generator",
        excerpt: "The feature aims to significantly reduce the boilerplate code required to set up basic bronze-silver-gold architectures.",
        time: "2 hours ago",
        active: true
    },
    {
        source: "The Verge AI",
        title: "Meta's new Llama 4 emphasizes highly structured JSON outputs",
        excerpt: "Initial benchmarks show a 99% adherence rate to complex JSON schemas, making it ideal for data extraction tasks.",
        time: "5 hours ago",
        active: false
    },
    {
        source: "Hacker News",
        title: "Show HN: I built a pure-WASM PostgreSQL engine for the browser",
        excerpt: "Running full analytical queries entirely client-side without any server infrastructure using PGlite.",
        time: "1 day ago",
        active: false
    }
];

export function NewsPreview() {
    return (
        <section className="py-24 bg-bg-dark border-t border-accent-crimson/20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-4 flex items-center gap-3">
                            <span className="text-accent-crimson shrink-0">🔥</span> Latest in AI & Tech
                        </h2>
                        <p className="text-white/70 text-lg max-w-2xl font-plus-jakarta">
                            Curated news directly from TechCrunch, Hacker News, and MIT Tech Review.
                        </p>
                    </div>
                    <Button variant="outline" className="hidden md:flex border-white/20 text-white hover:bg-white hover:text-black font-outfit font-semibold transition-all" asChild>
                        <Link href="/news">View All News</Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {PLACEHOLDER_NEWS.map((news, idx) => (
                        <div key={idx} className="bg-bg-dark-card border border-white/10 hover:border-accent-crimson/50 transition-colors flex flex-col rounded-xl overflow-hidden group">
                            <div className="p-6 flex flex-col flex-1 justify-between">
                                <div>
                                    <div className="flex justify-between items-start mb-4">
                                        <Badge variant="secondary" className="bg-white/10 text-white/90 hover:bg-white/20 border-0 font-outfit">
                                            {news.source}
                                        </Badge>
                                        <span className="flex items-center gap-1 text-xs text-white/50 font-jetbrains">
                                            <Clock className="w-3 h-3" /> {news.time}
                                        </span>
                                    </div>

                                    <h3 className="font-outfit font-bold text-xl text-white mb-3 leading-snug group-hover:text-accent-crimson transition-colors">
                                        {news.title}
                                    </h3>

                                    <p className="text-white/60 text-sm leading-relaxed mb-6 font-plus-jakarta">
                                        {news.excerpt}
                                    </p>
                                </div>

                                <div className="mt-auto">
                                    <Link href="/news" className="text-accent-crimson font-outfit font-bold text-sm flex items-center group-hover:underline">
                                        Read Article <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-black font-outfit font-semibold transition-all w-full" asChild>
                        <Link href="/news">View All News</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
