"use client";

export function StatsCounter() {
    const stats = [
        { label: "Tutorials", value: "200+" },
        { label: "Practice Labs", value: "50+" },
        { label: "Learning Paths", value: "15+" },
        { label: "AI News", value: "Daily" },
    ];

    return (
        <div className="w-full border-y border-border/40 bg-bg-secondary/30 backdrop-blur-sm -mt-20 relative z-20">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-x divide-border/40">
                    {stats.map((stat, i) => (
                        <div key={i} className="flex flex-col border-border/40 space-y-2">
                            <div className="text-3xl md:text-4xl font-space font-bold text-text-primary">
                                {stat.value}
                            </div>
                            <div className="text-sm md:text-base font-medium text-text-tertiary uppercase tracking-wider">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
