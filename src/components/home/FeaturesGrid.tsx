import { BookOpen, Terminal, Newspaper, Briefcase } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function FeaturesGrid() {
    const features = [
        {
            title: "Interactive Tutorials",
            description: "Step-by-step guides with embedded code examples you can edit and run natively in your browser.",
            icon: BookOpen,
            href: "/topics",
            color: "text-accent-blue",
            glow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
        },
        {
            title: "Practice Labs",
            description: "Hands-on coding challenges with an in-browser Python/SQL compiler. Solve problems directly on site.",
            icon: Terminal,
            href: "/practice",
            color: "text-accent-purple",
            glow: "hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]",
        },
        {
            title: "AI News Feed",
            description: "Curated daily news from top AI and tech sources, automatically updated to keep you in the loop.",
            icon: Newspaper,
            href: "/news",
            color: "text-accent-pink",
            glow: "hover:shadow-[0_0_30px_rgba(236,72,153,0.15)]",
        },
        {
            title: "Interview Prep",
            description: "500+ conceptual and coding questions with solutions for Data Engineer and AI roles.",
            icon: Briefcase,
            href: "/interview",
            color: "text-accent-green",
            glow: "hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]",
        },
    ];

    return (
        <section className="py-24 bg-bg-primary relative">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-space font-bold text-text-primary mb-4 inline-block relative">
                        What We Offer
                        <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-pink rounded-full opacity-50"></div>
                    </h2>
                    <p className="text-text-secondary max-w-2xl mx-auto mt-4 text-lg">
                        Everything you need to master modern data engineering and AI, built into one cohesive platform.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
                    {features.map((feature, idx) => (
                        <Link key={idx} href={feature.href} className="group">
                            <Card className={`h-full bg-bg-secondary/50 backdrop-blur-xl border-border/50 hover:border-border transition-all duration-300 ${feature.glow}`}>
                                <CardHeader>
                                    <div className={`p-3 rounded-xl bg-bg-tertiary w-fit mb-4 ${feature.color}`}>
                                        <feature.icon className="w-6 h-6" />
                                    </div>
                                    <CardTitle className="text-xl font-space text-text-primary group-hover:text-white transition-colors">
                                        {feature.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-text-secondary text-base leading-relaxed mb-4">
                                        {feature.description}
                                    </CardDescription>
                                    <div className={`text-sm font-semibold flex items-center gap-1 ${feature.color} opacity-80 group-hover:opacity-100 transition-opacity`}>
                                        Explore <span className="group-hover:translate-x-1 transition-transform">→</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
