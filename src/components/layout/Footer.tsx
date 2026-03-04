"use client";

import Link from "next/link";
import { Github, Twitter, Linkedin, Youtube, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
    return (
        <footer className="border-t-4 border-t-accent-crimson bg-bg-dark mt-auto relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="bg-white text-accent-crimson p-1 rounded font-bold text-sm">🥋</div>
                            <span className="font-outfit font-bold text-2xl tracking-tight">
                                <span className="text-white">Data</span>
                                <span className="text-accent-crimson">Dojo</span>
                            </span>
                        </div>
                        <p className="text-text-muted text-sm leading-relaxed max-w-sm">
                            Level up your data engineering skills. Master Python, SQL, and AI with interactive practice problems from real FAANG interviews.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="p-2 rounded-full bg-white/5 text-text-muted hover:text-white hover:bg-accent-crimson transition-all">
                                <Twitter className="h-4 w-4" />
                            </Link>
                            <Link href="#" className="p-2 rounded-full bg-white/5 text-text-muted hover:text-white hover:bg-accent-crimson transition-all">
                                <Github className="h-4 w-4" />
                            </Link>
                            <Link href="#" className="p-2 rounded-full bg-white/5 text-text-muted hover:text-white hover:bg-accent-crimson transition-all">
                                <Linkedin className="h-4 w-4" />
                            </Link>
                            <Link href="#" className="p-2 rounded-full bg-white/5 text-text-muted hover:text-white hover:bg-accent-crimson transition-all">
                                <Youtube className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-outfit font-bold border-l-2 border-accent-crimson pl-3 text-white mb-6 tracking-wide">QUICK LINKS</h4>
                        <ul className="space-y-3 text-sm text-text-muted">
                            <li><Link href="/" className="hover:text-accent-crimson hover:translate-x-1 transition-all inline-block">Home</Link></li>
                            <li><Link href="/topics" className="hover:text-accent-crimson hover:translate-x-1 transition-all inline-block">Explore Topics</Link></li>
                            <li><Link href="/practice" className="hover:text-accent-crimson hover:translate-x-1 transition-all inline-block">Interactive Practice</Link></li>
                            <li><Link href="/news" className="hover:text-accent-crimson hover:translate-x-1 transition-all inline-block">AI & Tech News</Link></li>
                            <li><Link href="/interview" className="hover:text-accent-crimson hover:translate-x-1 transition-all inline-block">Interview Prep</Link></li>
                            <li><Link href="/blog" className="hover:text-accent-crimson hover:translate-x-1 transition-all inline-block">Blog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-outfit font-bold border-l-2 border-accent-crimson pl-3 text-white mb-6 tracking-wide">LEARNING PATHS</h4>
                        <ul className="space-y-3 text-sm text-text-muted">
                            <li><Link href="/topics/sql" className="hover:text-white transition-colors group flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent-sky group-hover:scale-150 transition-transform"></div>SQL Mastery</Link></li>
                            <li><Link href="/topics/python" className="hover:text-white transition-colors group flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent-sky group-hover:scale-150 transition-transform"></div>Python for Data</Link></li>
                            <li><Link href="/topics/pyspark" className="hover:text-white transition-colors group flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent-orange group-hover:scale-150 transition-transform"></div>PySpark & Spark</Link></li>
                            <li><Link href="/topics/data-engineering" className="hover:text-white transition-colors group flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent-teal group-hover:scale-150 transition-transform"></div>Data Engineering</Link></li>
                            <li><Link href="/topics/llms" className="hover:text-white transition-colors group flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400 group-hover:scale-150 transition-transform"></div>LLMs & Prompting</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-outfit font-bold border-l-2 border-accent-crimson pl-3 text-white mb-6 tracking-wide">STAY SHARP</h4>
                        <p className="text-sm text-text-muted mb-4 leading-relaxed">Join 5,000+ data engineers getting weekly interview questions and optimization tips.</p>
                        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                            <div className="flex gap-2">
                                <Input
                                    type="email"
                                    placeholder="name@company.com"
                                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-accent-crimson font-plus-jakarta"
                                />
                                <Button type="submit" size="icon" className="bg-accent-crimson hover:bg-red-700 text-white shrink-0 shadow-red">
                                    <Mail className="h-4 w-4" />
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-text-muted font-medium">
                        &copy; {new Date().getFullYear()} Data World Dojo. Built with <span className="text-accent-crimson hover:scale-125 inline-block transition-transform">❤️</span> by Pavan.
                    </p>
                    <div className="flex gap-6 text-sm text-text-muted">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
