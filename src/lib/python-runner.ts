/* eslint-disable @typescript-eslint/no-explicit-any */

let pyodidePromise: Promise<any> | null = null;

/**
 * Lazily loads Pyodide from CDN and returns the instance.
 */
function getPyodide(): Promise<any> {
    if (!pyodidePromise) {
        pyodidePromise = (async () => {
            // Load Pyodide from CDN
            const script = document.createElement("script");
            script.src = "https://cdn.jsdelivr.net/pyodide/v0.25.1/full/pyodide.js";
            document.head.appendChild(script);

            await new Promise<void>((resolve, reject) => {
                script.onload = () => resolve();
                script.onerror = () => reject(new Error("Failed to load Pyodide"));
            });

            const pyodide = await (window as any).loadPyodide({
                indexURL: "https://cdn.jsdelivr.net/pyodide/v0.25.1/full/",
            });
            return pyodide;
        })();
    }
    return pyodidePromise;
}

export type PythonRunResult = {
    output: string;
    error: string | null;
    executionTimeMs: number;
};

/**
 * Execute Python code in the browser using Pyodide.
 */
export async function runPython(code: string): Promise<PythonRunResult> {
    try {
        const pyodide = await getPyodide();

        // Capture stdout/stderr
        pyodide.runPython(`
import sys
from io import StringIO
_captured_stdout = StringIO()
_captured_stderr = StringIO()
sys.stdout = _captured_stdout
sys.stderr = _captured_stderr
`);

        const start = performance.now();
        try {
            pyodide.runPython(code);
        } catch (e: any) {
            const elapsed = performance.now() - start;
            // Get any partial output
            const partialOutput = pyodide.runPython("_captured_stdout.getvalue()") || "";
            // Reset stdout/stderr
            pyodide.runPython("sys.stdout = sys.__stdout__; sys.stderr = sys.__stderr__");
            return {
                output: partialOutput,
                error: e.message || String(e),
                executionTimeMs: elapsed,
            };
        }
        const elapsed = performance.now() - start;

        const stdout = pyodide.runPython("_captured_stdout.getvalue()") || "";
        const stderr = pyodide.runPython("_captured_stderr.getvalue()") || "";

        // Reset stdout/stderr
        pyodide.runPython("sys.stdout = sys.__stdout__; sys.stderr = sys.__stderr__");

        return {
            output: stdout + (stderr ? "\n" + stderr : ""),
            error: null,
            executionTimeMs: elapsed,
        };
    } catch (e: any) {
        return {
            output: "",
            error: e.message || String(e),
            executionTimeMs: 0,
        };
    }
}
