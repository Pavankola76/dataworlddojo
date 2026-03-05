"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { getPythonProblemById } from "@/content/problems/python";
import { runPython, type PythonRunResult } from "@/lib/python-runner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { RotateCcw, Lightbulb, Copy, ChevronDown, ChevronUp, Eye, CheckCircle2, Play, XCircle } from "lucide-react";
import dynamic from "next/dynamic";

const MonacoEditor = dynamic(
    () => import("@monaco-editor/react").then((mod) => mod.default),
    { ssr: false, loading: () => <div className="h-full w-full bg-bg-code animate-pulse" /> }
);

const diffColor: Record<string, string> = {
    Easy: "bg-accent-emerald text-white",
    Medium: "bg-accent-amber text-white",
    Hard: "bg-accent-crimson text-white",
};

export default function PythonProblemPage() {
    const params = useParams();
    const slug = params?.slug as string;
    const problem = getPythonProblemById(slug);

    const [code, setCode] = useState(problem?.starterCode ?? "");
    const [activeHint, setActiveHint] = useState(-1);
    const [showSolution, setShowSolution] = useState(false);
    const [copied, setCopied] = useState(false);
    const [isRunning, setIsRunning] = useState(false);
    const [result, setResult] = useState<PythonRunResult | null>(null);

    useEffect(() => {
        if (problem) setCode(problem.starterCode);
    }, [problem]);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleRun = async () => {
        setIsRunning(true);
        setResult(null);
        const res = await runPython(code);
        setResult(res);
        setIsRunning(false);
    };

    if (!problem) {
        return (
            <div className="min-h-screen bg-bg-primary flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-outfit font-bold text-text-primary mb-2">Problem not found</h1>
                    <p className="text-text-muted font-plus-jakarta">The problem &quot;{slug}&quot; does not exist.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-bg-primary">
            {/* Header bar */}
            <div className="bg-bg-dark border-b border-border-dark px-4 py-3 flex items-center gap-4 flex-wrap">
                <span className="text-text-muted text-sm font-outfit">{problem.company}</span>
                <h1 className="text-white font-outfit font-bold text-lg truncate max-w-md">{problem.title}</h1>
                <Badge className={cn("text-xs font-bold border-0", diffColor[problem.difficulty])}>{problem.difficulty}</Badge>
                <div className="flex flex-wrap gap-1 ml-auto">
                    {problem.topics.map((t) => (
                        <Badge key={t} variant="secondary" className="text-xs bg-white/10 text-white/70 border-0">{t}</Badge>
                    ))}
                </div>
            </div>

            <div className="flex flex-col lg:flex-row h-[calc(100vh-120px)]">
                {/* Left panel — Description */}
                <div className="lg:w-1/2 overflow-y-auto border-r border-border-light p-6">
                    <h2 className="text-xl font-outfit font-bold text-text-primary mb-4">Problem Description</h2>
                    <p className="text-text-secondary font-plus-jakarta leading-relaxed mb-6">{problem.description}</p>

                    {/* Examples */}
                    <h3 className="text-lg font-outfit font-bold text-text-primary mb-3">Examples</h3>
                    {problem.examples.map((ex, i) => (
                        <div key={i} className="bg-bg-secondary border border-border-light rounded-lg p-4 mb-4">
                            <div className="mb-2">
                                <span className="text-xs font-outfit font-bold text-text-muted uppercase">Input:</span>
                                <pre className="text-sm font-jetbrains text-text-primary mt-1 whitespace-pre-wrap">{ex.input}</pre>
                            </div>
                            <div className="mb-2">
                                <span className="text-xs font-outfit font-bold text-text-muted uppercase">Output:</span>
                                <pre className="text-sm font-jetbrains text-violet-600 mt-1 whitespace-pre-wrap">{ex.output}</pre>
                            </div>
                            {ex.explanation && (
                                <div>
                                    <span className="text-xs font-outfit font-bold text-text-muted uppercase">Explanation:</span>
                                    <p className="text-sm font-plus-jakarta text-text-secondary mt-1">{ex.explanation}</p>
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Hints */}
                    <h3 className="text-lg font-outfit font-bold text-text-primary mb-3 mt-6">💡 Hints</h3>
                    <div className="space-y-2 mb-6">
                        {problem.hints.map((hint, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveHint(activeHint === i ? -1 : i)}
                                className="w-full text-left"
                            >
                                <div className="bg-bg-secondary border border-border-light rounded-lg p-3 hover:border-violet-300 transition-colors">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-outfit font-semibold text-text-primary">Hint {i + 1}</span>
                                        {activeHint === i ? <ChevronUp className="w-4 h-4 text-text-muted" /> : <ChevronDown className="w-4 h-4 text-text-muted" />}
                                    </div>
                                    {activeHint === i && (
                                        <p className="text-sm font-plus-jakarta text-text-secondary mt-2">{hint}</p>
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Solution */}
                    <div className="border-t border-border-light pt-6">
                        <button
                            onClick={() => setShowSolution(!showSolution)}
                            className="flex items-center gap-2 text-violet-600 hover:text-violet-700 font-outfit font-bold text-sm transition-colors"
                        >
                            <Eye className="w-4 h-4" />
                            {showSolution ? "Hide Solution" : "Show Solution"}
                        </button>
                        {showSolution && (
                            <div className="mt-4 bg-violet-50 border border-violet-200 rounded-lg p-4">
                                <pre className="text-sm font-jetbrains text-text-primary whitespace-pre-wrap mb-4 overflow-x-auto">{problem.solution.code}</pre>
                                <div className="border-t border-violet-200 pt-3">
                                    <h4 className="text-sm font-outfit font-bold text-text-primary mb-1">Explanation</h4>
                                    <p className="text-sm font-plus-jakarta text-text-secondary">{problem.solution.explanation}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right panel — Editor */}
                <div className="lg:w-1/2 flex flex-col">
                    <div className="flex-1 min-h-0">
                        <MonacoEditor
                            height="100%"
                            language="python"
                            theme="vs-dark"
                            value={code}
                            onChange={(v) => setCode(v ?? "")}
                            options={{
                                minimap: { enabled: false },
                                fontSize: 14,
                                fontFamily: "'JetBrains Mono', monospace",
                                lineNumbers: "on",
                                padding: { top: 16 },
                                scrollBeyondLastLine: false,
                                wordWrap: "on",
                                tabSize: 4,
                            }}
                        />
                    </div>

                    {/* Action bar */}
                    <div className="bg-bg-dark border-y border-border-dark p-3 flex items-center gap-3 shrink-0">
                        <Button
                            size="sm"
                            onClick={handleRun}
                            disabled={isRunning}
                            className="bg-violet-600 hover:bg-violet-700 text-white font-outfit font-bold shadow-md hover:shadow-lg transition-all"
                        >
                            <Play className="w-4 h-4 mr-1" /> {isRunning ? "Running..." : "Run Code"}
                        </Button>
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={() => { if (problem) setCode(problem.starterCode); }}
                            className="border-border-dark text-white/70 hover:text-white hover:bg-white/10"
                        >
                            <RotateCcw className="w-4 h-4 mr-1" /> Reset
                        </Button>
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={handleCopy}
                            className="border-border-dark text-white/70 hover:text-white hover:bg-white/10"
                        >
                            {copied ? <CheckCircle2 className="w-4 h-4 mr-1 text-accent-emerald" /> : <Copy className="w-4 h-4 mr-1" />}
                            {copied ? "Copied!" : "Copy"}
                        </Button>
                        <div className="ml-auto text-white/40 text-xs font-jetbrains hidden sm:block">
                            Python • Powered by Pyodide
                        </div>
                    </div>

                    {/* Output Panel */}
                    <div className="h-[200px] md:h-[250px] overflow-y-auto bg-bg-code custom-scrollbar shrink-0">
                        {result && (
                            <div className={cn("px-4 py-2 border-b border-border-dark text-sm font-outfit font-bold", result.error ? "bg-accent-crimson text-white" : "bg-accent-emerald text-white")}>
                                {result.error ? (
                                    <span className="flex items-center gap-2"><XCircle className="w-4 h-4" /> Error ({result.executionTimeMs.toFixed(0)}ms)</span>
                                ) : (
                                    <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Execution Successful ({result.executionTimeMs.toFixed(0)}ms)</span>
                                )}
                            </div>
                        )}
                        <div className="p-4">
                            {!result ? (
                                <p className="text-white/40 text-sm font-jetbrains">Output will appear here...</p>
                            ) : (
                                <div className="space-y-4">
                                    {result.output && (
                                        <div>
                                            <h4 className="text-xs font-outfit font-bold text-white/50 uppercase mb-2">Standard Output</h4>
                                            <pre className="text-sm font-jetbrains text-white/90 whitespace-pre-wrap">{result.output}</pre>
                                        </div>
                                    )}
                                    {result.error && (
                                        <div>
                                            <h4 className="text-xs font-outfit font-bold text-white/50 uppercase mb-2">Exception</h4>
                                            <pre className="text-sm font-jetbrains text-accent-crimson whitespace-pre-wrap">{result.error}</pre>
                                        </div>
                                    )}
                                    {!result.output && !result.error && (
                                        <p className="text-sm font-jetbrains text-white/40">No output.</p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
