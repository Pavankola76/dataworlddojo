export type SQLProblem = {
    id: string;
    title: string;
    company: string;
    difficulty: "Easy" | "Medium" | "Hard";
    topics: string[];
    acceptanceRate: number;
    description: string;
    tableSchema: {
        tableName: string;
        columns: { name: string; type: string; description: string }[];
    }[];
    sampleInput: Record<string, any>[];
    expectedOutput: {
        columns: string[];
        rows: (string | number | null)[][];
    };
    starterCode: string;
    hints: string[];
    solution: {
        query: string;
        explanation: string;
    };
    setupSQL: string;
};

export const SQL_PROBLEMS: SQLProblem[] = [
    // ===== SELECT & WHERE (Easy) =====
    {
        id: "amazon-products-above-100",
        title: "Retrieve Product Listings Above $100",
        company: "Amazon",
        difficulty: "Easy",
        topics: ["SELECT", "WHERE"],
        acceptanceRate: 92,
        description: "Given a table of Amazon product listings, write a query to find all products with a price greater than $100. Return the product name and price, ordered by price descending.",
        tableSchema: [{
            tableName: "products", columns: [
                { name: "product_id", type: "INTEGER", description: "Unique product ID" },
                { name: "product_name", type: "TEXT", description: "Name of product" },
                { name: "category", type: "TEXT", description: "Product category" },
                { name: "price", type: "DECIMAL", description: "Product price" },
            ]
        }],
        sampleInput: [
            { product_id: 1, product_name: "Kindle", category: "Electronics", price: 89.99 },
            { product_id: 2, product_name: "Echo Dot", category: "Electronics", price: 49.99 },
            { product_id: 3, product_name: "Fire TV Stick 4K", category: "Electronics", price: 149.99 },
            { product_id: 4, product_name: "Ring Doorbell", category: "Smart Home", price: 199.99 },
            { product_id: 5, product_name: "Fire Tablet", category: "Electronics", price: 59.99 },
        ],
        expectedOutput: {
            columns: ["product_name", "price"],
            rows: [["Ring Doorbell", 199.99], ["Fire TV Stick 4K", 149.99]],
        },
        starterCode: "-- Write your SQL query here\\nSELECT",
        hints: [
            "Use WHERE to filter rows based on a condition.",
            "The condition should check if price > 100.",
            "Use ORDER BY price DESC to sort descending.",
        ],
        solution: {
            query: "SELECT product_name, price\\nFROM products\\nWHERE price > 100\\nORDER BY price DESC;",
            explanation: "We SELECT the two required columns, filter with WHERE price > 100, and sort descending with ORDER BY price DESC.",
        },
        setupSQL: "CREATE TABLE products (product_id INTEGER, product_name TEXT, category TEXT, price REAL); INSERT INTO products VALUES (1, 'Kindle', 'Electronics', 89.99), (2, 'Echo Dot', 'Electronics', 49.99), (3, 'Fire TV Stick 4K', 'Electronics', 149.99), (4, 'Ring Doorbell', 'Smart Home', 199.99), (5, 'Fire Tablet', 'Electronics', 59.99);",
    },
    {
        id: "netflix-active-subscriptions",
        title: "Filter Active Subscriptions",
        company: "Netflix",
        difficulty: "Easy",
        topics: ["SELECT", "WHERE"],
        acceptanceRate: 88,
        description: "Given a table of Netflix user subscriptions, find all users who have an active subscription (status = 'active'). Return user_name and plan_type.",
        tableSchema: [{
            tableName: "subscriptions", columns: [
                { name: "user_id", type: "INTEGER", description: "Unique user ID" },
                { name: "user_name", type: "TEXT", description: "User's name" },
                { name: "plan_type", type: "TEXT", description: "Subscription plan" },
                { name: "status", type: "TEXT", description: "active or cancelled" },
            ]
        }],
        sampleInput: [
            { user_id: 1, user_name: "Alice", plan_type: "Premium", status: "active" },
            { user_id: 2, user_name: "Bob", plan_type: "Basic", status: "cancelled" },
            { user_id: 3, user_name: "Charlie", plan_type: "Standard", status: "active" },
        ],
        expectedOutput: { columns: ["user_name", "plan_type"], rows: [["Alice", "Premium"], ["Charlie", "Standard"]] },
        starterCode: "-- Write your SQL query here\\nSELECT",
        hints: ["Filter using WHERE status = 'active'.", "Select only user_name and plan_type.", "No ordering is required."],
        solution: { query: "SELECT user_name, plan_type\\nFROM subscriptions\\nWHERE status = 'active';", explanation: "Simple filter on the status column." },
        setupSQL: "CREATE TABLE subscriptions (user_id INTEGER, user_name TEXT, plan_type TEXT, status TEXT); INSERT INTO subscriptions VALUES (1, 'Alice', 'Premium', 'active'), (2, 'Bob', 'Basic', 'cancelled'), (3, 'Charlie', 'Standard', 'active');",
    },

    // ===== AGGREGATION & GROUP BY (Easy/Medium) =====
    {
        id: "amazon-avg-review-ratings",
        title: "Average Review Ratings by Product Category",
        company: "Amazon",
        difficulty: "Easy",
        topics: ["GROUP BY", "AVG"],
        acceptanceRate: 78,
        description: "Given a table of product reviews, calculate the average rating for each product category. Round the result to 2 decimal places. Order by average rating descending.",
        tableSchema: [{
            tableName: "reviews", columns: [
                { name: "review_id", type: "INTEGER", description: "Unique review ID" },
                { name: "product_id", type: "INTEGER", description: "Product ID" },
                { name: "category", type: "TEXT", description: "Product category" },
                { name: "rating", type: "INTEGER", description: "Rating 1-5" },
            ]
        }],
        sampleInput: [
            { review_id: 1, product_id: 101, category: "Electronics", rating: 5 },
            { review_id: 2, product_id: 102, category: "Electronics", rating: 4 },
            { review_id: 3, product_id: 103, category: "Books", rating: 3 },
            { review_id: 4, product_id: 104, category: "Books", rating: 5 },
            { review_id: 5, product_id: 105, category: "Clothing", rating: 2 },
        ],
        expectedOutput: { columns: ["category", "avg_rating"], rows: [["Electronics", 4.5], ["Books", 4.0], ["Clothing", 2.0]] },
        starterCode: "-- Write your SQL query here\\nSELECT",
        hints: ["Use GROUP BY category.", "Use ROUND(AVG(rating), 2) to get the average.", "Order by avg_rating DESC."],
        solution: { query: "SELECT category, ROUND(AVG(rating), 2) AS avg_rating\\nFROM reviews\\nGROUP BY category\\nORDER BY avg_rating DESC;", explanation: "Group by category, compute the average rating with ROUND and AVG, then order descending." },
        setupSQL: "CREATE TABLE reviews (review_id INTEGER, product_id INTEGER, category TEXT, rating INTEGER); INSERT INTO reviews VALUES (1,101,'Electronics',5),(2,102,'Electronics',4),(3,103,'Books',3),(4,104,'Books',5),(5,105,'Clothing',2);",
    },
    {
        id: "meta-posts-per-user-month",
        title: "Count Posts Per User Per Month",
        company: "Meta",
        difficulty: "Medium",
        topics: ["GROUP BY", "COUNT", "Date Functions"],
        acceptanceRate: 65,
        description: "Given a table of user posts, count the number of posts each user made per month. Return user_id, month (as text YYYY-MM), and post_count. Order by user_id, month.",
        tableSchema: [{
            tableName: "posts", columns: [
                { name: "post_id", type: "INTEGER", description: "Unique post ID" },
                { name: "user_id", type: "INTEGER", description: "User who posted" },
                { name: "content", type: "TEXT", description: "Post content" },
                { name: "created_at", type: "DATE", description: "Post date" },
            ]
        }],
        sampleInput: [
            { post_id: 1, user_id: 1, content: "Hello!", created_at: "2024-01-15" },
            { post_id: 2, user_id: 1, content: "Another post", created_at: "2024-01-20" },
            { post_id: 3, user_id: 1, content: "Feb post", created_at: "2024-02-10" },
            { post_id: 4, user_id: 2, content: "Hi there", created_at: "2024-01-05" },
        ],
        expectedOutput: { columns: ["user_id", "month", "post_count"], rows: [[1, "2024-01", 2], [1, "2024-02", 1], [2, "2024-01", 1]] },
        starterCode: "-- Write your SQL query here\\nSELECT",
        hints: ["Use strftime('%Y-%m', created_at) to extract year-month in SQLite.", "GROUP BY user_id and the month expression.", "Use COUNT(*) for the post count."],
        solution: { query: "SELECT user_id, strftime('%Y-%m', created_at) AS month, COUNT(*) AS post_count\\nFROM posts\\nGROUP BY user_id, month\\nORDER BY user_id, month;", explanation: "Extract the month from dates, group by user and month, then count." },
        setupSQL: "CREATE TABLE posts (post_id INTEGER, user_id INTEGER, content TEXT, created_at DATE); INSERT INTO posts VALUES (1,1,'Hello!','2024-01-15'),(2,1,'Another post','2024-01-20'),(3,1,'Feb post','2024-02-10'),(4,2,'Hi there','2024-01-05');",
    },

    // ===== JOINs (Medium) =====
    {
        id: "amazon-products-never-purchased",
        title: "Products Never Purchased",
        company: "Amazon",
        difficulty: "Medium",
        topics: ["LEFT JOIN", "Anti-Join"],
        acceptanceRate: 60,
        description: "Given a products table and an orders table, find all products that have never been purchased. Return the product_name only.",
        tableSchema: [
            {
                tableName: "products", columns: [
                    { name: "product_id", type: "INTEGER", description: "Unique product ID" },
                    { name: "product_name", type: "TEXT", description: "Product name" },
                ]
            },
            {
                tableName: "orders", columns: [
                    { name: "order_id", type: "INTEGER", description: "Order ID" },
                    { name: "product_id", type: "INTEGER", description: "Ordered product ID" },
                ]
            },
        ],
        sampleInput: [
            { product_id: 1, product_name: "Widget A" },
            { product_id: 2, product_name: "Widget B" },
            { product_id: 3, product_name: "Widget C" },
        ],
        expectedOutput: { columns: ["product_name"], rows: [["Widget C"]] },
        starterCode: "-- Write your SQL query here\\nSELECT",
        hints: ["Think about LEFT JOIN where the right side is NULL.", "Join products to orders on product_id.", "Filter WHERE orders.order_id IS NULL."],
        solution: { query: "SELECT p.product_name\\nFROM products p\\nLEFT JOIN orders o ON p.product_id = o.product_id\\nWHERE o.order_id IS NULL;", explanation: "A LEFT JOIN keeps all products. Where there is no matching order, the order columns are NULL. Filtering on IS NULL gives us products never purchased." },
        setupSQL: "CREATE TABLE products (product_id INTEGER, product_name TEXT); CREATE TABLE orders (order_id INTEGER, product_id INTEGER); INSERT INTO products VALUES (1,'Widget A'),(2,'Widget B'),(3,'Widget C'); INSERT INTO orders VALUES (101,1),(102,2),(103,1);",
    },
    {
        id: "meta-users-never-posted",
        title: "Users Who Never Posted",
        company: "Meta",
        difficulty: "Medium",
        topics: ["LEFT JOIN", "Anti-Join"],
        acceptanceRate: 62,
        description: "Given a users table and a posts table, find all users who have never made a post. Return only user_name.",
        tableSchema: [
            { tableName: "users", columns: [{ name: "user_id", type: "INTEGER", description: "Unique user ID" }, { name: "user_name", type: "TEXT", description: "Username" }] },
            { tableName: "posts", columns: [{ name: "post_id", type: "INTEGER", description: "Post ID" }, { name: "user_id", type: "INTEGER", description: "Poster's ID" }] },
        ],
        sampleInput: [{ user_id: 1, user_name: "Alice" }, { user_id: 2, user_name: "Bob" }, { user_id: 3, user_name: "Charlie" }],
        expectedOutput: { columns: ["user_name"], rows: [["Charlie"]] },
        starterCode: "-- Write your SQL query here\\nSELECT",
        hints: ["Same anti-join pattern as 'Products Never Purchased'.", "LEFT JOIN users to posts.", "Filter WHERE posts.post_id IS NULL."],
        solution: { query: "SELECT u.user_name\\nFROM users u\\nLEFT JOIN posts p ON u.user_id = p.user_id\\nWHERE p.post_id IS NULL;", explanation: "Classic anti-join: LEFT JOIN then filter for NULL on the right table." },
        setupSQL: "CREATE TABLE users (user_id INTEGER, user_name TEXT); CREATE TABLE posts (post_id INTEGER, user_id INTEGER); INSERT INTO users VALUES (1,'Alice'),(2,'Bob'),(3,'Charlie'); INSERT INTO posts VALUES (1,1),(2,2),(3,1);",
    },

    // ===== WINDOW FUNCTIONS (Medium/Hard) =====
    {
        id: "uber-third-transaction",
        title: "User's Third Transaction",
        company: "Uber",
        difficulty: "Medium",
        topics: ["Window Functions", "CTE", "ROW_NUMBER"],
        acceptanceRate: 67,
        description: "Assume you are given the table below on Uber transactions. Write a query to obtain each user's third transaction. Output the user_id, spend, and transaction_date.",
        tableSchema: [{
            tableName: "transactions", columns: [
                { name: "user_id", type: "INTEGER", description: "Unique user ID" },
                { name: "spend", type: "DECIMAL", description: "Transaction amount" },
                { name: "transaction_date", type: "DATE", description: "Transaction date" },
            ]
        }],
        sampleInput: [
            { user_id: 111, spend: 100.50, transaction_date: "2022-01-08" },
            { user_id: 111, spend: 55.00, transaction_date: "2022-01-10" },
            { user_id: 111, spend: 89.60, transaction_date: "2022-02-12" },
            { user_id: 222, spend: 200.00, transaction_date: "2022-01-18" },
            { user_id: 222, spend: 150.00, transaction_date: "2022-01-25" },
            { user_id: 222, spend: 300.00, transaction_date: "2022-02-10" },
        ],
        expectedOutput: { columns: ["user_id", "spend", "transaction_date"], rows: [[111, 89.6, "2022-02-12"], [222, 300.0, "2022-02-10"]] },
        starterCode: "-- Write your SQL query here\\nSELECT",
        hints: ["Use ROW_NUMBER() with PARTITION BY user_id ORDER BY transaction_date.", "Wrap the window function in a CTE.", "Filter WHERE rn = 3 in the outer query."],
        solution: { query: "WITH ranked AS (\\n  SELECT user_id, spend, transaction_date,\\n    ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY transaction_date) AS rn\\n  FROM transactions\\n)\\nSELECT user_id, spend, transaction_date\\nFROM ranked\\nWHERE rn = 3;", explanation: "We use a CTE with ROW_NUMBER() partitioned by user to number each transaction chronologically, then filter for the 3rd." },
        setupSQL: "CREATE TABLE transactions (user_id INTEGER, spend REAL, transaction_date DATE); INSERT INTO transactions VALUES (111,100.50,'2022-01-08'),(111,55.00,'2022-01-10'),(111,89.60,'2022-02-12'),(222,200.00,'2022-01-18'),(222,150.00,'2022-01-25'),(222,300.00,'2022-02-10');",
    },
    {
        id: "amazon-yoy-growth",
        title: "Year-over-Year Revenue Growth",
        company: "Amazon",
        difficulty: "Hard",
        topics: ["Window Functions", "LAG"],
        acceptanceRate: 38,
        description: "Given monthly revenue data, calculate the year-over-year revenue growth percentage for each month. Return year, month, revenue, and yoy_growth rounded to 2 decimal places. Order by year, month.",
        tableSchema: [{
            tableName: "monthly_revenue", columns: [
                { name: "year", type: "INTEGER", description: "Year" },
                { name: "month", type: "INTEGER", description: "Month number" },
                { name: "revenue", type: "DECIMAL", description: "Revenue for that month" },
            ]
        }],
        sampleInput: [
            { year: 2022, month: 1, revenue: 1000 },
            { year: 2022, month: 2, revenue: 1200 },
            { year: 2023, month: 1, revenue: 1500 },
            { year: 2023, month: 2, revenue: 1300 },
        ],
        expectedOutput: { columns: ["year", "month", "revenue", "yoy_growth"], rows: [[2022, 1, 1000, null], [2022, 2, 1200, null], [2023, 1, 1500, 50.0], [2023, 2, 1300, 8.33]] },
        starterCode: "-- Write your SQL query here\\nSELECT",
        hints: ["Use LAG(revenue, 1) OVER (PARTITION BY month ORDER BY year) to get previous year's revenue for the same month.", "Calculate growth as ROUND((revenue - prev_revenue) * 100.0 / prev_revenue, 2).", "Use a CTE to first compute prev_revenue, then calculate growth."],
        solution: { query: "WITH prev AS (\\n  SELECT year, month, revenue,\\n    LAG(revenue) OVER (PARTITION BY month ORDER BY year) AS prev_rev\\n  FROM monthly_revenue\\n)\\nSELECT year, month, revenue,\\n  ROUND((revenue - prev_rev) * 100.0 / prev_rev, 2) AS yoy_growth\\nFROM prev\\nORDER BY year, month;", explanation: "LAG partitioned by month gives us the same month's revenue from the prior year, letting us compute YoY%." },
        setupSQL: "CREATE TABLE monthly_revenue (year INTEGER, month INTEGER, revenue REAL); INSERT INTO monthly_revenue VALUES (2022,1,1000),(2022,2,1200),(2023,1,1500),(2023,2,1300);",
    },
    {
        id: "netflix-rank-top-shows",
        title: "Rank Top Shows Per Country",
        company: "Netflix",
        difficulty: "Medium",
        topics: ["Window Functions", "RANK"],
        acceptanceRate: 55,
        description: "Given a table of Netflix viewing data by country, rank shows within each country by total views. Return country, show_name, total_views, and rank. Only show the top 3 per country.",
        tableSchema: [{
            tableName: "views", columns: [
                { name: "country", type: "TEXT", description: "Country" },
                { name: "show_name", type: "TEXT", description: "Show title" },
                { name: "total_views", type: "INTEGER", description: "Total views" },
            ]
        }],
        sampleInput: [
            { country: "US", show_name: "Stranger Things", total_views: 50000 },
            { country: "US", show_name: "Wednesday", total_views: 45000 },
            { country: "US", show_name: "The Crown", total_views: 30000 },
            { country: "US", show_name: "Bridgerton", total_views: 25000 },
            { country: "UK", show_name: "The Crown", total_views: 60000 },
            { country: "UK", show_name: "Wednesday", total_views: 40000 },
            { country: "UK", show_name: "Peaky Blinders", total_views: 35000 },
        ],
        expectedOutput: { columns: ["country", "show_name", "total_views", "show_rank"], rows: [["UK", "The Crown", 60000, 1], ["UK", "Wednesday", 40000, 2], ["UK", "Peaky Blinders", 35000, 3], ["US", "Stranger Things", 50000, 1], ["US", "Wednesday", 45000, 2], ["US", "The Crown", 30000, 3]] },
        starterCode: "-- Write your SQL query here\\nSELECT",
        hints: ["Use RANK() OVER (PARTITION BY country ORDER BY total_views DESC).", "Wrap in a CTE and filter WHERE rank <= 3.", "Order by country and rank."],
        solution: { query: "WITH ranked AS (\\n  SELECT country, show_name, total_views,\\n    RANK() OVER (PARTITION BY country ORDER BY total_views DESC) AS show_rank\\n  FROM views\\n)\\nSELECT country, show_name, total_views, show_rank\\nFROM ranked\\nWHERE show_rank <= 3\\nORDER BY country, show_rank;", explanation: "RANK within each country by views descending, then filter for top 3." },
        setupSQL: "CREATE TABLE views (country TEXT, show_name TEXT, total_views INTEGER); INSERT INTO views VALUES ('US','Stranger Things',50000),('US','Wednesday',45000),('US','The Crown',30000),('US','Bridgerton',25000),('UK','The Crown',60000),('UK','Wednesday',40000),('UK','Peaky Blinders',35000);",
    },

    // ===== CTEs & SUBQUERIES (Medium/Hard) =====
    {
        id: "meta-power-users",
        title: "Power Users vs Casual Users",
        company: "Meta",
        difficulty: "Medium",
        topics: ["CTE", "CASE WHEN"],
        acceptanceRate: 50,
        description: "Classify users as 'Power User' if they made 10 or more posts, or 'Casual User' otherwise. Return user_type and user_count.",
        tableSchema: [{
            tableName: "posts", columns: [
                { name: "post_id", type: "INTEGER", description: "Post ID" },
                { name: "user_id", type: "INTEGER", description: "User ID" },
            ]
        }],
        sampleInput: Array.from({ length: 15 }, (_, i) => ({ post_id: i + 1, user_id: i < 12 ? 1 : 2 })),
        expectedOutput: { columns: ["user_type", "user_count"], rows: [["Casual User", 1], ["Power User", 1]] },
        starterCode: "-- Write your SQL query here\\nSELECT",
        hints: ["First, count posts per user in a CTE.", "Use CASE WHEN post_count >= 10 THEN 'Power User' ELSE 'Casual User'.", "Group by user_type in the outer query."],
        solution: { query: "WITH user_posts AS (\\n  SELECT user_id, COUNT(*) AS post_count\\n  FROM posts\\n  GROUP BY user_id\\n)\\nSELECT\\n  CASE WHEN post_count >= 10 THEN 'Power User' ELSE 'Casual User' END AS user_type,\\n  COUNT(*) AS user_count\\nFROM user_posts\\nGROUP BY user_type\\nORDER BY user_type;", explanation: "CTE counts posts per user, then CASE classifies each user, and we count users per type." },
        setupSQL: "CREATE TABLE posts (post_id INTEGER, user_id INTEGER); INSERT INTO posts VALUES (1,1),(2,1),(3,1),(4,1),(5,1),(6,1),(7,1),(8,1),(9,1),(10,1),(11,1),(12,1),(13,2),(14,2),(15,2);",
    },

    // ===== ADVANCED & MIXED (Hard) =====
    {
        id: "microsoft-gaps-and-islands",
        title: "Gaps and Islands Problem",
        company: "Microsoft",
        difficulty: "Hard",
        topics: ["Window Functions", "Gaps and Islands"],
        acceptanceRate: 22,
        description: "Given a table of consecutive login dates per user, identify continuous login streaks (islands). Return user_id, streak_start, streak_end, and streak_length.",
        tableSchema: [{
            tableName: "logins", columns: [
                { name: "user_id", type: "INTEGER", description: "User ID" },
                { name: "login_date", type: "DATE", description: "Login date" },
            ]
        }],
        sampleInput: [
            { user_id: 1, login_date: "2024-01-01" }, { user_id: 1, login_date: "2024-01-02" }, { user_id: 1, login_date: "2024-01-03" },
            { user_id: 1, login_date: "2024-01-10" }, { user_id: 1, login_date: "2024-01-11" },
        ],
        expectedOutput: { columns: ["user_id", "streak_start", "streak_end", "streak_length"], rows: [[1, "2024-01-01", "2024-01-03", 3], [1, "2024-01-10", "2024-01-11", 2]] },
        starterCode: "-- Write your SQL query here\\nSELECT",
        hints: ["Assign ROW_NUMBER() per user ordered by login_date.", "Subtract the row number (in days) from login_date to create a group identifier.", "Consecutive dates share the same group identifier — group by it."],
        solution: { query: "WITH numbered AS (\\n  SELECT user_id, login_date,\\n    DATE(login_date, '-' || (ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) - 1) || ' days') AS grp\\n  FROM logins\\n)\\nSELECT user_id, MIN(login_date) AS streak_start, MAX(login_date) AS streak_end,\\n  COUNT(*) AS streak_length\\nFROM numbered\\nGROUP BY user_id, grp\\nORDER BY user_id, streak_start;", explanation: "The classic Gaps and Islands technique: subtracting a sequential row number from the date creates a constant 'group' value for consecutive dates." },
        setupSQL: "CREATE TABLE logins (user_id INTEGER, login_date DATE); INSERT INTO logins VALUES (1,'2024-01-01'),(1,'2024-01-02'),(1,'2024-01-03'),(1,'2024-01-10'),(1,'2024-01-11');",
    },
    // ===== HAVING =====
    { id: "spotify-popular-genres", title: "Popular Genres with 5+ Artists", company: "Spotify", difficulty: "Easy", topics: ["GROUP BY", "HAVING"], acceptanceRate: 85, description: "Find genres that have 5 or more artists. Return genre and artist_count, ordered by count desc.", tableSchema: [{ tableName: "artists", columns: [{ name: "artist_id", type: "INTEGER", description: "Artist ID" }, { name: "name", type: "TEXT", description: "Artist name" }, { name: "genre", type: "TEXT", description: "Genre" }] }], sampleInput: [{ artist_id: 1, name: "A", genre: "Pop" }, { artist_id: 2, name: "B", genre: "Pop" }, { artist_id: 3, name: "C", genre: "Pop" }, { artist_id: 4, name: "D", genre: "Pop" }, { artist_id: 5, name: "E", genre: "Pop" }, { artist_id: 6, name: "F", genre: "Rock" }, { artist_id: 7, name: "G", genre: "Rock" }], expectedOutput: { columns: ["genre", "artist_count"], rows: [["Pop", 5]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["GROUP BY genre", "Use HAVING COUNT(*) >= 5", "ORDER BY artist_count DESC"], solution: { query: "SELECT genre, COUNT(*) AS artist_count\\nFROM artists\\nGROUP BY genre\\nHAVING COUNT(*) >= 5\\nORDER BY artist_count DESC;", explanation: "HAVING filters groups after aggregation, unlike WHERE which filters rows before." }, setupSQL: "CREATE TABLE artists (artist_id INTEGER, name TEXT, genre TEXT); INSERT INTO artists VALUES (1,'A','Pop'),(2,'B','Pop'),(3,'C','Pop'),(4,'D','Pop'),(5,'E','Pop'),(6,'F','Rock'),(7,'G','Rock');" },
    // ===== DISTINCT =====
    { id: "linkedin-unique-companies", title: "Unique Companies Per Industry", company: "LinkedIn", difficulty: "Easy", topics: ["DISTINCT", "COUNT"], acceptanceRate: 90, description: "Count the number of unique companies in each industry. Return industry and company_count, ordered by count desc.", tableSchema: [{ tableName: "companies", columns: [{ name: "company_id", type: "INTEGER", description: "Company ID" }, { name: "name", type: "TEXT", description: "Company name" }, { name: "industry", type: "TEXT", description: "Industry" }] }], sampleInput: [{ company_id: 1, name: "Google", industry: "Tech" }, { company_id: 2, name: "Meta", industry: "Tech" }, { company_id: 3, name: "JPMorgan", industry: "Finance" }, { company_id: 4, name: "Apple", industry: "Tech" }], expectedOutput: { columns: ["industry", "company_count"], rows: [["Tech", 3], ["Finance", 1]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["Use COUNT(DISTINCT name)", "GROUP BY industry"], solution: { query: "SELECT industry, COUNT(DISTINCT name) AS company_count\\nFROM companies\\nGROUP BY industry\\nORDER BY company_count DESC;", explanation: "COUNT(DISTINCT) counts unique values within each group." }, setupSQL: "CREATE TABLE companies (company_id INTEGER, name TEXT, industry TEXT); INSERT INTO companies VALUES (1,'Google','Tech'),(2,'Meta','Tech'),(3,'JPMorgan','Finance'),(4,'Apple','Tech');" },
    // ===== UNION =====
    { id: "stripe-all-transactions", title: "Combine Credit and Debit Transactions", company: "Stripe", difficulty: "Easy", topics: ["UNION", "SELECT"], acceptanceRate: 82, description: "Combine all credit card and debit card transactions into a single result set. Return transaction_id, amount, and type ('credit' or 'debit'). Order by transaction_id.", tableSchema: [{ tableName: "credit_txns", columns: [{ name: "transaction_id", type: "INTEGER", description: "Transaction ID" }, { name: "amount", type: "REAL", description: "Amount" }] }, { tableName: "debit_txns", columns: [{ name: "transaction_id", type: "INTEGER", description: "Transaction ID" }, { name: "amount", type: "REAL", description: "Amount" }] }], sampleInput: [{ transaction_id: 1, amount: 100 }, { transaction_id: 2, amount: 200 }], expectedOutput: { columns: ["transaction_id", "amount", "type"], rows: [[1, 100.0, "credit"], [2, 200.0, "credit"], [3, 50.0, "debit"], [4, 75.0, "debit"]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["SELECT columns plus a literal string for type", "UNION ALL combines results from two SELECTs", "ORDER BY transaction_id at the end"], solution: { query: "SELECT transaction_id, amount, 'credit' AS type FROM credit_txns\\nUNION ALL\\nSELECT transaction_id, amount, 'debit' AS type FROM debit_txns\\nORDER BY transaction_id;", explanation: "UNION ALL combines rows from both tables. We add a literal column to distinguish types." }, setupSQL: "CREATE TABLE credit_txns (transaction_id INTEGER, amount REAL); CREATE TABLE debit_txns (transaction_id INTEGER, amount REAL); INSERT INTO credit_txns VALUES (1,100.0),(2,200.0); INSERT INTO debit_txns VALUES (3,50.0),(4,75.0);" },
    // ===== EXISTS / NOT EXISTS =====
    { id: "airbnb-hosts-with-reviews", title: "Hosts With At Least One 5-Star Review", company: "Airbnb", difficulty: "Medium", topics: ["EXISTS", "Subquery"], acceptanceRate: 58, description: "Find all hosts who have received at least one 5-star review. Return host_name.", tableSchema: [{ tableName: "hosts", columns: [{ name: "host_id", type: "INTEGER", description: "Host ID" }, { name: "host_name", type: "TEXT", description: "Host name" }] }, { tableName: "reviews", columns: [{ name: "review_id", type: "INTEGER", description: "Review ID" }, { name: "host_id", type: "INTEGER", description: "Host ID" }, { name: "rating", type: "INTEGER", description: "Rating 1-5" }] }], sampleInput: [{ host_id: 1, host_name: "Alice" }, { host_id: 2, host_name: "Bob" }, { host_id: 3, host_name: "Charlie" }], expectedOutput: { columns: ["host_name"], rows: [["Alice"], ["Charlie"]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["Use EXISTS with a correlated subquery", "The subquery checks reviews WHERE rating = 5 AND reviews.host_id = hosts.host_id"], solution: { query: "SELECT h.host_name\\nFROM hosts h\\nWHERE EXISTS (\\n  SELECT 1 FROM reviews r\\n  WHERE r.host_id = h.host_id AND r.rating = 5\\n);", explanation: "EXISTS returns TRUE if the correlated subquery finds at least one matching row." }, setupSQL: "CREATE TABLE hosts (host_id INTEGER, host_name TEXT); CREATE TABLE reviews (review_id INTEGER, host_id INTEGER, rating INTEGER); INSERT INTO hosts VALUES (1,'Alice'),(2,'Bob'),(3,'Charlie'); INSERT INTO reviews VALUES (1,1,5),(2,1,4),(3,2,3),(4,3,5);" },
    // ===== SELF JOIN =====
    { id: "apple-manager-reports", title: "Find Employees and Their Managers", company: "Apple", difficulty: "Medium", topics: ["Self Join", "JOIN"], acceptanceRate: 72, description: "Given an employees table with a manager_id column, find each employee and their manager's name. Exclude employees with no manager. Return employee_name and manager_name.", tableSchema: [{ tableName: "employees", columns: [{ name: "emp_id", type: "INTEGER", description: "Employee ID" }, { name: "employee_name", type: "TEXT", description: "Employee name" }, { name: "manager_id", type: "INTEGER", description: "Manager's employee ID (NULL for CEO)" }] }], sampleInput: [{ emp_id: 1, employee_name: "Tim", manager_id: null }, { emp_id: 2, employee_name: "Craig", manager_id: 1 }, { emp_id: 3, employee_name: "Jony", manager_id: 1 }], expectedOutput: { columns: ["employee_name", "manager_name"], rows: [["Craig", "Tim"], ["Jony", "Tim"]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["JOIN employees to itself: e1 JOIN employees e2 ON e1.manager_id = e2.emp_id", "Use INNER JOIN to exclude NULLs"], solution: { query: "SELECT e.employee_name, m.employee_name AS manager_name\\nFROM employees e\\nINNER JOIN employees m ON e.manager_id = m.emp_id;", explanation: "Self-join: alias the same table twice and join on the manager relationship." }, setupSQL: "CREATE TABLE employees (emp_id INTEGER, employee_name TEXT, manager_id INTEGER); INSERT INTO employees VALUES (1,'Tim',NULL),(2,'Craig',1),(3,'Jony',1);" },
    // ===== COALESCE =====
    { id: "twitter-display-names", title: "Display Name Fallback", company: "Twitter", difficulty: "Easy", topics: ["COALESCE", "NULL Handling"], acceptanceRate: 88, description: "Users can have a display_name or fall back to username. Return user_id and shown_name (display_name if not NULL, otherwise username).", tableSchema: [{ tableName: "users", columns: [{ name: "user_id", type: "INTEGER", description: "User ID" }, { name: "username", type: "TEXT", description: "Username" }, { name: "display_name", type: "TEXT", description: "Display name (nullable)" }] }], sampleInput: [{ user_id: 1, username: "john_d", display_name: "John Doe" }, { user_id: 2, username: "jane_s", display_name: null }], expectedOutput: { columns: ["user_id", "shown_name"], rows: [[1, "John Doe"], [2, "jane_s"]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["COALESCE returns the first non-NULL argument", "COALESCE(display_name, username)"], solution: { query: "SELECT user_id, COALESCE(display_name, username) AS shown_name\\nFROM users;", explanation: "COALESCE picks the first non-NULL value from its arguments." }, setupSQL: "CREATE TABLE users (user_id INTEGER, username TEXT, display_name TEXT); INSERT INTO users VALUES (1,'john_d','John Doe'),(2,'jane_s',NULL);" },
    // ===== DATE Functions =====
    { id: "spotify-new-users-this-month", title: "New Users This Month", company: "Spotify", difficulty: "Medium", topics: ["Date Functions", "WHERE"], acceptanceRate: 70, description: "Find all users who signed up in January 2024. Return user_name and signup_date ordered by signup_date.", tableSchema: [{ tableName: "users", columns: [{ name: "user_id", type: "INTEGER", description: "User ID" }, { name: "user_name", type: "TEXT", description: "Name" }, { name: "signup_date", type: "DATE", description: "Signup date" }] }], sampleInput: [{ user_id: 1, user_name: "Alice", signup_date: "2024-01-05" }, { user_id: 2, user_name: "Bob", signup_date: "2024-02-10" }, { user_id: 3, user_name: "Charlie", signup_date: "2024-01-20" }], expectedOutput: { columns: ["user_name", "signup_date"], rows: [["Alice", "2024-01-05"], ["Charlie", "2024-01-20"]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["Use strftime('%Y-%m', signup_date) = '2024-01'", "Or use BETWEEN for date ranges"], solution: { query: "SELECT user_name, signup_date\\nFROM users\\nWHERE strftime('%Y-%m', signup_date) = '2024-01'\\nORDER BY signup_date;", explanation: "strftime extracts year-month for comparison in SQLite." }, setupSQL: "CREATE TABLE users (user_id INTEGER, user_name TEXT, signup_date DATE); INSERT INTO users VALUES (1,'Alice','2024-01-05'),(2,'Bob','2024-02-10'),(3,'Charlie','2024-01-20');" },
    // ===== STRING Functions =====
    { id: "google-email-domains", title: "Count Users by Email Domain", company: "Google", difficulty: "Medium", topics: ["String Functions", "GROUP BY"], acceptanceRate: 62, description: "Extract the email domain from user emails and count users per domain. Return domain and user_count, ordered by count desc.", tableSchema: [{ tableName: "users", columns: [{ name: "user_id", type: "INTEGER", description: "User ID" }, { name: "email", type: "TEXT", description: "Email address" }] }], sampleInput: [{ user_id: 1, email: "alice@gmail.com" }, { user_id: 2, email: "bob@gmail.com" }, { user_id: 3, email: "charlie@yahoo.com" }], expectedOutput: { columns: ["domain", "user_count"], rows: [["gmail.com", 2], ["yahoo.com", 1]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["Use SUBSTR(email, INSTR(email,'@')+1) to extract domain", "GROUP BY the domain expression"], solution: { query: "SELECT SUBSTR(email, INSTR(email, '@') + 1) AS domain, COUNT(*) AS user_count\\nFROM users\\nGROUP BY domain\\nORDER BY user_count DESC;", explanation: "INSTR finds '@' position, SUBSTR extracts everything after it." }, setupSQL: "CREATE TABLE users (user_id INTEGER, email TEXT); INSERT INTO users VALUES (1,'alice@gmail.com'),(2,'bob@gmail.com'),(3,'charlie@yahoo.com');" },
    // ===== Subquery =====
    { id: "amazon-above-avg-salary", title: "Employees Earning Above Department Average", company: "Amazon", difficulty: "Medium", topics: ["Subquery", "AVG"], acceptanceRate: 55, description: "Find employees whose salary is above their department's average salary. Return employee_name, department, and salary.", tableSchema: [{ tableName: "employees", columns: [{ name: "emp_id", type: "INTEGER", description: "Employee ID" }, { name: "employee_name", type: "TEXT", description: "Name" }, { name: "department", type: "TEXT", description: "Department" }, { name: "salary", type: "REAL", description: "Salary" }] }], sampleInput: [{ emp_id: 1, employee_name: "Alice", department: "Eng", salary: 120000 }, { emp_id: 2, employee_name: "Bob", department: "Eng", salary: 90000 }, { emp_id: 3, employee_name: "Charlie", department: "Eng", salary: 100000 }, { emp_id: 4, employee_name: "Diana", department: "Sales", salary: 80000 }], expectedOutput: { columns: ["employee_name", "department", "salary"], rows: [["Alice", "Eng", 120000.0]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["Use a correlated subquery in WHERE", "Compare salary > (SELECT AVG(salary) FROM employees e2 WHERE e2.department = e1.department)"], solution: { query: "SELECT e1.employee_name, e1.department, e1.salary\\nFROM employees e1\\nWHERE e1.salary > (\\n  SELECT AVG(e2.salary) FROM employees e2\\n  WHERE e2.department = e1.department\\n);", explanation: "The correlated subquery computes the avg salary per department for each row's department." }, setupSQL: "CREATE TABLE employees (emp_id INTEGER, employee_name TEXT, department TEXT, salary REAL); INSERT INTO employees VALUES (1,'Alice','Eng',120000),(2,'Bob','Eng',90000),(3,'Charlie','Eng',100000),(4,'Diana','Sales',80000);" },
    // ===== INNER JOIN Multi-table =====
    { id: "netflix-genre-watch-hours", title: "Total Watch Hours by Genre", company: "Netflix", difficulty: "Medium", topics: ["JOIN", "GROUP BY", "SUM"], acceptanceRate: 68, description: "Join shows and watch_history to find total watch hours per genre. Return genre and total_hours, ordered by total_hours desc.", tableSchema: [{ tableName: "shows", columns: [{ name: "show_id", type: "INTEGER", description: "Show ID" }, { name: "title", type: "TEXT", description: "Title" }, { name: "genre", type: "TEXT", description: "Genre" }] }, { tableName: "watch_history", columns: [{ name: "watch_id", type: "INTEGER", description: "Watch ID" }, { name: "show_id", type: "INTEGER", description: "Show ID" }, { name: "hours", type: "REAL", description: "Hours watched" }] }], sampleInput: [{ show_id: 1, title: "Stranger Things", genre: "Sci-Fi" }, { show_id: 2, title: "The Crown", genre: "Drama" }], expectedOutput: { columns: ["genre", "total_hours"], rows: [["Drama", 8.0], ["Sci-Fi", 5.5]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["JOIN shows and watch_history ON show_id", "GROUP BY genre, SUM(hours)"], solution: { query: "SELECT s.genre, SUM(w.hours) AS total_hours\\nFROM shows s\\nJOIN watch_history w ON s.show_id = w.show_id\\nGROUP BY s.genre\\nORDER BY total_hours DESC;", explanation: "Join to connect watches to their show's genre, then aggregate." }, setupSQL: "CREATE TABLE shows (show_id INTEGER, title TEXT, genre TEXT); CREATE TABLE watch_history (watch_id INTEGER, show_id INTEGER, hours REAL); INSERT INTO shows VALUES (1,'Stranger Things','Sci-Fi'),(2,'The Crown','Drama'); INSERT INTO watch_history VALUES (1,1,2.5),(2,1,3.0),(3,2,5.0),(4,2,3.0);" },
    // ===== CASE WHEN =====
    { id: "stripe-revenue-tiers", title: "Classify Merchants by Revenue Tier", company: "Stripe", difficulty: "Medium", topics: ["CASE WHEN", "Aggregation"], acceptanceRate: 64, description: "Classify merchants as 'Enterprise' (revenue >= 1M), 'Mid-Market' (100K-1M), or 'SMB' (< 100K). Return tier and merchant_count.", tableSchema: [{ tableName: "merchants", columns: [{ name: "merchant_id", type: "INTEGER", description: "Merchant ID" }, { name: "name", type: "TEXT", description: "Name" }, { name: "annual_revenue", type: "REAL", description: "Annual revenue" }] }], sampleInput: [{ merchant_id: 1, name: "BigCorp", annual_revenue: 5000000 }, { merchant_id: 2, name: "MediumLLC", annual_revenue: 500000 }, { merchant_id: 3, name: "SmallShop", annual_revenue: 50000 }, { merchant_id: 4, name: "TinyCo", annual_revenue: 20000 }], expectedOutput: { columns: ["tier", "merchant_count"], rows: [["Enterprise", 1], ["Mid-Market", 1], ["SMB", 2]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["CASE WHEN annual_revenue >= 1000000 THEN 'Enterprise'...", "GROUP BY the CASE expression"], solution: { query: "SELECT\\n  CASE\\n    WHEN annual_revenue >= 1000000 THEN 'Enterprise'\\n    WHEN annual_revenue >= 100000 THEN 'Mid-Market'\\n    ELSE 'SMB'\\n  END AS tier,\\n  COUNT(*) AS merchant_count\\nFROM merchants\\nGROUP BY tier\\nORDER BY tier;", explanation: "CASE WHEN classifies each merchant, then we group and count." }, setupSQL: "CREATE TABLE merchants (merchant_id INTEGER, name TEXT, annual_revenue REAL); INSERT INTO merchants VALUES (1,'BigCorp',5000000),(2,'MediumLLC',500000),(3,'SmallShop',50000),(4,'TinyCo',20000);" },
    // ===== Multiple JOINs =====
    { id: "airbnb-city-revenue", title: "Top Revenue Cities", company: "Airbnb", difficulty: "Medium", topics: ["JOIN", "GROUP BY", "SUM"], acceptanceRate: 56, description: "Find total booking revenue per city. Join listings to bookings. Return city and total_revenue, top 3 cities.", tableSchema: [{ tableName: "listings", columns: [{ name: "listing_id", type: "INTEGER", description: "Listing ID" }, { name: "city", type: "TEXT", description: "City" }] }, { tableName: "bookings", columns: [{ name: "booking_id", type: "INTEGER", description: "Booking ID" }, { name: "listing_id", type: "INTEGER", description: "Listing ID" }, { name: "revenue", type: "REAL", description: "Revenue" }] }], sampleInput: [{ listing_id: 1, city: "NYC" }, { listing_id: 2, city: "SF" }, { listing_id: 3, city: "LA" }], expectedOutput: { columns: ["city", "total_revenue"], rows: [["NYC", 1500.0], ["SF", 800.0], ["LA", 300.0]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["JOIN listings and bookings ON listing_id", "GROUP BY city, ORDER BY total_revenue DESC, LIMIT 3"], solution: { query: "SELECT l.city, SUM(b.revenue) AS total_revenue\\nFROM listings l\\nJOIN bookings b ON l.listing_id = b.listing_id\\nGROUP BY l.city\\nORDER BY total_revenue DESC\\nLIMIT 3;", explanation: "Join, aggregate, sort, and limit to top 3." }, setupSQL: "CREATE TABLE listings (listing_id INTEGER, city TEXT); CREATE TABLE bookings (booking_id INTEGER, listing_id INTEGER, revenue REAL); INSERT INTO listings VALUES (1,'NYC'),(2,'SF'),(3,'LA'); INSERT INTO bookings VALUES (1,1,500),(2,1,1000),(3,2,800),(4,3,300);" },
    // ===== DENSE_RANK =====
    { id: "google-top-search-queries", title: "Top 3 Search Queries Per Country", company: "Google", difficulty: "Medium", topics: ["Window Functions", "DENSE_RANK"], acceptanceRate: 52, description: "Rank search queries by volume within each country using DENSE_RANK. Return top 3 per country.", tableSchema: [{ tableName: "searches", columns: [{ name: "country", type: "TEXT", description: "Country" }, { name: "query", type: "TEXT", description: "Search query" }, { name: "volume", type: "INTEGER", description: "Search volume" }] }], sampleInput: [{ country: "US", query: "weather", volume: 1000 }, { country: "US", query: "news", volume: 800 }, { country: "US", query: "sports", volume: 600 }, { country: "US", query: "stocks", volume: 400 }], expectedOutput: { columns: ["country", "query", "volume", "dr"], rows: [["US", "weather", 1000, 1], ["US", "news", 800, 2], ["US", "sports", 600, 3]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["DENSE_RANK() OVER (PARTITION BY country ORDER BY volume DESC)", "Wrap in CTE, filter WHERE dr <= 3"], solution: { query: "WITH ranked AS (\\n  SELECT country, query, volume,\\n    DENSE_RANK() OVER (PARTITION BY country ORDER BY volume DESC) AS dr\\n  FROM searches\\n)\\nSELECT country, query, volume, dr\\nFROM ranked WHERE dr <= 3;", explanation: "DENSE_RANK assigns consecutive ranks without gaps for ties." }, setupSQL: "CREATE TABLE searches (country TEXT, query TEXT, volume INTEGER); INSERT INTO searches VALUES ('US','weather',1000),('US','news',800),('US','sports',600),('US','stocks',400);" },
    // ===== Running Total =====
    { id: "stripe-running-balance", title: "Running Account Balance", company: "Stripe", difficulty: "Hard", topics: ["Window Functions", "SUM"], acceptanceRate: 40, description: "Calculate the running balance for each account ordered by transaction date. Return account_id, txn_date, amount, and running_balance.", tableSchema: [{ tableName: "transactions", columns: [{ name: "txn_id", type: "INTEGER", description: "Transaction ID" }, { name: "account_id", type: "INTEGER", description: "Account ID" }, { name: "txn_date", type: "DATE", description: "Date" }, { name: "amount", type: "REAL", description: "Amount (positive=credit, negative=debit)" }] }], sampleInput: [{ txn_id: 1, account_id: 1, txn_date: "2024-01-01", amount: 1000 }, { txn_id: 2, account_id: 1, txn_date: "2024-01-05", amount: -200 }, { txn_id: 3, account_id: 1, txn_date: "2024-01-10", amount: 500 }], expectedOutput: { columns: ["account_id", "txn_date", "amount", "running_balance"], rows: [[1, "2024-01-01", 1000.0, 1000.0], [1, "2024-01-05", -200.0, 800.0], [1, "2024-01-10", 500.0, 1300.0]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["SUM(amount) OVER (PARTITION BY account_id ORDER BY txn_date)", "This creates a cumulative sum per account"], solution: { query: "SELECT account_id, txn_date, amount,\\n  SUM(amount) OVER (PARTITION BY account_id ORDER BY txn_date) AS running_balance\\nFROM transactions\\nORDER BY account_id, txn_date;", explanation: "Window SUM with ORDER BY creates a running total over the ordered rows." }, setupSQL: "CREATE TABLE transactions (txn_id INTEGER, account_id INTEGER, txn_date DATE, amount REAL); INSERT INTO transactions VALUES (1,1,'2024-01-01',1000),(2,1,'2024-01-05',-200),(3,1,'2024-01-10',500);" },
    // ===== LEAD/LAG =====
    { id: "uber-ride-time-diff", title: "Time Between Consecutive Rides", company: "Uber", difficulty: "Hard", topics: ["Window Functions", "LAG", "Date Functions"], acceptanceRate: 35, description: "For each user, find the number of days between consecutive rides. Return user_id, ride_date, and days_since_last_ride.", tableSchema: [{ tableName: "rides", columns: [{ name: "ride_id", type: "INTEGER", description: "Ride ID" }, { name: "user_id", type: "INTEGER", description: "User ID" }, { name: "ride_date", type: "DATE", description: "Ride date" }] }], sampleInput: [{ ride_id: 1, user_id: 1, ride_date: "2024-01-01" }, { ride_id: 2, user_id: 1, ride_date: "2024-01-04" }, { ride_id: 3, user_id: 1, ride_date: "2024-01-10" }], expectedOutput: { columns: ["user_id", "ride_date", "days_since_last_ride"], rows: [[1, "2024-01-01", null], [1, "2024-01-04", 3], [1, "2024-01-10", 6]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["Use LAG(ride_date) OVER (PARTITION BY user_id ORDER BY ride_date)", "JULIANDAY(ride_date) - JULIANDAY(prev_date) gives day difference in SQLite"], solution: { query: "SELECT user_id, ride_date,\\n  CAST(JULIANDAY(ride_date) - JULIANDAY(LAG(ride_date) OVER (PARTITION BY user_id ORDER BY ride_date)) AS INTEGER) AS days_since_last_ride\\nFROM rides\\nORDER BY user_id, ride_date;", explanation: "LAG gets previous ride date. JULIANDAY difference gives days between them." }, setupSQL: "CREATE TABLE rides (ride_id INTEGER, user_id INTEGER, ride_date DATE); INSERT INTO rides VALUES (1,1,'2024-01-01'),(2,1,'2024-01-04'),(3,1,'2024-01-10');" },
    // ===== Pivot with CASE =====
    { id: "meta-platform-dau", title: "Daily Active Users by Platform", company: "Meta", difficulty: "Medium", topics: ["CASE WHEN", "Pivot", "Aggregation"], acceptanceRate: 48, description: "Pivot daily active user counts by platform. Return date, ios_users, android_users, web_users.", tableSchema: [{ tableName: "activity", columns: [{ name: "activity_date", type: "DATE", description: "Date" }, { name: "platform", type: "TEXT", description: "ios/android/web" }, { name: "user_id", type: "INTEGER", description: "User ID" }] }], sampleInput: [{ activity_date: "2024-01-01", platform: "ios", user_id: 1 }, { activity_date: "2024-01-01", platform: "android", user_id: 2 }, { activity_date: "2024-01-01", platform: "ios", user_id: 3 }], expectedOutput: { columns: ["activity_date", "ios_users", "android_users", "web_users"], rows: [["2024-01-01", 2, 1, 0]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["SUM(CASE WHEN platform='ios' THEN 1 ELSE 0 END)", "GROUP BY activity_date"], solution: { query: "SELECT activity_date,\\n  SUM(CASE WHEN platform='ios' THEN 1 ELSE 0 END) AS ios_users,\\n  SUM(CASE WHEN platform='android' THEN 1 ELSE 0 END) AS android_users,\\n  SUM(CASE WHEN platform='web' THEN 1 ELSE 0 END) AS web_users\\nFROM activity\\nGROUP BY activity_date;", explanation: "Classic pivot: use conditional aggregation with CASE inside SUM." }, setupSQL: "CREATE TABLE activity (activity_date DATE, platform TEXT, user_id INTEGER); INSERT INTO activity VALUES ('2024-01-01','ios',1),('2024-01-01','android',2),('2024-01-01','ios',3);" },
    // ===== NOT IN =====
    { id: "linkedin-inactive-users", title: "Users With No Activity in 30 Days", company: "LinkedIn", difficulty: "Medium", topics: ["NOT IN", "Subquery", "Date Functions"], acceptanceRate: 60, description: "Find users who have not logged in during the last 30 days (from '2024-02-01'). Return user_name.", tableSchema: [{ tableName: "users", columns: [{ name: "user_id", type: "INTEGER", description: "User ID" }, { name: "user_name", type: "TEXT", description: "Name" }] }, { tableName: "logins", columns: [{ name: "login_id", type: "INTEGER", description: "Login ID" }, { name: "user_id", type: "INTEGER", description: "User ID" }, { name: "login_date", type: "DATE", description: "Login date" }] }], sampleInput: [{ user_id: 1, user_name: "Alice" }, { user_id: 2, user_name: "Bob" }, { user_id: 3, user_name: "Charlie" }], expectedOutput: { columns: ["user_name"], rows: [["Charlie"]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["Subquery: SELECT user_id FROM logins WHERE login_date >= '2024-01-02'", "Use NOT IN or NOT EXISTS"], solution: { query: "SELECT user_name FROM users\\nWHERE user_id NOT IN (\\n  SELECT user_id FROM logins WHERE login_date >= '2024-01-02'\\n);", explanation: "Subquery finds active users; NOT IN excludes them." }, setupSQL: "CREATE TABLE users (user_id INTEGER, user_name TEXT); CREATE TABLE logins (login_id INTEGER, user_id INTEGER, login_date DATE); INSERT INTO users VALUES (1,'Alice'),(2,'Bob'),(3,'Charlie'); INSERT INTO logins VALUES (1,1,'2024-01-15'),(2,2,'2024-01-20'),(3,1,'2024-01-25');" },
    // ===== Multiple CTEs =====
    { id: "spotify-artist-growth", title: "Artist Monthly Listener Growth", company: "Spotify", difficulty: "Hard", topics: ["CTE", "Window Functions", "LAG"], acceptanceRate: 32, description: "Calculate month-over-month listener growth percentage for each artist. Return artist_name, month, listeners, and growth_pct (rounded to 1 decimal). Only show months with a previous month available.", tableSchema: [{ tableName: "monthly_listeners", columns: [{ name: "artist_id", type: "INTEGER", description: "Artist ID" }, { name: "artist_name", type: "TEXT", description: "Name" }, { name: "month", type: "TEXT", description: "YYYY-MM" }, { name: "listeners", type: "INTEGER", description: "Monthly listeners" }] }], sampleInput: [{ artist_id: 1, artist_name: "Drake", month: "2024-01", listeners: 50000000 }, { artist_id: 1, artist_name: "Drake", month: "2024-02", listeners: 55000000 }], expectedOutput: { columns: ["artist_name", "month", "listeners", "growth_pct"], rows: [["Drake", "2024-02", 55000000, 10.0]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["CTE with LAG(listeners) OVER (PARTITION BY artist_id ORDER BY month)", "Calculate growth as ROUND((listeners - prev) * 100.0 / prev, 1)", "Filter WHERE prev IS NOT NULL"], solution: { query: "WITH growth AS (\\n  SELECT artist_name, month, listeners,\\n    LAG(listeners) OVER (PARTITION BY artist_id ORDER BY month) AS prev\\n  FROM monthly_listeners\\n)\\nSELECT artist_name, month, listeners,\\n  ROUND((listeners - prev) * 100.0 / prev, 1) AS growth_pct\\nFROM growth WHERE prev IS NOT NULL;", explanation: "LAG gets previous month's listeners, then we calculate percentage change." }, setupSQL: "CREATE TABLE monthly_listeners (artist_id INTEGER, artist_name TEXT, month TEXT, listeners INTEGER); INSERT INTO monthly_listeners VALUES (1,'Drake','2024-01',50000000),(1,'Drake','2024-02',55000000);" },
    // ===== Percentile / NTILE =====
    { id: "google-salary-percentiles", title: "Employee Salary Percentile Buckets", company: "Google", difficulty: "Hard", topics: ["Window Functions", "NTILE"], acceptanceRate: 30, description: "Divide employees into 4 salary quartiles using NTILE. Return employee_name, salary, and quartile.", tableSchema: [{ tableName: "employees", columns: [{ name: "emp_id", type: "INTEGER", description: "Employee ID" }, { name: "employee_name", type: "TEXT", description: "Name" }, { name: "salary", type: "REAL", description: "Salary" }] }], sampleInput: [{ emp_id: 1, employee_name: "A", salary: 200000 }, { emp_id: 2, employee_name: "B", salary: 150000 }, { emp_id: 3, employee_name: "C", salary: 100000 }, { emp_id: 4, employee_name: "D", salary: 80000 }], expectedOutput: { columns: ["employee_name", "salary", "quartile"], rows: [["D", 80000.0, 1], ["C", 100000.0, 2], ["B", 150000.0, 3], ["A", 200000.0, 4]] }, starterCode: "-- Write your SQL query here\\nSELECT", hints: ["NTILE(4) OVER (ORDER BY salary)", "This divides rows into 4 equal groups"], solution: { query: "SELECT employee_name, salary,\\n  NTILE(4) OVER (ORDER BY salary) AS quartile\\nFROM employees;", explanation: "NTILE(4) distributes rows into 4 buckets ordered by salary." }, setupSQL: "CREATE TABLE employees (emp_id INTEGER, employee_name TEXT, salary REAL); INSERT INTO employees VALUES (1,'A',200000),(2,'B',150000),(3,'C',100000),(4,'D',80000);" },
];

export function getProblemById(id: string): SQLProblem | undefined {
    return SQL_PROBLEMS.find((p) => p.id === id);
}

export function getProblemsByDifficulty(difficulty: string): SQLProblem[] {
    if (difficulty === "All") return SQL_PROBLEMS;
    return SQL_PROBLEMS.filter((p) => p.difficulty === difficulty);
}

export function getProblemsByCompany(company: string): SQLProblem[] {
    if (company === "All") return SQL_PROBLEMS;
    return SQL_PROBLEMS.filter((p) => p.company === company);
}
