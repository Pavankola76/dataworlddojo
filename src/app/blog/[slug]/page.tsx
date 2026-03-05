import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Share2 } from "lucide-react";

// Mock blog content database
const BLOG_CONTENT: Record<string, { title: string; category: string; date: string; readTime: string; content: React.ReactNode }> = {
    "why-sql-is-still-king": {
        title: "Why SQL Is Still King in 2026",
        category: "Career",
        date: "Feb 20, 2026",
        readTime: "8 min",
        content: (
            <>
                <p>
                    In an era dominated by large language models, graph databases, and highly distributed NoSQL stores, you might assume that structured Query Language (SQL)—a declarative language born in the 1970s—is finally obsolete. You would be wrong.
                </p>

                <h3>1. The Universal Language of Data</h3>
                <p>
                    Whether you are querying a traditional Postgres database, analyzing petabytes of data on Snowflake, or even exploring streaming data in Kafka (ksqlDB), SQL is the universal interface. Tools evolve, but the industry continuously builds SQL layers on top of new technologies to make them accessible.
                </p>

                <h3>2. Declarative Power</h3>
                <p>
                    With SQL, you describe <strong>what</strong> you want, not <strong>how</strong> to get it. Modern cost-based optimizers in systems like BigQuery and Databricks are incredibly sophisticated. They can optimize a poorly written SQL query into a highly efficient distributed execution plan far better than a human writing manual imperative code (like raw Python or Java).
                </p>

                <h3>3. The AI Era Demands Solid SQL</h3>
                <p>
                    Ironically, the rise of Generative AI has made SQL more important than ever. Text-to-SQL models allow non-technical users to query data, but Data Engineers are the ones who must design the schemas, write the complex transformations (via tools like dbt), and debug the hallucinations when the AI writes a bad join.
                </p>

                <blockquote>
                    "SQL is the mathematics of data engineering. Frameworks come and go, but relational algebra is forever."
                </blockquote>

                <h3>Conclusion</h3>
                <p>
                    If you are starting out in data engineering today, do not skip SQL for the shiny new framework. Master window functions, understand CTEs, and learn how query planners work. SQL is, and will remain, king.
                </p>
            </>
        )
    },
    "building-cdc-pipeline": {
        title: "Building a Real-Time CDC Pipeline with Debezium & Kafka",
        category: "Data Engineering",
        date: "Feb 15, 2026",
        readTime: "12 min",
        content: (
            <>
                <p>
                    Batch processing is great, but today's businesses need real-time insights. Change Data Capture (CDC) is the standard pattern for streaming database changes into your data warehouse or data lake without putting heavy load on your operational databases.
                </p>

                <h3>What is CDC?</h3>
                <p>
                    Instead of running a heavy <code>SELECT * FROM table WHERE updated_at &gt; ?</code> query every hour, CDC listens to the database's transaction log (like PostgreSQL's WAL or MySQL's binlog). Every INSERT, UPDATE, or DELETE is instantly broadcasted as an event.
                </p>

                <h3>The Architecture</h3>
                <p>
                    A standard modern CDC pipeline looks like this:
                </p>
                <ul>
                    <li><strong>Source:</strong> Operational Database (e.g., PostgreSQL).</li>
                    <li><strong>Connector:</strong> Debezium (an open-source distributed platform for CDC).</li>
                    <li><strong>Broker:</strong> Apache Kafka (buffers and distributes the events).</li>
                    <li><strong>Sink:</strong> Data Warehouse (e.g., Snowflake) or Data Lake.</li>
                </ul>

                <h3>Step 1: Configuring PostgreSQL</h3>
                <p>
                    To enable CDC on Postgres, you need to change the <code>wal_level</code> to <code>logical</code> in your <code>postgresql.conf</code>. This ensures the Write-Ahead Log contains enough context to reconstruct exactly what changed.
                </p>

                <h3>Step 2: Deploying Debezium</h3>
                <p>
                    Debezium normally runs on top of Kafka Connect. You configure a connector specifying your database credentials and the tables you want to capture. Debezium will take an initial snapshot of the table, and then smoothly transition into tailing the WAL.
                </p>

                <h3>Step 3: Streaming to the Warehouse</h3>
                <p>
                    Once the records are in a Kafka topic (typically one topic per table), you can use a Kafka Connect Sink or a tool like Snowpipe Streaming to ingest those JSON or Avro records directly into a raw landing table. From there, dbt or Spark can be used to merge those changes into your final dimensional models.
                </p>
            </>
        )
    },
    "window-functions-cheatsheet": {
        title: "The Ultimate Window Functions Cheat Sheet",
        category: "SQL",
        date: "Feb 10, 2026",
        readTime: "6 min",
        content: (
            <>
                <p>
                    Window functions are the difference between a junior SQL writer and a data engineering professional. They allow you to perform calculations across a set of table rows that are somehow related to the current row, without collapsing the result set (like a standard <code>GROUP BY</code> does).
                </p>

                <h3>The Core Syntax</h3>
                <pre className="bg-bg-dark text-white p-4 rounded-md overflow-x-auto text-sm my-4 font-jetbrains">
                    <code>
                        {`SELECT 
    column_name,
    FUNCTION() OVER (
        PARTITION BY partition_column
        ORDER BY order_column
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) as window_result
FROM table_name;`}
                    </code>
                </pre>

                <h3>1. Ranking Functions</h3>
                <ul>
                    <li><code>ROW_NUMBER()</code>: Assigns a unique sequential integer to rows. (Great for deduplication: <code>WHERE row_num = 1</code>)</li>
                    <li><code>RANK()</code>: Assigns ranks, with gaps for ties (e.g., 1, 2, 2, 4).</li>
                    <li><code>DENSE_RANK()</code>: Assigns ranks, with no gaps for ties (e.g., 1, 2, 2, 3).</li>
                </ul>

                <h3>2. Value Functions</h3>
                <ul>
                    <li><code>LAG(column, offset)</code>: Access data from a previous row in the same result set. Crucial for comparing "current month vs previous month".</li>
                    <li><code>LEAD(column, offset)</code>: Access data from a subsequent row.</li>
                    <li><code>FIRST_VALUE()</code>/<code>LAST_VALUE()</code>: Returns the first/last value in an ordered set of values.</li>
                </ul>

                <h3>3. Aggregation Windows</h3>
                <p>
                    You can use standard aggregations (<code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>) as window functions. By combining <code>SUM()</code> with an <code>ORDER BY</code> inside the <code>OVER()</code> clause, you easily create a <strong>Running Total</strong>.
                </p>

                <h3>A Real-World Example: Removing Duplicates</h3>
                <pre className="bg-bg-dark text-white p-4 rounded-md overflow-x-auto text-sm my-4 font-jetbrains">
                    <code>
                        {`WITH RankedData AS (
    SELECT 
        *, 
        ROW_NUMBER() OVER(PARTITION BY user_id ORDER BY updated_at DESC) as rn
    FROM users
)
SELECT * FROM RankedData WHERE rn = 1;`}
                    </code>
                </pre>
            </>
        )
    },
    "pyspark-optimization-tips": {
        title: "10 PySpark Optimization Tips That Actually Work",
        category: "PySpark",
        date: "Feb 5, 2026",
        readTime: "10 min",
        content: (
            <>
                <p>
                    Writing PySpark code is easy; writing distributed PySpark jobs that don't crash with an OutOfMemoryError (OOM) requires deep knowledge of Spark's internals. Here are the top ways to optimize your jobs.
                </p>

                <h3>1. Avoid Using UDFs (Whenever Possible)</h3>
                <p>
                    Python User Defined Functions (UDFs) require Spark to serialize data, send it from the JVM to a Python process, run the function, and serialize it back. This is incredibly slow. Always try to use Spark's built-in SQL functions first (<code>pyspark.sql.functions</code>). If you must use a UDF, use a <strong>Pandas Vectorized UDF</strong>.
                </p>

                <h3>2. Broadcast Small Tables</h3>
                <p>
                    If you are joining a massive fact table ( bilhões of rows ) with a small dimension table (e.g., a mapping of states to zip codes), use a Broadcast Join. This sends a full copy of the small table to every executor, completely eliminating network shuffling.
                    <br /><br />
                    <code>df = large_df.join(broadcast(small_df), "key")</code>
                </p>

                <h3>3. Repartition vs Coalesce</h3>
                <p>
                    Both alter the number of partitions. Use <code>coalesce()</code> when you are decreasing the number of partitions (it avoids a full shuffle). Use <code>repartition()</code> when you need to increase partitions or evenly distribute heavily skewed data.
                </p>

                <h3>4. Handle Data Skew with Salting</h3>
                <p>
                    If one executor is taking 99% of the processing time because one "key" (like <code>null</code> or a default ID) represents millions of rows while others represent 10, your data is skewed. Fix this by adding a "salt" (a random integer) to the key to artificially break the large partition into smaller, evenly distributed chunks, process them, and then aggregate.
                </p>

                <h3>5. Cache Intelligently (And Unpersist!)</h3>
                <p>
                    If you are going to call an action (like <code>count()</code> or <code>write()</code>) on a DataFrame multiple times, <code>cache()</code> it. Otherwise, Spark will re-evaluate the entire DAG from the source file. But remember to call <code>unpersist()</code> when you're done so you don't eat up memory for the rest of the job.
                </p>
            </>
        )
    }
};

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const post = BLOG_CONTENT[resolvedParams.slug];

    if (!post) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-bg-primary pb-20">
            {/* Header / Hero */}
            <div className="bg-bg-dark text-white pt-16 pb-24 border-b-4 border-accent-crimson relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-red-900/10 to-transparent pointer-events-none" />

                <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-4xl">
                    <Link href="/blog" className="inline-flex items-center gap-2 text-text-muted hover:text-white transition-colors mb-8 font-jetbrains text-sm">
                        <ArrowLeft className="w-4 h-4" /> Back to all posts
                    </Link>

                    <div className="flex items-center gap-4 mb-6">
                        <span className="bg-accent-crimson/20 text-red-200 border border-red-500/30 px-3 py-1 rounded-full text-sm font-outfit font-bold">
                            {post.category}
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-outfit font-bold mb-6 leading-tight">
                        {post.title}
                    </h1>

                    <div className="flex items-center gap-6 text-text-muted font-jetbrains text-sm">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" /> {post.date}
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" /> {post.readTime}
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="container mx-auto px-4 md:px-6 relative z-20 -mt-12 max-w-4xl">
                <div className="bg-white rounded-xl shadow-lg border border-border-light p-8 md:p-12">

                    <div className="prose prose-lg prose-slate max-w-none 
                        prose-headings:font-outfit prose-headings:font-bold prose-headings:text-text-primary
                        prose-p:font-plus-jakarta prose-p:text-text-secondary prose-p:leading-relaxed
                        prose-a:text-accent-crimson prose-a:no-underline hover:prose-a:underline
                        prose-strong:text-text-primary prose-strong:font-bold
                        prose-li:text-text-secondary prose-li:font-plus-jakarta
                        prose-blockquote:border-l-4 prose-blockquote:border-accent-crimson prose-blockquote:bg-bg-secondary prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:italic
                        prose-code:text-accent-crimson prose-code:bg-bg-secondary prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none
                        ">
                        {post.content}
                    </div>

                    {/* Footer Actions */}
                    <div className="mt-12 pt-8 border-t border-border-light flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <span className="font-outfit font-bold text-text-primary">Share this post:</span>
                            <button className="p-2 bg-bg-secondary hover:bg-bg-tertiary rounded-full transition-colors text-text-muted hover:text-accent-crimson">
                                <Share2 className="w-5 h-5" />
                            </button>
                        </div>
                        <Link href="/blog" className="text-accent-crimson font-outfit font-bold flex items-center gap-2 hover:underline">
                            Read more articles
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
