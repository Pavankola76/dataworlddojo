"use client";

import { useState, useCallback } from "react";
import { executePython } from "@/lib/code-runner";

interface ExecutionResult {
    output: string;
    error?: string;
    executionTimeMs: number;
}

export function useCodeExecution() {
    const [isRunning, setIsRunning] = useState(false);
    const [result, setResult] = useState<ExecutionResult | null>(null);

    const runCode = useCallback(async (code: string, language: string, testCases: string = "") => {
        setIsRunning(true);
        setResult(null);
        const startTime = performance.now();

        try {
            if (language !== "Python") {
                setResult({
                    output: "",
                    error: "Only Python execution is fully implemented in this prototype.",
                    executionTimeMs: 0
                });
                setIsRunning(false);
                return;
            }

            const { output, error } = await executePython(code, testCases);
            const endTime = performance.now();

            setResult({
                output: output || (error ? "" : "Execution finished with no output."),
                error: error,
                executionTimeMs: Math.round(endTime - startTime)
            });
        } catch (err: any) {
            setResult({
                output: "",
                error: err.message || "An unexpected error occurred.",
                executionTimeMs: Math.round(performance.now() - startTime)
            });
        } finally {
            setIsRunning(false);
        }
    }, []);

    return { runCode, isRunning, result, setResult };
}
