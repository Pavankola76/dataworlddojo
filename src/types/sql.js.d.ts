declare module "sql.js" {
    interface Database {
        run(sql: string): void;
        exec(sql: string): QueryExecResult[];
        close(): void;
    }

    interface QueryExecResult {
        columns: string[];
        values: any[][];
    }

    interface SqlJsStatic {
        Database: new () => Database;
    }

    interface InitSqlJsOptions {
        locateFile?: (file: string) => string;
    }

    export default function initSqlJs(options?: InitSqlJsOptions): Promise<SqlJsStatic>;
    export { Database, QueryExecResult, SqlJsStatic };
}
