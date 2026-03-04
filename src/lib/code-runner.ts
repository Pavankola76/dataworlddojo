// Using main-thread execution for prototype simplicity
let pyodideInstance: any = null;

export async function loadPyodideAndPackages() {
    if (typeof window === "undefined") return;
    if (pyodideInstance) return pyodideInstance;

    // Load via script tag dynamically
    return new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js";
        script.onload = async () => {
            try {
                // @ts-ignore
                pyodideInstance = await window.loadPyodide({
                    indexURL: "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/"
                });
                resolve(pyodideInstance);
            } catch (e) {
                reject(e);
            }
        };
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

export async function executePython(code: string, testCases: string = ""): Promise<{ output: string; error?: string }> {
    try {
        const pyodide = await loadPyodideAndPackages();

        // Capture stdout
        await pyodide.runPythonAsync(`
      import sys
      from io import StringIO
      sys.stdout = StringIO()
    `);

        // Run user code
        await pyodide.runPythonAsync(code);

        // Run test cases if any
        let testOutput = "";
        if (testCases) {
            try {
                await pyodide.runPythonAsync(testCases);
                testOutput = "\n\n✅ All test cases passed!";
            } catch (testErr: any) {
                testOutput = `\n\n❌ Test Cases Failed:\n${testErr.message}`;
            }
        }

        const stdout = await pyodide.runPythonAsync("sys.stdout.getvalue()");

        // Reset stdout
        await pyodide.runPythonAsync(`sys.stdout = sys.__stdout__`);

        return { output: stdout + testOutput };
    } catch (error: any) {
        return { output: "", error: error.message };
    }
}
