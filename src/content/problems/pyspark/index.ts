export type PySparkProblem = {
    id: string;
    title: string;
    company: string;
    difficulty: "Easy" | "Medium" | "Hard";
    topics: string[];
    acceptanceRate: number;
    description: string;
    examples: { input: string; output: string; explanation?: string }[];
    starterCode: string;
    hints: string[];
    solution: {
        code: string;
        explanation: string;
    };
};

export const PYSPARK_PROBLEMS: PySparkProblem[] = [
    // ===== DATAFRAME BASICS =====
    {
        id: "select-and-rename-columns",
        title: "Select and Rename Columns",
        company: "Netflix",
        difficulty: "Easy",
        topics: ["DataFrame Basics", "select"],
        acceptanceRate: 92,
        description: "Given a DataFrame with columns (user_id, first_name, last_name, email), select only user_id and email, renaming email to contact_email.",
        examples: [
            { input: "+-------+----------+---------+------------------+\n|user_id|first_name|last_name|email             |\n+-------+----------+---------+------------------+\n|1      |Alice     |Smith    |alice@example.com |\n+-------+----------+---------+------------------+", output: "+-------+------------------+\n|user_id|contact_email     |\n+-------+------------------+\n|1      |alice@example.com |\n+-------+------------------+" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Select user_id and rename email to contact_email."""\n    # Your code here\n    pass',
        hints: ["Use df.select() to pick columns.", "Use F.col('email').alias('contact_email') to rename.", "Or use df.withColumnRenamed('email', 'contact_email')."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    return df.select(\n        F.col("user_id"),\n        F.col("email").alias("contact_email")\n    )',
            explanation: "select() picks specific columns. alias() renames a column in the output. This is more efficient than selecting all and dropping unwanted columns.",
        },
    },
    {
        id: "add-calculated-column",
        title: "Add a Calculated Column",
        company: "Amazon",
        difficulty: "Easy",
        topics: ["DataFrame Basics", "withColumn"],
        acceptanceRate: 88,
        description: "Given a DataFrame with columns (product, price, quantity), add a new column total_value that equals price * quantity.",
        examples: [
            { input: "+-------+-----+--------+\n|product|price|quantity|\n+-------+-----+--------+\n|Widget |10.0 |5       |\n+-------+-----+--------+", output: "+-------+-----+--------+-----------+\n|product|price|quantity|total_value|\n+-------+-----+--------+-----------+\n|Widget |10.0 |5       |50.0       |\n+-------+-----+--------+-----------+" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Add total_value column = price * quantity."""\n    # Your code here\n    pass',
        hints: ["Use df.withColumn('total_value', expression).", "Multiply using F.col('price') * F.col('quantity').", "withColumn adds or replaces a column."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    return df.withColumn("total_value", F.col("price") * F.col("quantity"))',
            explanation: "withColumn creates a new column with the given expression. Column arithmetic works naturally with the * operator on Column objects.",
        },
    },
    // ===== FILTERING =====
    {
        id: "filter-null-values",
        title: "Filter Rows with Null Values",
        company: "Google",
        difficulty: "Easy",
        topics: ["Filtering", "Null Handling"],
        acceptanceRate: 90,
        description: "Given a DataFrame with columns (id, name, email, phone), filter out rows where email is null AND phone is null (both missing). Keep rows where at least one contact method exists.",
        examples: [
            { input: "+--+-----+-----+-----+\n|id|name |email|phone|\n+--+-----+-----+-----+\n|1 |Alice|a@b  |null |\n|2 |Bob  |null |null |\n+--+-----+-----+-----+", output: "+--+-----+-----+-----+\n|id|name |email|phone|\n+--+-----+-----+-----+\n|1 |Alice|a@b  |null |\n+--+-----+-----+-----+" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Keep rows where at least one of email or phone is not null."""\n    # Your code here\n    pass',
        hints: ["Use df.filter() with a condition.", "Use F.col('email').isNotNull() | F.col('phone').isNotNull().", "The | operator is OR for Spark columns."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    return df.filter(\n        F.col("email").isNotNull() | F.col("phone").isNotNull()\n    )',
            explanation: "filter() keeps rows matching the condition. isNotNull() checks for non-null values. The | operator creates an OR condition between two Column expressions.",
        },
    },
    {
        id: "filter-with-isin",
        title: "Filter with Multiple Conditions Using isin",
        company: "Meta",
        difficulty: "Easy",
        topics: ["Filtering", "isin"],
        acceptanceRate: 85,
        description: "Given a DataFrame of orders with columns (order_id, status, region), filter to only include orders where status is 'completed' or 'shipped' AND region is in ['US', 'EU'].",
        examples: [
            { input: "order_id=1, status='completed', region='US'\norder_id=2, status='pending', region='US'\norder_id=3, status='shipped', region='APAC'", output: "Only order_id=1 remains (completed + US)" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Filter for completed/shipped orders in US/EU regions."""\n    # Your code here\n    pass',
        hints: ["Use F.col('status').isin(['completed', 'shipped']).", "Combine with & for AND conditions.", "Remember to wrap each condition in parentheses with &."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    return df.filter(\n        (F.col("status").isin(["completed", "shipped"])) &\n        (F.col("region").isin(["US", "EU"]))\n    )',
            explanation: "isin() checks if a column value is in a list. The & operator creates an AND condition. Parentheses are required around each condition when using & or |.",
        },
    },
    // ===== GROUPBY & AGGREGATION =====
    {
        id: "group-by-with-multiple-aggs",
        title: "GroupBy with Multiple Aggregations",
        company: "Uber",
        difficulty: "Medium",
        topics: ["GroupBy", "Aggregation"],
        acceptanceRate: 72,
        description: "Given a DataFrame of rides (driver_id, fare, distance, rating), compute per driver: total_fares (sum), avg_rating (mean), trip_count (count), and max_distance (max).",
        examples: [
            { input: "driver_id=1, fare=25, distance=10, rating=4.5\ndriver_id=1, fare=30, distance=15, rating=4.0\ndriver_id=2, fare=20, distance=8, rating=5.0", output: "driver_id=1: total_fares=55, avg_rating=4.25, trip_count=2, max_distance=15\ndriver_id=2: total_fares=20, avg_rating=5.0, trip_count=1, max_distance=8" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Compute multiple aggregations per driver."""\n    # Your code here\n    pass',
        hints: ["Use df.groupBy('driver_id').agg(...).", "Pass multiple aggregation expressions to agg().", "Use .alias() to name each aggregated column."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    return df.groupBy("driver_id").agg(\n        F.sum("fare").alias("total_fares"),\n        F.avg("rating").alias("avg_rating"),\n        F.count("*").alias("trip_count"),\n        F.max("distance").alias("max_distance")\n    )',
            explanation: "groupBy() groups rows by driver_id. agg() accepts multiple aggregation expressions. Each uses alias() for a clean column name.",
        },
    },
    {
        id: "conditional-aggregation",
        title: "Conditional Aggregation with when()",
        company: "Netflix",
        difficulty: "Medium",
        topics: ["GroupBy", "Conditional Logic"],
        acceptanceRate: 60,
        description: "Given a DataFrame of events (user_id, event_type, revenue), compute per user: total_revenue, purchase_count (only 'purchase' events), and view_count (only 'view' events).",
        examples: [
            { input: "user_id=1, event='purchase', revenue=50\nuser_id=1, event='view', revenue=0\nuser_id=1, event='purchase', revenue=30", output: "user_id=1: total_revenue=80, purchase_count=2, view_count=1" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Conditional aggregations per user."""\n    # Your code here\n    pass',
        hints: ["Use F.when(condition, value) inside sum/count.", "F.sum(F.when(F.col('event_type')=='purchase', F.col('revenue'))).", "Use F.count(F.when(..., True)) for conditional counts."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    return df.groupBy("user_id").agg(\n        F.sum("revenue").alias("total_revenue"),\n        F.count(F.when(F.col("event_type") == "purchase", True)).alias("purchase_count"),\n        F.count(F.when(F.col("event_type") == "view", True)).alias("view_count")\n    )',
            explanation: "F.when() inside aggregation functions creates conditional metrics. count(when(..., True)) counts only rows matching the condition. Nulls from non-matching rows are excluded by count.",
        },
    },
    // ===== JOINS =====
    {
        id: "left-anti-join",
        title: "Find Records Not in Another Table (Anti Join)",
        company: "Amazon",
        difficulty: "Medium",
        topics: ["Joins", "Anti Join"],
        acceptanceRate: 65,
        description: "Given a customers DataFrame and an orders DataFrame (both have customer_id), find all customers who have never placed an order using a left anti join.",
        examples: [
            { input: "customers: id=1 Alice, id=2 Bob, id=3 Charlie\norders: customer_id=1, customer_id=1", output: "id=2 Bob, id=3 Charlie (no orders)" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\n\ndef transform(customers: DataFrame, orders: DataFrame) -> DataFrame:\n    """Find customers with no orders using anti join."""\n    # Your code here\n    pass',
        hints: ["Use df.join(other, on=..., how='left_anti').", "Anti join keeps rows from left that have NO match in right.", "This is equivalent to NOT IN or NOT EXISTS in SQL."],
        solution: {
            code: 'from pyspark.sql import DataFrame\n\ndef transform(customers: DataFrame, orders: DataFrame) -> DataFrame:\n    return customers.join(\n        orders,\n        customers["customer_id"] == orders["customer_id"],\n        "left_anti"\n    )',
            explanation: "left_anti join returns rows from the left DataFrame that have NO matching rows in the right. It's the most efficient way to find 'not in' relationships in Spark.",
        },
    },
    {
        id: "self-join-hierarchy",
        title: "Self Join for Employee Hierarchy",
        company: "Google",
        difficulty: "Medium",
        topics: ["Joins", "Self Join"],
        acceptanceRate: 55,
        description: "Given an employees DataFrame (id, name, manager_id), perform a self join to produce a result with employee_name and manager_name columns.",
        examples: [
            { input: "id=1 Alice manager_id=null\nid=2 Bob manager_id=1\nid=3 Charlie manager_id=1", output: "Bob -> Alice\nCharlie -> Alice\nAlice -> null" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Self join to get employee and manager names."""\n    # Your code here\n    pass',
        hints: ["Create two aliases of the same DataFrame.", "Join on emp.manager_id == mgr.id.", "Use a left join to include employees without managers."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    emp = df.alias("emp")\n    mgr = df.alias("mgr")\n    return emp.join(\n        mgr,\n        F.col("emp.manager_id") == F.col("mgr.id"),\n        "left"\n    ).select(\n        F.col("emp.name").alias("employee_name"),\n        F.col("mgr.name").alias("manager_name")\n    )',
            explanation: "Self join aliases the same DataFrame twice. Left join ensures employees without managers (CEO) are included. Qualified column names avoid ambiguity.",
        },
    },
    // ===== WINDOW FUNCTIONS =====
    {
        id: "running-total-window",
        title: "Running Total with Window Function",
        company: "Meta",
        difficulty: "Medium",
        topics: ["Window Functions", "Running Total"],
        acceptanceRate: 62,
        description: "Given a DataFrame of transactions (date, amount, category), compute a running total of amount within each category, ordered by date.",
        examples: [
            { input: "date=2024-01-01, amount=100, category=A\ndate=2024-01-02, amount=200, category=A\ndate=2024-01-01, amount=50, category=B", output: "A: 100, 300 (running)\nB: 50" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\nfrom pyspark.sql.window import Window\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Add running_total column partitioned by category, ordered by date."""\n    # Your code here\n    pass',
        hints: ["Define a Window: Window.partitionBy('category').orderBy('date').", "Use rowsBetween(Window.unboundedPreceding, Window.currentRow).", "Apply F.sum('amount').over(window)."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\nfrom pyspark.sql.window import Window\n\ndef transform(df: DataFrame) -> DataFrame:\n    w = Window.partitionBy("category").orderBy("date").rowsBetween(\n        Window.unboundedPreceding, Window.currentRow\n    )\n    return df.withColumn("running_total", F.sum("amount").over(w))',
            explanation: "Window.partitionBy creates independent groups. orderBy determines the running order. rowsBetween defines the frame from start to current row. sum().over() computes within this frame.",
        },
    },
    {
        id: "rank-vs-dense-rank",
        title: "Rank vs Dense Rank",
        company: "LinkedIn",
        difficulty: "Medium",
        topics: ["Window Functions", "Ranking"],
        acceptanceRate: 68,
        description: "Given a DataFrame of students (name, subject, score), add both rank and dense_rank columns within each subject, ordered by score descending.",
        examples: [
            { input: "Alice Math 95, Bob Math 95, Charlie Math 90", output: "Alice: rank=1, dense_rank=1\nBob: rank=1, dense_rank=1\nCharlie: rank=3, dense_rank=2" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\nfrom pyspark.sql.window import Window\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Add rank and dense_rank within each subject by score desc."""\n    # Your code here\n    pass',
        hints: ["Window spec: partitionBy('subject').orderBy(F.desc('score')).", "F.rank().over(w) skips ranks for ties.", "F.dense_rank().over(w) doesn't skip ranks."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\nfrom pyspark.sql.window import Window\n\ndef transform(df: DataFrame) -> DataFrame:\n    w = Window.partitionBy("subject").orderBy(F.desc("score"))\n    return df.withColumn("rank", F.rank().over(w)) \\\n             .withColumn("dense_rank", F.dense_rank().over(w))',
            explanation: "rank() assigns the same rank to ties but skips subsequent ranks (1,1,3). dense_rank() also ties but doesn't skip (1,1,2). Both use the same window spec.",
        },
    },
    {
        id: "lag-lead-comparison",
        title: "Compare with Previous/Next Row (lag/lead)",
        company: "Uber",
        difficulty: "Medium",
        topics: ["Window Functions", "lag", "lead"],
        acceptanceRate: 58,
        description: "Given a DataFrame of daily metrics (date, revenue), add columns for previous_day_revenue (lag), next_day_revenue (lead), and day_over_day_change (current - previous).",
        examples: [
            { input: "2024-01-01: 100\n2024-01-02: 120\n2024-01-03: 90", output: "Day1: prev=null, next=120, change=null\nDay2: prev=100, next=90, change=20\nDay3: prev=120, next=null, change=-30" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\nfrom pyspark.sql.window import Window\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Add lag, lead, and day-over-day change columns."""\n    # Your code here\n    pass',
        hints: ["Use F.lag('revenue', 1).over(window) for previous row.", "Use F.lead('revenue', 1).over(window) for next row.", "Subtract lag from current for day-over-day change."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\nfrom pyspark.sql.window import Window\n\ndef transform(df: DataFrame) -> DataFrame:\n    w = Window.orderBy("date")\n    return df.withColumn("previous_day_revenue", F.lag("revenue", 1).over(w)) \\\n             .withColumn("next_day_revenue", F.lead("revenue", 1).over(w)) \\\n             .withColumn("day_over_day_change",\n                         F.col("revenue") - F.col("previous_day_revenue"))',
            explanation: "lag(col, n) accesses n rows before. lead(col, n) accesses n rows after. Both return null at boundaries. Simple subtraction computes the change.",
        },
    },
    // ===== UDFs =====
    {
        id: "create-custom-udf",
        title: "Create and Apply a Custom UDF",
        company: "Airbnb",
        difficulty: "Medium",
        topics: ["UDFs", "Data Transformation"],
        acceptanceRate: 62,
        description: "Write a PySpark UDF that categorizes a numeric score into grades: A (90-100), B (80-89), C (70-79), D (60-69), F (<60). Apply it to create a new 'grade' column.",
        examples: [
            { input: "student=Alice, score=95\nstudent=Bob, score=72", output: "Alice: grade=A\nBob: grade=C" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\nfrom pyspark.sql.types import StringType\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Add grade column using a custom UDF."""\n    # Your code here\n    pass',
        hints: ["Define a Python function for the grading logic.", "Register it with F.udf(func, StringType()).", "Apply with df.withColumn('grade', grade_udf(F.col('score')))."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\nfrom pyspark.sql.types import StringType\n\ndef transform(df: DataFrame) -> DataFrame:\n    def assign_grade(score):\n        if score is None: return None\n        if score >= 90: return "A"\n        if score >= 80: return "B"\n        if score >= 70: return "C"\n        if score >= 60: return "D"\n        return "F"\n    \n    grade_udf = F.udf(assign_grade, StringType())\n    return df.withColumn("grade", grade_udf(F.col("score")))',
            explanation: "UDFs wrap Python functions for use in Spark. The return type must be specified. Note: UDFs are slower than native Spark functions due to serialization overhead.",
        },
    },
    // ===== DATA CLEANING =====
    {
        id: "handle-duplicates",
        title: "Handle Duplicates with dropDuplicates",
        company: "Amazon",
        difficulty: "Easy",
        topics: ["Data Cleaning", "Deduplication"],
        acceptanceRate: 88,
        description: "Given a DataFrame of user events with possible duplicates, deduplicate based on (user_id, event_type), keeping the first occurrence (earliest timestamp).",
        examples: [
            { input: "user=1, event=click, ts=10:00\nuser=1, event=click, ts=10:05\nuser=1, event=purchase, ts=10:10", output: "user=1 click (10:00 only)\nuser=1 purchase (10:10)" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\nfrom pyspark.sql.window import Window\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Deduplicate by user_id and event_type, keeping earliest."""\n    # Your code here\n    pass',
        hints: ["Simple approach: df.dropDuplicates(['user_id', 'event_type']).", "For keeping earliest: use row_number() with window ordered by timestamp.", "Filter where row_number == 1."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\nfrom pyspark.sql.window import Window\n\ndef transform(df: DataFrame) -> DataFrame:\n    w = Window.partitionBy("user_id", "event_type").orderBy("timestamp")\n    return df.withColumn("rn", F.row_number().over(w)) \\\n             .filter(F.col("rn") == 1) \\\n             .drop("rn")',
            explanation: "row_number() assigns 1 to the first row per group (earliest by timestamp). Filtering rn==1 keeps only first occurrences. Drop the helper column afterward.",
        },
    },
    {
        id: "fill-nulls-with-defaults",
        title: "Fill Nulls with Column-Specific Defaults",
        company: "Google",
        difficulty: "Easy",
        topics: ["Data Cleaning", "Null Handling"],
        acceptanceRate: 90,
        description: "Given a DataFrame with columns (name, age, salary, department), fill nulls: age with 0, salary with the column median, and department with 'Unknown'.",
        examples: [
            { input: "name=Alice, age=null, salary=null, dept=null", output: "name=Alice, age=0, salary=<median>, dept=Unknown" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Fill nulls with column-specific defaults."""\n    # Your code here\n    pass',
        hints: ["Use df.fillna({'column': value}) for simple fills.", "For median: compute with df.approxQuantile('salary', [0.5], 0.01).", "Chain multiple transformations."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    median_salary = df.approxQuantile("salary", [0.5], 0.01)[0]\n    return df.fillna({\n        "age": 0,\n        "salary": median_salary,\n        "department": "Unknown"\n    })',
            explanation: "fillna() accepts a dict mapping column names to default values. approxQuantile computes approximate median efficiently on large datasets.",
        },
    },
    // ===== PIVOTING & RESHAPING =====
    {
        id: "pivot-table",
        title: "Create a Pivot Table",
        company: "Meta",
        difficulty: "Medium",
        topics: ["Pivoting", "Reshaping"],
        acceptanceRate: 55,
        description: "Given a DataFrame of sales (salesperson, quarter, revenue), pivot it so each quarter becomes a column, showing total revenue per salesperson per quarter.",
        examples: [
            { input: "Alice Q1 100, Alice Q2 150, Bob Q1 200", output: "+------+---+----+\n|person|Q1 |Q2  |\n+------+---+----+\n|Alice |100|150 |\n|Bob   |200|null|\n+------+---+----+" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Pivot sales data: quarters as columns."""\n    # Your code here\n    pass',
        hints: ["Use df.groupBy('salesperson').pivot('quarter').", "Chain .sum('revenue') or .agg(F.sum('revenue')).", "Specify pivot values for performance: .pivot('quarter', ['Q1','Q2','Q3','Q4'])."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    return df.groupBy("salesperson") \\\n             .pivot("quarter") \\\n             .sum("revenue")',
            explanation: "pivot() reshapes data from long to wide format. groupBy sets the row keys, pivot sets the new column names, and sum() is the aggregation applied.",
        },
    },
    {
        id: "unpivot-melt",
        title: "Unpivot (Melt) Wide to Long Format",
        company: "Stripe",
        difficulty: "Medium",
        topics: ["Pivoting", "Reshaping"],
        acceptanceRate: 50,
        description: "Given a wide DataFrame with columns (id, jan_sales, feb_sales, mar_sales), unpivot it to long format with columns (id, month, sales).",
        examples: [
            { input: "id=1, jan=100, feb=200, mar=150", output: "id=1, month=jan, sales=100\nid=1, month=feb, sales=200\nid=1, month=mar, sales=150" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Unpivot wide sales data to long format."""\n    # Your code here\n    pass',
        hints: ["Use stack() via selectExpr.", "Format: stack(N, 'name1', col1, 'name2', col2, ...).", "Or use F.explode with F.create_map."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    return df.selectExpr(\n        "id",\n        "stack(3, \'jan\', jan_sales, \'feb\', feb_sales, \'mar\', mar_sales) as (month, sales)"\n    )',
            explanation: "stack(n, name1, val1, ...) creates n rows from each input row, unpivoting columns into rows. selectExpr allows SQL expressions inline.",
        },
    },
    // ===== STRUCT & COMPLEX TYPES =====
    {
        id: "explode-array-column",
        title: "Explode an Array Column",
        company: "Netflix",
        difficulty: "Easy",
        topics: ["Complex Types", "Arrays"],
        acceptanceRate: 82,
        description: "Given a DataFrame with columns (user_id, genres) where genres is an array, explode it so each genre gets its own row.",
        examples: [
            { input: "user=1, genres=[Action, Comedy]\nuser=2, genres=[Drama]", output: "user=1, genre=Action\nuser=1, genre=Comedy\nuser=2, genre=Drama" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Explode genres array into individual rows."""\n    # Your code here\n    pass',
        hints: ["Use F.explode('genres').", "df.select('user_id', F.explode('genres').alias('genre')).", "explode_outer keeps rows with empty arrays (as null)."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    return df.select(\n        F.col("user_id"),\n        F.explode(F.col("genres")).alias("genre")\n    )',
            explanation: "explode() takes an array column and creates one row per element. alias() names the new column. Rows with null arrays are dropped (use explode_outer to keep them).",
        },
    },
    {
        id: "flatten-nested-structs",
        title: "Flatten Nested Struct Columns",
        company: "Airbnb",
        difficulty: "Medium",
        topics: ["Complex Types", "Structs"],
        acceptanceRate: 58,
        description: "Given a DataFrame with a nested struct column address containing (street, city, state, zip), flatten it into top-level columns.",
        examples: [
            { input: "name=Alice, address={street='123 Main', city='NYC', state='NY', zip='10001'}", output: "name=Alice, street='123 Main', city='NYC', state='NY', zip='10001'" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Flatten nested address struct into top-level columns."""\n    # Your code here\n    pass',
        hints: ["Access struct fields with F.col('address.street').", "Use select() to pick individual nested fields.", "Or use df.select('name', 'address.*') for automatic flattening."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    return df.select(\n        F.col("name"),\n        F.col("address.street").alias("street"),\n        F.col("address.city").alias("city"),\n        F.col("address.state").alias("state"),\n        F.col("address.zip").alias("zip")\n    )',
            explanation: "Dot notation (address.street) accesses nested struct fields. alias() provides clean top-level names. The shorthand df.select('name', 'address.*') also works.",
        },
    },
    // ===== PERFORMANCE & OPTIMIZATION =====
    {
        id: "broadcast-join",
        title: "Optimize Join with Broadcast",
        company: "Uber",
        difficulty: "Medium",
        topics: ["Performance", "Broadcast Join"],
        acceptanceRate: 65,
        description: "Given a large transactions DataFrame and a small lookup DataFrame (country codes to names), perform an optimized join using broadcast.",
        examples: [
            { input: "transactions: millions of rows\nlookup: 200 country codes", output: "Joined DataFrame with country names added" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(transactions: DataFrame, lookup: DataFrame) -> DataFrame:\n    """Join transactions with country lookup using broadcast."""\n    # Your code here\n    pass',
        hints: ["Use F.broadcast(small_df) to hint broadcast.", "This sends the small table to all executors.", "Avoids expensive shuffle of the large table."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(transactions: DataFrame, lookup: DataFrame) -> DataFrame:\n    return transactions.join(\n        F.broadcast(lookup),\n        transactions["country_code"] == lookup["code"],\n        "left"\n    ).drop(lookup["code"])',
            explanation: "broadcast() sends the small lookup table to all worker nodes, converting the join from a shuffle join to a map-side join. This eliminates expensive data shuffling across the cluster.",
        },
    },
    {
        id: "repartition-and-coalesce",
        title: "Repartition vs Coalesce",
        company: "Amazon",
        difficulty: "Medium",
        topics: ["Performance", "Partitioning"],
        acceptanceRate: 60,
        description: "Given a DataFrame, demonstrate when to use repartition() vs coalesce(). Write a function that increases partitions to 100 for a heavy computation, then reduces back to 10 before writing.",
        examples: [
            { input: "df with default partitions", output: "df repartitioned to 100 for processing, coalesced to 10 for output" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Repartition for processing, coalesce for output."""\n    # Your code here\n    pass',
        hints: ["repartition(n) does a full shuffle — use to increase partitions.", "coalesce(n) avoids shuffle — use to decrease partitions.", "Repartition by key: repartition(n, 'column') for co-located data."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef transform(df: DataFrame) -> DataFrame:\n    # Increase partitions for parallel processing\n    df_wide = df.repartition(100)\n    \n    # Heavy computation that benefits from more partitions\n    df_processed = df_wide.withColumn(\n        "processed", F.upper(F.col("name"))\n    )\n    \n    # Reduce partitions for efficient output (no shuffle)\n    return df_processed.coalesce(10)',
            explanation: "repartition(100) does a full shuffle to create 100 evenly-distributed partitions for parallel processing. coalesce(10) merges partitions WITHOUT shuffle, ideal for reducing partition count before writing.",
        },
    },
    // ===== ADVANCED =====
    {
        id: "sessionize-user-events",
        title: "Sessionize User Events",
        company: "Google",
        difficulty: "Hard",
        topics: ["Window Functions", "Sessionization"],
        acceptanceRate: 35,
        description: "Given a DataFrame of user events (user_id, event_time), create session IDs. A new session starts when the gap between consecutive events exceeds 30 minutes.",
        examples: [
            { input: "user=1 10:00, user=1 10:15, user=1 11:00, user=1 11:10", output: "user=1 10:00 session=1, user=1 10:15 session=1, user=1 11:00 session=2, user=1 11:10 session=2" },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\nfrom pyspark.sql.window import Window\n\ndef transform(df: DataFrame) -> DataFrame:\n    """Assign session IDs based on 30-minute gaps."""\n    # Your code here\n    pass',
        hints: ["Use lag() to get previous event time.", "Calculate time difference in minutes.", "Mark new sessions where gap > 30, then use cumulative sum for session IDs."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\nfrom pyspark.sql.window import Window\n\ndef transform(df: DataFrame) -> DataFrame:\n    w = Window.partitionBy("user_id").orderBy("event_time")\n    \n    return df.withColumn("prev_time", F.lag("event_time").over(w)) \\\n             .withColumn("gap_minutes",\n                 (F.unix_timestamp("event_time") - F.unix_timestamp("prev_time")) / 60\n             ) \\\n             .withColumn("new_session",\n                 F.when(\n                     F.col("prev_time").isNull() | (F.col("gap_minutes") > 30), 1\n                 ).otherwise(0)\n             ) \\\n             .withColumn("session_id",\n                 F.sum("new_session").over(w)\n             ) \\\n             .drop("prev_time", "gap_minutes", "new_session")',
            explanation: "Classic sessionization: (1) lag() gets previous time, (2) compute gap in minutes, (3) flag new sessions where gap>30 or first event, (4) cumulative sum of flags assigns session IDs.",
        },
    },
    {
        id: "slowly-changing-dimension",
        title: "Slowly Changing Dimension Type 2 (SCD2)",
        company: "Amazon",
        difficulty: "Hard",
        topics: ["ETL", "SCD", "Data Warehousing"],
        acceptanceRate: 30,
        description: "Implement SCD Type 2 merge logic. Given an existing dimension table and incoming updates, produce the merged result where changed records get new rows with updated effective dates, and old records are marked as inactive.",
        examples: [
            { input: 'existing: id=1 name="Alice" active=true eff_from=2024-01-01\nnew: id=1 name="Alice Smith"', output: 'id=1 name="Alice" active=false eff_to=2024-03-01\nid=1 name="Alice Smith" active=true eff_from=2024-03-01' },
        ],
        starterCode: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef scd2_merge(existing: DataFrame, updates: DataFrame, key: str, compare_cols: list) -> DataFrame:\n    """Perform SCD Type 2 merge."""\n    # Your code here\n    pass',
        hints: ["Join on key to find matching records.", "Compare columns to detect actual changes.", "For changed records: close old row (is_active=false, end_date=today) and insert new row.", "Union unchanged + closed old + new active records."],
        solution: {
            code: 'from pyspark.sql import DataFrame\nimport pyspark.sql.functions as F\n\ndef scd2_merge(existing: DataFrame, updates: DataFrame, key: str, compare_cols: list) -> DataFrame:\n    today = F.current_date()\n    \n    # Join to find matches\n    joined = existing.filter(F.col("is_active") == True).join(\n        updates, key, "full_outer"\n    )\n    \n    # Detect changes\n    change_condition = F.lit(False)\n    for col in compare_cols:\n        change_condition = change_condition | (\n            F.col(f"existing.{col}") != F.col(f"updates.{col}")\n        )\n    \n    # Unchanged records (keep as-is)\n    unchanged = existing.filter(F.col("is_active") == False)\n    \n    # Close changed records\n    closed = joined.filter(change_condition).select(\n        existing["*"]\n    ).withColumn("is_active", F.lit(False)) \\\n     .withColumn("effective_to", today)\n    \n    # New versions of changed records\n    new_active = updates.withColumn("is_active", F.lit(True)) \\\n        .withColumn("effective_from", today) \\\n        .withColumn("effective_to", F.lit(None))\n    \n    # No-change active records\n    no_change_active = joined.filter(~change_condition).select(existing["*"])\n    \n    return unchanged.unionByName(closed).unionByName(new_active).unionByName(no_change_active)',
            explanation: "SCD2 creates new rows for changed records while closing old ones. The key steps: detect changes via column comparison, close old rows by setting is_active=false and end date, create new active rows with today's start date.",
        },
    },
];

export function getPySparkProblemById(id: string): PySparkProblem | undefined {
    return PYSPARK_PROBLEMS.find((p) => p.id === id);
}

export function getPySparkProblemsByDifficulty(difficulty: string): PySparkProblem[] {
    if (difficulty === "All") return PYSPARK_PROBLEMS;
    return PYSPARK_PROBLEMS.filter((p) => p.difficulty === difficulty);
}
