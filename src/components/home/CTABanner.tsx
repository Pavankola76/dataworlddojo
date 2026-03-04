"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export function CTABanner() {
    return (
        <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)' }}>
            {/* Decorative Grid */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.05]"
                style={{
                    backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
                    backgroundSize: '30px 30px'
                }}
            />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-outfit font-bold text-white mb-6"
                    >
                        Ready to Level Up?
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-white/90 font-plus-jakarta mb-10"
                    >
                        Join thousands of data professionals training on Data World Dojo today.
                    </motion.p>

                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        onSubmit={(e) => e.preventDefault()}
                        className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
                    >
                        <Input
                            type="email"
                            placeholder="Enter your email"
                            className="h-14 bg-white text-black placeholder:text-gray-500 font-plus-jakarta text-lg rounded-xl border-0 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white focus-visible:ring-offset-accent-crimson"
                            required
                        />
                        <Button size="lg" type="submit" className="h-14 bg-white text-accent-crimson hover:bg-gray-100 font-outfit font-bold text-lg px-8 rounded-xl shrink-0 transition-transform hover:-translate-y-0.5 shadow-lg">
                            Get Started Free
                        </Button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}
