"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, LogIn, Github } from "lucide-react";

export default function LoginPage() {
    const { login } = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPw, setShowPw] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        const res = await login(email, password);
        setLoading(false);
        if (res.ok) router.push("/");
        else setError(res.error || "Login failed");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-bg-primary px-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <div className="bg-accent-crimson text-white p-1.5 rounded font-bold text-lg">🥋</div>
                        <span className="text-2xl font-outfit font-bold text-text-primary">Data<span className="text-accent-crimson">World</span>Dojo</span>
                    </div>
                    <h1 className="text-3xl font-outfit font-bold text-text-primary mb-2">Welcome Back</h1>
                    <p className="text-text-muted font-plus-jakarta">Log in to continue your training</p>
                </div>

                <div className="bg-white border border-border-light rounded-2xl p-8 shadow-lg">
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-accent-crimson rounded-lg p-3 mb-6 text-sm font-plus-jakarta">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-outfit font-bold text-text-primary mb-1.5">Email</label>
                            <Input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@company.com"
                                required
                                className="border-border-light focus-visible:ring-accent-crimson"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-outfit font-bold text-text-primary mb-1.5">Password</label>
                            <div className="relative">
                                <Input
                                    type={showPw ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    className="border-border-light focus-visible:ring-accent-crimson pr-10"
                                />
                                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary">
                                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                        <Button type="submit" disabled={loading} className="w-full bg-accent-crimson hover:bg-red-700 text-white font-outfit font-bold shadow-red h-11">
                            <LogIn className="w-4 h-4 mr-2" /> {loading ? "Logging in..." : "Log In"}
                        </Button>
                    </form>

                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border-light" /></div>
                        <div className="relative flex justify-center text-xs"><span className="bg-white px-2 text-text-muted font-outfit">or</span></div>
                    </div>

                    <Button variant="outline" className="w-full border-border-light hover:border-text-muted font-outfit font-bold h-11" disabled>
                        <Github className="w-4 h-4 mr-2" /> Continue with GitHub <span className="text-xs text-text-muted ml-2">(Coming Soon)</span>
                    </Button>
                </div>

                <p className="text-center text-sm text-text-muted font-plus-jakarta mt-6">
                    Don&apos;t have an account? <Link href="/register" className="text-accent-crimson font-bold hover:underline">Create one</Link>
                </p>
            </div>
        </div>
    );
}
