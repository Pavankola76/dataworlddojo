import { Card, CardContent } from "@/components/ui/card";

export function Testimonials() {
    const testimonials = [
        {
            name: "Sarah Jenkins",
            role: "Senior Data Engineer @ TechCorp",
            quote: "The interactive PySpark labs saved me hours of setup time. Being able to practice window functions right in the browser before my interview was a game changer.",
            avatar: "SJ"
        },
        {
            name: "Michael Chen",
            role: "Machine Learning Researcher",
            quote: "Finally, a platform that bridges the gap between raw data engineering and ML. The tutorials are incredibly practical and don't skip the hard pipeline parts.",
            avatar: "MC"
        },
        {
            name: "Elena Rodriguez",
            role: "Junior Analyst to DE",
            quote: "I transitioned from analyst to data engineer in 6 months using DataPavan.dev. The sequential learning paths made complex topics like Kafka and Airflow digestible.",
            avatar: "ER"
        }
    ];

    return (
        <section className="py-24 bg-bg-secondary/10 relative overflow-hidden text-center">
            {/* Background accents */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent-blue/5 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2"></div>
            <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent-purple/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>

            <div className="container mx-auto px-4 relative z-10">
                <h2 className="text-3xl md:text-5xl font-space font-bold text-text-primary mb-4 pb-2">
                    Trusted by the Community
                </h2>
                <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-16">
                    Join thousands of professionals leveling up their data skills.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <Card key={i} className="bg-bg-primary/40 backdrop-blur border-border/40 hover:border-transparent relative group transition-all duration-300">
                            {/* Animated gradient border on hover */}
                            <div className="absolute inset-0 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-pink rounded-xl opacity-0 group-hover:opacity-100 -z-10 blur-[2px] transition-opacity duration-300"></div>
                            <div className="absolute inset-[1px] bg-bg-secondary rounded-xl z-0"></div>

                            <CardContent className="p-8 relative z-10 flex flex-col items-center">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-white font-bold font-space text-lg mb-6 shadow-lg shadow-accent-blue/20">
                                    {t.avatar}
                                </div>
                                <p className="text-text-secondary text-base italic mb-6 leading-relaxed">
                                    "{t.quote}"
                                </p>
                                <div className="mt-auto">
                                    <div className="font-space font-bold text-text-primary">{t.name}</div>
                                    <div className="text-xs text-text-tertiary mt-1">{t.role}</div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
