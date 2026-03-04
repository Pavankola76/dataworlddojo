"use client";

import { useState, useEffect } from "react";
import { useCodeExecution } from "@/hooks/useCodeExecution";
import { CodeEditor } from "@/components/practice/CodeEditor";
import problemsData from "@/content/practice/problems.json";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, RotateCcw, CheckCircle2, Terminal, Lightbulb, BookOpen } from "lucide-react";
import Link from "next/link";
import { use } from "react";

export default function PracticeLab({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const problem = problemsData.find(p => p.id === id);

    const [code, setCode] = useState(problem?.starterCode || "");
    const [activeTab, setActiveTab] = useState("description");
    const [hintsRevealed, setHintsRevealed] = useState(0);
    const [showSolution, setShowSolution] = useState(false);

    const { runCode, isRunning, result } = useCodeExecution();

    // Reset if problem changes
    useEffect(() => {
        if (problem) {
            setCode(problem.starterCode);
        }
    }, [problem]);

    if (!problem) {
        return <div className="p-12 text-center">Problem not found.</div>;
    }

    const handleRun = () => {
        setActiveTab("console");
        runCode(code, problem.topic, problem.testCases);
    };

    const handleReset = () => {
        setCode(problem.starterCode);
        setShowSolution(false);
    };

    const toggleSolution = () => {
        setShowSolution(!showSolution);
        if (!showSolution) {
            setCode(problem.solution);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-4rem)] bg-bg-primary overflow-hidden">
            {/* Top Bar */}
            <div className="h-14 border-b border-border/50 bg-bg-secondary flex items-center justify-between px-4 shrink-0">
                <div className="flex items-center gap-4">
                    <Link href="/practice" className="text-text-tertiary hover:text-white transition-colors text-sm font-medium">
                        ← Back
                    </Link>
                    <div className="w-px h-6 bg-border"></div>
                    <div className="flex items-center gap-3">
                        <h1 className="font-space font-bold text-text-primary">{problem.title}</h1>
                        <Badge variant="outline" className="text-[10px] bg-bg-primary border-border">
                            {problem.difficulty}
                        </Badge>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={handleReset} className="h-8 bg-bg-tertiary border-border text-text-secondary hover:text-white">
                        <RotateCcw className="w-3.5 h-3.5 mr-2" />
                        Reset
                    </Button>
                    <Button size="sm" onClick={handleRun} disabled={isRunning} className="h-8 bg-accent-green hover:bg-accent-green/90 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                        {isRunning ? (
                            <span className="animate-pulse flex items-center"><Terminal className="w-3.5 h-3.5 mr-2" /> Running...</span>
                        ) : (
                            <><Play className="w-3.5 h-3.5 mr-2" /> Run Code</>
                        )}
                    </Button>
                </div>
            </div>

            {/* Main Workspace */}
            {/* @ts-ignore */}
            <ResizablePanelGroup direction={"horizontal" as any} className="flex-1">
                {/* Left Pane: Instructions */}
                <ResizablePanel defaultSize={35} minSize={25} maxSize={50} className="bg-bg-primary flex flex-col">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col h-full">
                        <div className="px-4 border-b border-border/50 bg-bg-secondary/50 pt-2 shrink-0">
                            <TabsList className="bg-transparent border-b-0 w-full justify-start h-10 p-0 rounded-none gap-6">
                                <TabsTrigger value="description" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-accent-blue rounded-none px-0 tracking-wide text-xs uppercase font-semibold h-full">
                                    <BookOpen className="w-3.5 h-3.5 mr-2" /> Description
                                </TabsTrigger>
                                <TabsTrigger value="console" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-accent-blue rounded-none px-0 tracking-wide text-xs uppercase font-semibold h-full relative">
                                    <Terminal className="w-3.5 h-3.5 mr-2" /> Console
                                    {result && activeTab !== "console" && (
                                        <span className="absolute top-2 -right-2 w-2 h-2 rounded-full bg-accent-pink"></span>
                                    )}
                                </TabsTrigger>
                            </TabsList>
                        </div>

                        <div className="flex-1 overflow-y-auto custom-scrollbar">
                            <TabsContent value="description" className="p-6 m-0 h-full">
                                <div className="prose prose-invert prose-sm max-w-none">
                                    <div dangerouslySetInnerHTML={{ __html: problem.description.replace(/\n/g, "<br/>").replace(/`(.*?)`/g, "<code class='bg-bg-tertiary px-1 rounded text-accent-pink font-mono text-xs'>$1</code>") }} />

                                    {/* Hints Section */}
                                    <div className="mt-8 space-y-4">
                                        <h3 className="text-text-primary font-space font-semibold flex items-center gap-2">
                                            <Lightbulb className="w-4 h-4 text-accent-orange" /> Hints
                                        </h3>
                                        {problem.hints.map((hint: string, idx: number) => (
                                            <div key={idx} className="border border-border/50 rounded-lg overflow-hidden bg-bg-secondary/30">
                                                {hintsRevealed > idx ? (
                                                    <div className="p-4 text-sm text-text-secondary border-l-2 border-accent-orange bg-accent-orange/5">
                                                        {hint}
                                                    </div>
                                                ) : (
                                                    <button
                                                        onClick={() => setHintsRevealed(idx + 1)}
                                                        className="w-full p-3 text-sm text-text-tertiary hover:text-text-secondary hover:bg-bg-tertiary/50 transition-colors text-left"
                                                    >
                                                        Show Hint {idx + 1}
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>

                                    {/* Solution Toggle */}
                                    <div className="mt-8 pt-6 border-t border-border/50">
                                        <button
                                            onClick={toggleSolution}
                                            className="text-sm font-medium text-text-secondary hover:text-white transition-colors underline underline-offset-4 decoration-border hover:decoration-white"
                                        >
                                            {showSolution ? "Hide Solution" : "Stuck? View Solution"}
                                        </button>
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="console" className="p-0 m-0 h-full flex flex-col bg-[#0a0a0f]">
                                <div className="flex items-center justify-between px-4 py-2 border-b border-border/30 bg-bg-secondary/80 text-xs font-mono text-text-tertiary shrink-0">
                                    <span>Output</span>
                                    {result && <span>{result.executionTimeMs}ms</span>}
                                </div>
                                <div className="flex-1 p-4 overflow-y-auto font-mono text-sm">
                                    {!result && !isRunning && (
                                        <div className="text-text-tertiary italic">Run your code to see output here.</div>
                                    )}
                                    {isRunning && (
                                        <div className="text-accent-blue animate-pulse">Executing...</div>
                                    )}
                                    {result && result.error && (
                                        <div className="text-accent-pink whitespace-pre-wrap">{result.error}</div>
                                    )}
                                    {result && !result.error && (
                                        <div className="text-text-primary whitespace-pre-wrap">
                                            {result.output}
                                        </div>
                                    )}
                                </div>
                            </TabsContent>
                        </div>
                    </Tabs>
                </ResizablePanel>

                <ResizableHandle className="w-1 bg-border hover:bg-accent-blue transition-colors" />

                {/* Right Pane: Code Editor */}
                <ResizablePanel defaultSize={65} className="bg-[#0d0d12]">
                    <div className="h-full w-full pt-2">
                        <CodeEditor
                            language={problem.topic}
                            value={code}
                            onChange={(val) => setCode(val || "")}
                        />
                    </div>
                </ResizablePanel>
            </ResizablePanelGroup>
        </div>
    );
}
