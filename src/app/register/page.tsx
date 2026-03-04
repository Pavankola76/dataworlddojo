"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, UserPlus } from "lucide-react";

export default function RegisterPage() {
    const { register } = useAuth();
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPw, setShowPw] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (password.length < 6) { setError("Password must be at least 6 characters"); return; }
        setLoading(true);
        const res = await register(name, email, password);
        setLoading(false);
        if (res.ok) router.push("/");
        else setError(res.error || "Registration failed");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-bg-primary px-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <div className="bg-accent-crimson text-white p-1.5 rounded font-bold text-lg">🥋</div>
                        <span className="text-2xl font-outfit font-bold text-text-primary">Data<span className="text-accent-crimson">World</span>Dojo</span>
                    </div>
                    <h1 className="text-3xl font-outfit font-bold text-text-primary mb-2">Create Account</h1>
                    <p className="text-text-muted font-plus-jakarta">Start your data mastery journey</p>
                </div>

                <div className="bg-white border border-border-light rounded-2xl p-8 shadow-lg">
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-accent-crimson rounded-lg p-3 mb-6 text-sm font-plus-jakarta">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-outfit font-bold text-text-primary mb-1.5">Full Name</label>
                            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" required className="border-border-light focus-visible:ring-accent-crimson" />
                        </div>
                        <div>
                            <label className="block text-sm font-outfit font-bold text-text-primary mb-1.5">Email</label>
                            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" required className="border-border-light focus-visible:ring-accent-crimson" />
                        </div>
                        <div>
                            <label className="block text-sm font-outfit font-bold text-text-primary mb-1.5">Password</label>
                            <div className="relative">
                                <Input
                                    type={showPw ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Min 6 characters"
                                    required
                                    className="border-border-light focus-visible:ring-accent-crimson pr-10"
                                />
                                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary">
                                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                        <Button type="submit" disabled={loading} className="w-full bg-accent-crimson hover:bg-red-700 text-white font-outfit font-bold shadow-red h-11">
                            <UserPlus className="w-4 h-4 mr-2" /> {loading ? "Creating account..." : "Create Account"}
                        </Button>
                    </form>
                </div>

                <p className="text-center text-sm text-text-muted font-plus-jakarta mt-6">
                    Already have an account? <Link href="/login" className="text-accent-crimson font-bold hover:underline">Log in</Link>
                </p>
            </div>
        </div>
    );
}
