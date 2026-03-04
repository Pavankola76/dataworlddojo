"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Clock, ArrowRight, BookOpen } from "lucide-react";

const BLOG_POSTS = [
    {
        slug: "why-sql-is-still-king",
        title: "Why SQL Is Still King in 2026",
        excerpt: "Despite the rise of NoSQL, graph databases, and AI-powered querying, SQL remains the most in-demand skill for data professionals. Here's why.",
        date: "Feb 20, 2026",
        readTime: "8 min",
        category: "Career",
    },
    {
        slug: "building-cdc-pipeline",
        title: "Building a Real-Time CDC Pipeline with Debezium & Kafka",
        excerpt: "A step-by-step guide to capturing database changes in real-time and streaming them to your data warehouse.",
        date: "Feb 15, 2026",
        readTime: "12 min",
        category: "Data Engineering",
    },
    {
        slug: "window-functions-cheatsheet",
        title: "The Ultimate Window Functions Cheat Sheet",
        excerpt: "ROW_NUMBER, RANK, LAG, LEAD, and more — every window function you need with practical examples.",
        date: "Feb 10, 2026",
        readTime: "6 min",
        category: "SQL",
    },
    {
        slug: "pyspark-optimization-tips",
        title: "10 PySpark Optimization Tips That Actually Work",
        excerpt: "From broadcast joins to salting skewed keys — battle-tested techniques to speed up your Spark jobs.",
        date: "Feb 5, 2026",
        readTime: "10 min",
        category: "PySpark",
    },
];

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-bg-primary">
            {/* Header */}
            <div className="bg-bg-dark text-white py-12 border-b-4 border-accent-crimson">
                <div className="container mx-auto px-4 md:px-6">
                    <h1 className="text-3xl md:text-4xl font-outfit font-bold mb-2 flex items-center gap-3">
                        <BookOpen className="w-8 h-8 text-accent-crimson" /> Blog
                    </h1>
                    <p className="text-white/70 font-plus-jakarta text-lg">Deep dives, tutorials, and career advice for data professionals.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-6 py-12">
                <div className="grid md:grid-cols-2 gap-8">
                    {BLOG_POSTS.map((post) => (
                        <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
                            <div className="bg-white border border-border-light rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-red-200 transition-all h-full flex flex-col">
                                {/* Colored header bar */}
                                <div className="h-2 bg-accent-crimson" />
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex items-center gap-3 mb-4">
                                        <Badge className="text-xs bg-red-50 text-accent-crimson border border-red-100 font-outfit font-bold">{post.category}</Badge>
                                        <span className="flex items-center gap-1 text-xs text-text-muted font-jetbrains">
                                            <Clock className="w-3 h-3" /> {post.readTime}
                                        </span>
                                    </div>

                                    <h2 className="font-outfit font-bold text-xl text-text-primary mb-3 leading-snug group-hover:text-accent-crimson transition-colors">
                                        {post.title}
                                    </h2>

                                    <p className="text-text-secondary font-plus-jakarta text-sm leading-relaxed flex-1 mb-4">
                                        {post.excerpt}
                                    </p>

                                    <div className="flex items-center justify-between pt-4 border-t border-border-light mt-auto">
                                        <span className="text-xs text-text-muted font-jetbrains">{post.date}</span>
                                        <span className="text-accent-crimson font-outfit font-bold text-sm flex items-center gap-1">
                                            Read More <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
