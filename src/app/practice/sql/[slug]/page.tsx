"use client";

import { useState, useCallback, useEffect } from "react";
import { useParams } from "next/navigation";
import { getProblemById } from "@/content/problems/sql";
import { runSQL, type QueryResult, type RunResult } from "@/lib/sql-runner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
    Play, RotateCcw, Lightbulb, Copy, CheckCircle2, XCircle, ChevronDown, ChevronUp, Eye,
} from "lucide-react";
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

export default function SQLProblemPage() {
    const params = useParams();
    const slug = params?.slug as string;
    const problem = getProblemById(slug);

    const [code, setCode] = useState(problem?.starterCode?.replace(/\\n/g, "\n") ?? "");
    const [result, setResult] = useState<RunResult | null>(null);
    const [isRunning, setIsRunning] = useState(false);
    const [activeHint, setActiveHint] = useState(-1);
    const [showSolution, setShowSolution] = useState(false);
    const [outputTab, setOutputTab] = useState("output");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (problem) {
            setCode(problem.starterCode.replace(/\\n/g, "\n"));
        }
    }, [problem]);

    const handleRun = useCallback(async () => {
        if (!problem) return;
        setIsRunning(true);
        setResult(null);
        try {
            const res = await runSQL(problem.setupSQL, code, problem.expectedOutput);
            setResult(res);
            setOutputTab(res.allPassed ? "tests" : "output");
        } catch (e: any) {
            setResult({
                output: null,
                error: e.message || String(e),
                executionTimeMs: 0,
                testResults: [],
                allPassed: false,
            });
        }
        setIsRunning(false);
    }, [code, problem]);

    const handleReset = () => {
        if (problem) setCode(problem.starterCode.replace(/\\n/g, "\n"));
        setResult(null);
        setShowSolution(false);
        setActiveHint(-1);
    };

    const handleCopy = async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!problem) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-bg-primary">
                <div className="text-center">
                    <h1 className="text-3xl font-outfit font-bold text-text-primary mb-4">Problem Not Found</h1>
                    <p className="text-text-muted font-plus-jakarta">The problem you&apos;re looking for doesn&apos;t exist.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] bg-bg-primary">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-border-light bg-bg-secondary shrink-0">
                <div className="flex items-center gap-3">
                    <span className="text-sm font-outfit font-bold text-text-muted bg-bg-tertiary px-2 py-1 rounded">{problem.company}</span>
                    <h1 className="font-outfit font-bold text-text-primary text-lg truncate max-w-[300px]">{problem.title}</h1>
                    <Badge className={cn("text-xs font-bold border-0 shrink-0", diffColor[problem.difficulty])}>{problem.difficulty}</Badge>
                </div>
                <div className="flex gap-2">
                    {problem.topics.map((t) => (
                        <Badge key={t} variant="secondary" className="hidden md:inline-flex text-xs bg-bg-tertiary text-text-muted border-0">{t}</Badge>
                    ))}
                </div>
            </div>

            {/* Split Pane */}
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
                {/* Left: Problem Description */}
                <div className="md:w-[45%] lg:w-[40%] overflow-y-auto border-r border-border-light custom-scrollbar p-6 bg-white">
                    <div className="space-y-6">
                        <div>
                            <h2 className="font-outfit font-bold text-xl text-text-primary mb-3">Problem Description</h2>
                            <p className="text-text-secondary font-plus-jakarta leading-relaxed">{problem.description}</p>
                        </div>

                        {/* Table Schema */}
                        {problem.tableSchema.map((schema) => (
                            <div key={schema.tableName}>
                                <h3 className="font-outfit font-bold text-sm text-text-primary mb-2">
                                    Table: <code className="font-jetbrains text-accent-crimson">{schema.tableName}</code>
                                </h3>
                                <div className="border border-border-light rounded-lg overflow-hidden">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="bg-bg-tertiary">
                                                <th className="px-3 py-2 text-left font-outfit font-bold text-text-muted text-xs">Column</th>
                                                <th className="px-3 py-2 text-left font-outfit font-bold text-text-muted text-xs">Type</th>
                                                <th className="px-3 py-2 text-left font-outfit font-bold text-text-muted text-xs">Description</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {schema.columns.map((col) => (
                                                <tr key={col.name} className="border-t border-border-light">
                                                    <td className="px-3 py-2 font-jetbrains text-accent-crimson text-xs">{col.name}</td>
                                                    <td className="px-3 py-2 font-jetbrains text-text-muted text-xs">{col.type}</td>
                                                    <td className="px-3 py-2 font-plus-jakarta text-text-secondary text-xs">{col.description}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ))}

                        {/* Sample Input */}
                        <div>
                            <h3 className="font-outfit font-bold text-sm text-text-primary mb-2">Sample Input</h3>
                            <div className="border border-border-light rounded-lg overflow-x-auto">
                                <table className="w-full text-xs font-jetbrains">
                                    <thead>
                                        <tr className="bg-bg-tertiary">
                                            {Object.keys(problem.sampleInput[0] || {}).map((key) => (
                                                <th key={key} className="px-3 py-2 text-left font-bold text-text-muted">{key}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {problem.sampleInput.slice(0, 6).map((row, i) => (
                                            <tr key={i} className="border-t border-border-light">
                                                {Object.values(row).map((val, j) => (
                                                    <td key={j} className="px-3 py-2 text-text-secondary">{String(val)}</td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Expected Output */}
                        <div>
                            <h3 className="font-outfit font-bold text-sm text-text-primary mb-2">Expected Output</h3>
                            <div className="border border-border-light rounded-lg overflow-x-auto">
                                <table className="w-full text-xs font-jetbrains">
                                    <thead>
                                        <tr className="bg-bg-tertiary">
                                            {problem.expectedOutput.columns.map((col) => (
                                                <th key={col} className="px-3 py-2 text-left font-bold text-text-muted">{col}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {problem.expectedOutput.rows.map((row, i) => (
                                            <tr key={i} className="border-t border-border-light">
                                                {row.map((val, j) => (
                                                    <td key={j} className="px-3 py-2 text-text-secondary">{val === null ? "NULL" : String(val)}</td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Hints */}
                        <div>
                            <h3 className="font-outfit font-bold text-sm text-text-primary mb-2">Hints</h3>
                            <div className="space-y-2">
                                {problem.hints.map((hint, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveHint(activeHint === i ? -1 : i)}
                                        className="w-full text-left p-3 bg-amber-50 border border-amber-200 rounded-lg text-sm font-plus-jakarta hover:bg-amber-100 transition-colors"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="font-semibold text-accent-amber">💡 Hint {i + 1}</span>
                                            {activeHint === i ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                        </div>
                                        {activeHint === i && <p className="mt-2 text-text-secondary">{hint}</p>}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Solution */}
                        <div>
                            <Button
                                variant="outline"
                                onClick={() => setShowSolution(!showSolution)}
                                className="w-full border-accent-crimson/30 text-accent-crimson hover:bg-red-50 font-outfit font-bold"
                            >
                                <Eye className="w-4 h-4 mr-2" /> {showSolution ? "Hide Solution" : "Show Solution"}
                            </Button>
                            {showSolution && (
                                <div className="mt-3 p-4 bg-bg-code rounded-lg">
                                    <pre className="text-sm font-jetbrains text-green-400 whitespace-pre-wrap">{problem.solution.query.replace(/\\n/g, "\n")}</pre>
                                    <p className="mt-4 text-text-muted text-sm font-plus-jakarta border-t border-white/10 pt-3">{problem.solution.explanation}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right: Editor + Output */}
                <div className="md:w-[55%] lg:w-[60%] flex flex-col overflow-hidden">
                    {/* Monaco Editor */}
                    <div className="flex-1 min-h-0">
                        <MonacoEditor
                            height="100%"
                            language="sql"
                            theme="vs-dark"
                            value={code}
                            onChange={(val) => setCode(val || "")}
                            options={{
                                fontSize: 14,
                                fontFamily: "'JetBrains Mono', monospace",
                                minimap: { enabled: false },
                                lineNumbers: "on",
                                scrollBeyondLastLine: false,
                                wordWrap: "on",
                                padding: { top: 16 },
                                automaticLayout: true,
                            }}
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 p-3 bg-bg-secondary border-y border-border-light shrink-0">
                        <Button
                            onClick={handleRun}
                            disabled={isRunning}
                            className="bg-accent-crimson hover:bg-red-700 text-white font-outfit font-bold shadow-red hover:shadow-red-lg transition-all"
                        >
                            <Play className="w-4 h-4 mr-1" /> {isRunning ? "Running..." : "Run Query"}
                        </Button>
                        <Button variant="outline" onClick={handleReset} className="border-border-light text-text-muted hover:text-text-primary font-outfit">
                            <RotateCcw className="w-4 h-4 mr-1" /> Reset
                        </Button>
                        <Button variant="outline" onClick={handleCopy} className="border-border-light text-text-muted hover:text-text-primary font-outfit">
                            <Copy className="w-4 h-4 mr-1" /> {copied ? "Copied!" : "Copy"}
                        </Button>
                    </div>

                    {/* Output Panel */}
                    <div className="h-[200px] md:h-[250px] overflow-y-auto bg-bg-code custom-scrollbar shrink-0">
                        {/* Success / Failure Banner */}
                        {result && (
                            <div className={cn("px-4 py-3 text-sm font-outfit font-bold", result.allPassed ? "bg-accent-emerald text-white" : result.error ? "bg-accent-crimson text-white" : "bg-accent-amber text-white")}>
                                {result.allPassed ? (
                                    <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> Congratulations! All test cases passed!</span>
                                ) : result.error ? (
                                    <span className="flex items-center gap-2"><XCircle className="w-5 h-5" /> Error: {result.error}</span>
                                ) : (
                                    <span className="flex items-center gap-2"><XCircle className="w-5 h-5" /> Some test cases failed. Try again!</span>
                                )}
                            </div>
                        )}

                        <Tabs value={outputTab} onValueChange={setOutputTab} className="p-2">
                            <TabsList className="bg-white/5 border-0">
                                <TabsTrigger value="output" className="data-[state=active]:bg-accent-crimson data-[state=active]:text-white font-outfit text-xs font-bold text-white/50">Output</TabsTrigger>
                                <TabsTrigger value="expected" className="data-[state=active]:bg-accent-crimson data-[state=active]:text-white font-outfit text-xs font-bold text-white/50">Expected</TabsTrigger>
                                <TabsTrigger value="tests" className="data-[state=active]:bg-accent-crimson data-[state=active]:text-white font-outfit text-xs font-bold text-white/50">Test Cases</TabsTrigger>
                            </TabsList>

                            <TabsContent value="output" className="px-2 mt-2">
                                {result?.output ? (
                                    <ResultTable columns={result.output.columns} rows={result.output.rows} />
                                ) : (
                                    <p className="text-white/40 text-sm font-jetbrains">Run your query to see results here.</p>
                                )}
                            </TabsContent>

                            <TabsContent value="expected" className="px-2 mt-2">
                                {problem && <ResultTable columns={problem.expectedOutput.columns} rows={problem.expectedOutput.rows} />}
                            </TabsContent>

                            <TabsContent value="tests" className="px-2 mt-2 space-y-2">
                                {result?.testResults.map((tr, i) => (
                                    <div key={i} className={cn("flex items-center gap-3 text-sm px-3 py-2 rounded-lg", tr.passed ? "bg-accent-emerald/10" : "bg-accent-crimson/10")}>
                                        {tr.passed ? <CheckCircle2 className="w-4 h-4 text-accent-emerald shrink-0" /> : <XCircle className="w-4 h-4 text-accent-crimson shrink-0" />}
                                        <span className={cn("font-jetbrains", tr.passed ? "text-accent-emerald" : "text-accent-crimson")}>
                                            Test Case {i + 1}: {tr.passed ? "Passed" : "Failed"} ({tr.executionTimeMs.toFixed(1)}ms)
                                        </span>
                                    </div>
                                ))}
                                {!result && <p className="text-white/40 text-sm font-jetbrains">Run your query to see test results.</p>}
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ResultTable({ columns, rows }: { columns: string[]; rows: (string | number | null)[][] }) {
    if (!columns || columns.length === 0) return <p className="text-white/40 text-sm font-jetbrains">No results.</p>;
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-xs font-jetbrains">
                <thead>
                    <tr className="border-b border-white/10">
                        {columns.map((col) => (
                            <th key={col} className="px-3 py-2 text-left text-white/70 font-bold">{col}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, i) => (
                        <tr key={i} className="border-b border-white/5 hover:bg-white/5">
                            {row.map((val, j) => (
                                <td key={j} className="px-3 py-2 text-white/90">{val === null ? <span className="text-white/30">NULL</span> : String(val)}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
