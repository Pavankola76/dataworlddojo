"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const MonacoEditor = dynamic(
    () => import("@monaco-editor/react").then((mod) => mod.default),
    { ssr: false, loading: () => <div className="h-64 w-full bg-bg-code rounded-lg animate-pulse" /> }
);

interface SqlEditorProps {
    initialCode: string;
    height?: string;
}

export default function SqlInteractiveEditor({ initialCode, height = "250px" }: SqlEditorProps) {
    const [code, setCode] = useState(initialCode);
    const [result, setResult] = useState<{ columns: string[]; values: any[][] } | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isExecuting, setIsExecuting] = useState(false);
    const [dbInstance, setDbInstance] = useState<any>(null);

    // Initialize an isolated sql.js instance for this editor
    useEffect(() => {
        let mounted = true;

        async function initDB() {
            try {
                const initSqlJs = (await import("sql.js")).default;
                const SQL = await initSqlJs({
                    locateFile: () => `/sql-wasm.wasm`,
                });

                if (!mounted) return;

                const db = new SQL.Database();

                const setupSql = `
                    CREATE TABLE employees (id INT, first_name TEXT, last_name TEXT, department_id INT, salary INT, hire_date DATE);
                    INSERT INTO employees VALUES
                        (1, 'Alice', 'Smith', 1, 120000, '2021-01-15'),
                        (2, 'Bob', 'Jones', 2, 95000, '2022-03-10'),
                        (3, 'Charlie', 'Brown', 1, 110000, '2020-11-01'),
                        (4, 'Diana', 'Prince', 3, 150000, '2019-06-20'),
                        (5, 'Evan', 'Wright', 2, 85000, '2023-08-01');

                    CREATE TABLE departments (id INT, dept_name TEXT, location TEXT);
                    INSERT INTO departments VALUES
                        (1, 'Engineering', 'San Francisco'),
                        (2, 'Marketing', 'New York'),
                        (3, 'Executive', 'San Francisco');
                        
                    CREATE TABLE sales (id INT, employee_id INT, amount INT, sale_date DATE);
                    INSERT INTO sales VALUES 
                        (1, 2, 1500, '2024-01-15'),
                        (2, 2, 2500, '2024-01-18'),
                        (3, 5, 800, '2024-01-20'),
                        (4, 2, 3000, '2024-02-05');
                        
                    CREATE TABLE login_history (id INT, user_id INT, login_date DATE);
                    INSERT INTO login_history VALUES 
                        (1, 1, '2024-01-01'),
                        (2, 1, '2024-01-02'),
                        (3, 1, '2024-01-03'),
                        (4, 1, '2024-01-08'),
                        (5, 1, '2024-01-09');
                        
                    CREATE TABLE org_chart (id INT, name TEXT, manager_id INT);
                    INSERT INTO org_chart VALUES 
                        (1, 'The Big Boss (CEO)', NULL),
                        (2, 'VP of Engineering', 1),
                        (3, 'VP of Sales', 1),
                        (4, 'Backend Manager', 2),
                        (5, 'Frontend Manager', 2),
                        (6, 'Senior DB Engineer', 4),
                        (7, 'Junior SWE', 5),
                        (8, 'Sales Rep A', 3);
                `;

                // sql.js only runs the first statement in a string if we use db.run(), so we execute them individually
                const statements = setupSql.split(";").map((s) => s.trim()).filter((s) => s.length > 0);
                for (const stmt of statements) {
                    db.run(stmt);
                }

                setDbInstance(db);
            } catch (err) {
                console.error("Failed to initialize sql.js for interactive editor", err);
            }
        }

        initDB();

        return () => {
            mounted = false;
        };
    }, []);

    const executeCode = () => {
        if (!dbInstance) return;

        setIsExecuting(true);
        setError(null);
        setResult(null);

        try {
            // Because users might highlight and run multiple statements, 
            // sql.js exec() returns an array of results. We usually just want the last one.
            const results = dbInstance.exec(code);

            if (results && results.length > 0) {
                // Get the final result set
                const finalResult = results[results.length - 1];

                // Handle sql.js v1.14.0 minification where columns might be labeled 'lc'
                const rawColumns = finalResult.columns || (finalResult as any).lc || [];

                setResult({
                    columns: rawColumns,
                    values: finalResult.values,
                });
            } else {
                setResult({ columns: [], values: [] });
            }
        } catch (err: any) {
            setError(err.message || String(err));
        } finally {
            setIsExecuting(false);
        }
    };

    return (
        <div className="my-8 border border-border/40 rounded-xl overflow-hidden bg-[#0d0d12]">
            {/* Header / Toolbar */}
            <div className="flex items-center justify-between px-4 py-2 bg-bg-dark border-b border-border-dark">
                <span className="text-xs font-jetbrains text-text-muted">Interactive SQL Environment</span>
                <Button
                    size="sm"
                    onClick={executeCode}
                    disabled={!dbInstance || isExecuting}
                    className="h-7 text-xs bg-accent-blue/10 hover:bg-accent-blue/20 text-accent-blue border-0"
                >
                    <Play className="w-3 h-3 mr-1" />
                    Run Query
                </Button>
            </div>

            {/* Editor */}
            <div style={{ height }}>
                <MonacoEditor
                    height="100%"
                    language="sql"
                    theme="vs-dark"
                    value={code}
                    onChange={(v) => setCode(v ?? "")}
                    options={{
                        minimap: { enabled: false },
                        scrollBeyondLastLine: false,
                        fontSize: 14,
                        fontFamily: "'JetBrains Mono', monospace",
                        padding: { top: 12, bottom: 12 },
                        lineNumbers: "off", // Cleaner look for inline MDX
                        overviewRulerLanes: 0,
                    }}
                />
            </div>

            {/* Results Panel */}
            {(result || error) && (
                <div className="border-t border-border-dark bg-bg-primary">
                    <div className="px-4 py-2 bg-bg-dark border-b border-border-dark flex justify-between items-center">
                        <span className="text-xs font-space font-semibold text-text-secondary uppercase tracking-wider">Output</span>
                        {result && result.values.length > 0 && (
                            <span className="text-xs font-jetbrains text-text-muted">{result.values.length} rows</span>
                        )}
                    </div>

                    <div className="p-4 max-h-64 overflow-y-auto overflow-x-auto">
                        {error ? (
                            <div className="text-accent-crimson font-jetbrains text-sm whitespace-pre-wrap">{error}</div>
                        ) : result?.values.length === 0 ? (
                            <div className="text-text-muted font-jetbrains text-sm italic">Query executed successfully. No rows returned.</div>
                        ) : (
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs uppercase bg-bg-dark/50 text-text-secondary">
                                    <tr>
                                        {result?.columns.map((col, i) => (
                                            <th key={i} className="px-4 py-2 font-jetbrains font-semibold border-b border-border-light">{col}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {result?.values.map((row, i) => (
                                        <tr key={i} className="border-b border-border-light/50 hover:bg-white/[0.02]">
                                            {row.map((val: any, j: number) => (
                                                <td key={j} className="px-4 py-2 font-jetbrains text-text-primary">
                                                    {val === null ? <span className="text-text-muted italic">null</span> : String(val)}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

