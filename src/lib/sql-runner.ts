import initSqlJs from "sql.js";

let sqlPromise: Promise<any> | null = null;

function getSQLPromise(): Promise<any> {
    if (!sqlPromise) {
        sqlPromise = initSqlJs({
            locateFile: () => `/sql-wasm.wasm`,
        });
    }
    return sqlPromise;
}

async function getDB(): Promise<any> {
    const SQL = await getSQLPromise();
    return new SQL.Database();
}

/**
 * Runs multiple SQL statements separated by semicolons.
 * sql.js's run() only executes the first statement in a multi-statement string,
 * so we split and run each statement individually.
 */
function runSetupSQL(db: any, sql: string): void {
    const statements = sql
        .split(";")
        .map((s) => s.trim())
        .filter((s) => s.length > 0);
    for (const stmt of statements) {
        db.run(stmt);
    }
}

/**
 * Extracts columns and values from a sql.js result object.
 * sql.js v1.14.0 uses minified property `lc` for column names
 * instead of `columns`, so we check both.
 */
function extractResult(resultObj: any): { columns: string[]; rows: (string | number | null)[][] } {
    return {
        columns: resultObj.columns || resultObj.lc || [],
        rows: (resultObj.values || []) as (string | number | null)[][],
    };
}

export type QueryResult = {
    columns: string[];
    rows: (string | number | null)[][];
};

export type TestCaseResult = {
    passed: boolean;
    description: string;
    expected: QueryResult;
    actual: QueryResult | null;
    error?: string;
    executionTimeMs: number;
};

export type RunResult = {
    output: QueryResult | null;
    error: string | null;
    executionTimeMs: number;
    testResults: TestCaseResult[];
    allPassed: boolean;
};

/**
 * Execute a SQL query against a fresh database initialized with setupSQL.
 */
export async function runSQL(
    setupSQL: string,
    userQuery: string,
    expectedOutput: QueryResult,
    testCases?: { setupSQL: string; expectedOutput: QueryResult; description: string }[]
): Promise<RunResult> {
    const testResults: TestCaseResult[] = [];
    let mainOutput: QueryResult | null = null;
    let mainError: string | null = null;
    let mainTime = 0;

    try {
        // Main execution
        const db = await getDB();
        runSetupSQL(db, setupSQL);

        const start = performance.now();
        const stmt = db.exec(userQuery);
        mainTime = performance.now() - start;

        if (stmt && stmt.length > 0) {
            mainOutput = extractResult(stmt[0]);
        } else {
            mainOutput = { columns: [], rows: [] };
        }

        // Primary test case — compare main output to expected
        const primaryPassed = compareResults(mainOutput, expectedOutput);
        testResults.push({
            passed: primaryPassed,
            description: "Primary test case",
            expected: expectedOutput,
            actual: mainOutput,
            executionTimeMs: mainTime,
        });

        db.close();
    } catch (e: any) {
        mainError = e.message || String(e);
        testResults.push({
            passed: false,
            description: "Primary test case",
            expected: expectedOutput,
            actual: null,
            error: mainError ?? undefined,
            executionTimeMs: mainTime,
        });
    }

    // Additional test cases
    if (testCases) {
        for (const tc of testCases) {
            const tcStart = performance.now();
            try {
                const db = await getDB();
                runSetupSQL(db, tc.setupSQL);
                const stmt = db.exec(userQuery);
                const tcTime = performance.now() - tcStart;

                let tcOutput: QueryResult = { columns: [], rows: [] };
                if (stmt && stmt.length > 0) {
                    tcOutput = extractResult(stmt[0]);
                }
                const tcPassed = compareResults(tcOutput, tc.expectedOutput);
                testResults.push({
                    passed: tcPassed,
                    description: tc.description,
                    expected: tc.expectedOutput,
                    actual: tcOutput,
                    executionTimeMs: tcTime,
                });
                db.close();
            } catch (e: any) {
                testResults.push({
                    passed: false,
                    description: tc.description,
                    expected: tc.expectedOutput,
                    actual: null,
                    error: e.message || String(e),
                    executionTimeMs: performance.now() - tcStart,
                });
            }
        }
    }

    return {
        output: mainOutput,
        error: mainError,
        executionTimeMs: mainTime,
        testResults,
        allPassed: testResults.every((tr) => tr.passed),
    };
}

function compareResults(actual: QueryResult, expected: QueryResult): boolean {
    if (actual.columns.length !== expected.columns.length) return false;
    if (actual.rows.length !== expected.rows.length) return false;

    // Compare column names (case-insensitive)
    for (let i = 0; i < actual.columns.length; i++) {
        if (actual.columns[i].toLowerCase() !== expected.columns[i].toLowerCase()) {
            return false;
        }
    }

    // Compare row data (sort both for order-independent comparison where ORDER BY is not required)
    const sortRows = (rows: (string | number | null)[][]) =>
        [...rows].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));

    const sortedActual = sortRows(actual.rows);
    const sortedExpected = sortRows(expected.rows);

    for (let i = 0; i < sortedActual.length; i++) {
        for (let j = 0; j < sortedActual[i].length; j++) {
            if (String(sortedActual[i][j]) !== String(sortedExpected[i][j])) return false;
        }
    }

    return true;
}
