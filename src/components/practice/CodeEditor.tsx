"use client";

import Editor, { useMonaco } from "@monaco-editor/react";
import { useEffect } from "react";

interface CodeEditorProps {
    language: string;
    value: string;
    onChange: (value: string | undefined) => void;
    theme?: "vs-dark" | "light";
}

export function CodeEditor({ language, value, onChange, theme = "vs-dark" }: CodeEditorProps) {
    const monaco = useMonaco();

    useEffect(() => {
        if (monaco) {
            // Configure general monaco settings here if needed
        }
    }, [monaco]);

    const mapLanguage = (lang: string) => {
        if (lang === "PySpark") return "python";
        if (lang === "Python") return "python";
        if (lang === "SQL") return "sql";
        return lang.toLowerCase();
    };

    return (
        <div className="w-full h-full min-h-[400px]">
            <Editor
                height="100%"
                language={mapLanguage(language)}
                theme={theme}
                value={value}
                onChange={onChange}
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    fontFamily: "'JetBrains Mono', monospace",
                    wordWrap: "on",
                    lineNumbers: "on",
                    scrollBeyondLastLine: false,
                    smoothScrolling: true,
                    padding: { top: 16 },
                }}
                loading={<div className="flex h-full items-center justify-center text-text-secondary bg-bg-secondary">Loading editor...</div>}
            />
        </div>
    );
}
