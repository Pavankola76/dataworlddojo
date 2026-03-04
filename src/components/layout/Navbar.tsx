"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, Menu, Zap, LogOut, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { SearchModal } from "@/components/layout/SearchModal";
import { useAuth } from "@/lib/auth-context";
import { useState } from "react";

const NAV_LINKS = [
    { name: "Topics", href: "/topics" },
    { name: "Practice", href: "/practice" },
    { name: "News", href: "/news" },
    { name: "Materials", href: "/materials" },
    { name: "Interview", href: "/interview" },
    { name: "Blog", href: "/blog" },
];

export function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { user, logout } = useAuth();
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-bg-primary/90 backdrop-blur-md shadow-sm transition-all duration-300">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-8">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="bg-accent-crimson text-white p-1 rounded font-bold text-sm group-hover:bg-red-700 transition-colors">
                            🥋
                        </div>
                        <span className="font-outfit font-bold text-xl tracking-tight">
                            <span className="text-text-primary">Data</span>
                            <span className="text-accent-crimson">World</span>
                            <span className="text-text-primary">Dojo</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-6">
                        {NAV_LINKS.map((link) => {
                            const isActive = pathname?.startsWith(link.href);
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        "text-sm font-semibold transition-colors relative group py-2",
                                        isActive ? "text-accent-crimson" : "text-text-muted hover:text-accent-crimson"
                                    )}
                                >
                                    {link.name}
                                    {/* Animated underline */}
                                    <span className={cn(
                                        "absolute bottom-0 left-0 w-full h-[2px] bg-accent-crimson origin-left transition-transform duration-300 ease-out",
                                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                                    )} />
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                <div className="flex items-center gap-4">
                    <div className="hidden md:block">
                        <SearchModal triggerClass="h-9 w-64 justify-between bg-bg-tertiary border-border focus:border-red-300 hover:border-red-200 hover:bg-bg-secondary text-text-muted px-3 font-plus-jakarta transition-all" />
                    </div>

                    <Button variant="ghost" size="icon" className="md:hidden text-text-secondary hover:text-accent-crimson hover:bg-red-50">
                        <Search className="h-5 w-5" />
                    </Button>

                    {/* Desktop Auth Section */}
                    {user ? (
                        <>
                            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-red-50 border border-red-100 rounded-full cursor-help group transition-all hover:bg-red-100">
                                <span className="text-accent-crimson text-xs font-bold flex items-center gap-1">
                                    <Zap className="w-3.5 h-3.5 fill-accent-crimson text-accent-crimson group-hover:scale-110 transition-transform" /> 12
                                </span>
                            </div>
                            <div className="relative hidden sm:block">
                                <button onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)} className="flex items-center gap-2 hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-accent-crimson rounded-full p-1">
                                    <div className="w-8 h-8 rounded-full bg-accent-crimson text-white flex items-center justify-center font-outfit font-bold text-sm shadow-sm">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                </button>
                                {isProfileMenuOpen && (
                                    <>
                                        <div className="fixed inset-0 z-40" onClick={() => setIsProfileMenuOpen(false)} />
                                        <div className="absolute right-0 mt-2 w-56 bg-white border border-border-light rounded-xl shadow-lg py-2 z-50 animate-in fade-in slide-in-from-top-2">
                                            <div className="px-4 py-2 border-b border-border-light mb-1">
                                                <p className="text-sm font-outfit font-bold text-text-primary truncate">{user.name}</p>
                                                <p className="text-xs text-text-muted truncate mt-0.5">{user.email}</p>
                                            </div>
                                            <div className="px-2 py-1">
                                                <Link href="/dashboard" className="flex items-center w-full px-2 py-2 text-sm text-text-secondary hover:bg-red-50 hover:text-accent-crimson rounded-md transition-colors font-plus-jakarta" onClick={() => setIsProfileMenuOpen(false)}>
                                                    <LayoutDashboard className="w-4 h-4 mr-2" /> Dashboard
                                                </Link>
                                                <button onClick={() => { logout(); setIsProfileMenuOpen(false); router.push("/"); }} className="flex items-center w-full text-left px-2 py-2 text-sm text-text-secondary hover:bg-red-50 hover:text-accent-crimson rounded-md transition-colors font-plus-jakarta">
                                                    <LogOut className="w-4 h-4 mr-2" /> Sign out
                                                </button>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="hidden sm:flex items-center gap-3">
                            <Link href="/login" className="text-sm font-outfit font-bold text-text-primary hover:text-accent-crimson transition-colors px-2">
                                Log In
                            </Link>
                            <Button asChild className="bg-accent-crimson hover:bg-red-700 text-white border-0 shadow-red font-plus-jakarta font-bold px-5 tracking-wide transition-all hover:shadow-red-lg hover:-translate-y-0.5">
                                <Link href="/register">Create Account</Link>
                            </Button>
                        </div>
                    )}

                    {/* Mobile Menu */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden text-text-secondary hover:text-accent-crimson hover:bg-red-50">
                                <Menu className="h-5 w-5" />
                                <span className="sr-only">Toggle mobile menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] bg-bg-primary border-l border-border flex flex-col">
                            <div className="flex items-center gap-2 mb-8 mt-4 shrink-0">
                                <div className="bg-accent-crimson text-white p-1 rounded font-bold text-sm">🥋</div>
                                <span className="font-outfit font-bold text-xl tracking-tight">
                                    <span className="text-text-primary">Data</span>
                                    <span className="text-accent-crimson">World</span>
                                    <span className="text-text-primary">Dojo</span>
                                </span>
                            </div>
                            <nav className="flex flex-col gap-4 flex-1 overflow-y-auto">
                                {NAV_LINKS.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className="text-lg font-outfit font-semibold text-text-primary hover:text-accent-crimson transition-colors border-b border-border-light pb-3"
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                                <div className="mt-auto pt-6 border-t border-border-light pb-4">
                                    {user ? (
                                        <div className="flex flex-col gap-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-accent-crimson text-white flex items-center justify-center font-outfit font-bold text-lg">
                                                    {user.name.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="font-outfit font-bold text-sm text-text-primary">{user.name}</p>
                                                    <p className="text-xs text-text-muted">{user.email}</p>
                                                </div>
                                            </div>
                                            <Button variant="outline" asChild className="w-full justify-start border-border-light">
                                                <Link href="/dashboard"><LayoutDashboard className="w-4 h-4 mr-2" /> Dashboard</Link>
                                            </Button>
                                            <Button variant="outline" onClick={() => { logout(); router.push("/"); }} className="w-full justify-start border-border-light text-accent-crimson hover:text-red-700 hover:bg-red-50">
                                                <LogOut className="w-4 h-4 mr-2" /> Sign out
                                            </Button>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col gap-3">
                                            <Button variant="outline" asChild className="w-full font-plus-jakarta font-bold border-border-light">
                                                <Link href="/login">Log In</Link>
                                            </Button>
                                            <Button asChild className="w-full bg-accent-crimson hover:bg-red-700 text-white font-plus-jakarta font-bold shadow-red">
                                                <Link href="/register">Create Account</Link>
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </nav>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
