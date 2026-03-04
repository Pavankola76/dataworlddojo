"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from "@/components/ui/command";
import { Search, BookOpen, Code2, FileText } from "lucide-react";

const SEARCH_ITEMS = {
    problems: [
        { title: "Retrieve Product Listings Above $100", href: "/practice/sql/amazon-products-above-100", company: "Amazon" },
        { title: "User's Third Transaction", href: "/practice/sql/uber-third-transaction", company: "Uber" },
        { title: "Products Never Purchased", href: "/practice/sql/amazon-products-never-purchased", company: "Amazon" },
        { title: "Year-over-Year Revenue Growth", href: "/practice/sql/amazon-yoy-growth", company: "Amazon" },
        { title: "Rank Top Shows Per Country", href: "/practice/sql/netflix-rank-top-shows", company: "Netflix" },
        { title: "Gaps and Islands Problem", href: "/practice/sql/microsoft-gaps-and-islands", company: "Microsoft" },
    ],
    tutorials: [
        { title: "SQL Mastery", href: "/topics/sql" },
        { title: "PySpark & Spark", href: "/topics/pyspark" },
        { title: "Python for Data", href: "/topics/python" },
        { title: "Data Engineering", href: "/topics/data-engineering" },
        { title: "Machine Learning", href: "/topics/ml" },
    ],
    pages: [
        { title: "Practice Hub", href: "/practice" },
        { title: "SQL Practice", href: "/practice/sql" },
        { title: "AI & Tech News", href: "/news" },
        { title: "Interview Prep", href: "/interview" },
        { title: "Blog", href: "/blog" },
        { title: "About", href: "/about" },
    ],
};

export function SearchModal({ triggerClass }: { triggerClass?: string }) {
    const [open, setOpen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((prev) => !prev);
            }
        };
        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    const handleSelect = useCallback(
        (href: string) => {
            setOpen(false);
            router.push(href);
        },
        [router]
    );

    return (
        <>
            <Button
                variant="outline"
                className={triggerClass}
                onClick={() => setOpen(true)}
            >
                <span className="flex items-center gap-2">
                    <Search className="h-4 w-4" />
                    <span>Search...</span>
                </span>
                <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border border-border-light bg-bg-tertiary px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                    <span className="text-xs">⌘</span>K
                </kbd>
            </Button>

            <CommandDialog open={open} onOpenChange={setOpen} title="Search Data World Dojo" description="Search problems, tutorials, and pages">
                <CommandInput placeholder="Search problems, tutorials, pages..." />
                <CommandList>
                    <CommandEmpty>No results found.</CommandEmpty>
                    <CommandGroup heading="Problems">
                        {SEARCH_ITEMS.problems.map((item) => (
                            <CommandItem
                                key={item.href}
                                onSelect={() => handleSelect(item.href)}
                                className="cursor-pointer"
                            >
                                <Code2 className="mr-2 h-4 w-4 text-accent-crimson" />
                                <span className="font-outfit">{item.title}</span>
                                <span className="ml-auto text-xs text-text-muted font-jetbrains">{item.company}</span>
                            </CommandItem>
                        ))}
                    </CommandGroup>
                    <CommandSeparator />
                    <CommandGroup heading="Tutorials">
                        {SEARCH_ITEMS.tutorials.map((item) => (
                            <CommandItem
                                key={item.href}
                                onSelect={() => handleSelect(item.href)}
                                className="cursor-pointer"
                            >
                                <BookOpen className="mr-2 h-4 w-4 text-accent-sky" />
                                <span className="font-outfit">{item.title}</span>
                            </CommandItem>
                        ))}
                    </CommandGroup>
                    <CommandSeparator />
                    <CommandGroup heading="Pages">
                        {SEARCH_ITEMS.pages.map((item) => (
                            <CommandItem
                                key={item.href}
                                onSelect={() => handleSelect(item.href)}
                                className="cursor-pointer"
                            >
                                <FileText className="mr-2 h-4 w-4 text-text-muted" />
                                <span className="font-outfit">{item.title}</span>
                            </CommandItem>
                        ))}
                    </CommandGroup>
                </CommandList>
            </CommandDialog>
        </>
    );
}
