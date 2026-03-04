export type TopicData = {
    id: string; // the folder name, e.g. 'pyspark'
    title: string;
    description: string;
    icon: string;
    color: string;
    difficulty: "Beginner" | "Intermediate" | "Advanced";
    index: number; // for sorting
};

export const TOPICS: TopicData[] = [
    { id: "sql", title: "SQL Mastery", description: "Advanced querying, window functions, and analytics.", icon: "🔍", color: "cyan", difficulty: "Intermediate", index: 1 },
    { id: "python", title: "Python for Data", description: "Python essentials strictly focused on Data Engineering.", icon: "🐍", color: "blue", difficulty: "Beginner", index: 2 },
    { id: "pyspark", title: "PySpark & Apache Spark", description: "Master distributed data processing with PySpark.", icon: "⚡", color: "orange", difficulty: "Intermediate", index: 3 },
    { id: "pandas", title: "Pandas & NumPy", description: "Data manipulation and analysis with Python's core data libraries.", icon: "🐼", color: "teal", difficulty: "Beginner", index: 4 },
    { id: "data-engineering", title: "Data Engineering Fundamentals", description: "Core concepts of ETL, Data Warehousing, and Data Pipelines.", icon: "🏗️", color: "green", difficulty: "Beginner", index: 5 },
    { id: "scala", title: "Scala for Big Data", description: "Learn Scala — the native language of Apache Spark.", icon: "🔴", color: "red", difficulty: "Advanced", index: 6 },
    { id: "ml", title: "Machine Learning", description: "Understanding ML models, evaluation metrics, and pipelines.", icon: "🤖", color: "purple", difficulty: "Advanced", index: 7 },
    { id: "llms", title: "LLMs & Prompt Engineering", description: "RAG architectures and engineering applications using Large Language Models.", icon: "💬", color: "pink", difficulty: "Beginner", index: 8 },
    { id: "kafka", title: "Apache Kafka", description: "Distributed event streaming for real-time data pipelines.", icon: "📡", color: "red", difficulty: "Advanced", index: 9 },
    { id: "airflow", title: "Apache Airflow", description: "Orchestrate and schedule complex data workflows with Python.", icon: "🌊", color: "teal", difficulty: "Intermediate", index: 10 },
    { id: "cloud-aws", title: "Cloud (AWS/Azure/GCP)", description: "Build scalable data infrastructure on major cloud platforms.", icon: "☁️", color: "cyan", difficulty: "Intermediate", index: 11 },
    { id: "snowflake", title: "Data Warehousing", description: "Design, load, and optimize cloud data warehouses with Snowflake.", icon: "🏔️", color: "purple", difficulty: "Intermediate", index: 12 },
    { id: "databricks", title: "Databricks & Delta Lake", description: "Build lakehouse architectures with Delta Lake and Databricks.", icon: "🧱", color: "orange", difficulty: "Intermediate", index: 13 },
    { id: "dbt", title: "dbt & Transformations", description: "Transform data in your warehouse with SQL-based analytics engineering.", icon: "🔄", color: "green", difficulty: "Intermediate", index: 14 },
    { id: "docker", title: "Docker & K8s for DE", description: "Containerize and orchestrate data pipelines with Docker and Kubernetes.", icon: "🐳", color: "slate", difficulty: "Advanced", index: 15 },
    { id: "terraform", title: "Terraform & IaC", description: "Provision cloud data infrastructure as code with Terraform.", icon: "🏗️", color: "purple", difficulty: "Intermediate", index: 16 },
    { id: "bash", title: "Bash & Linux", description: "Command line essentials for data engineers — scripting, file processing, and system administration.", icon: "🐧", color: "slate", difficulty: "Beginner", index: 17 },
];

export function getTopics() {
    return [...TOPICS].sort((a, b) => a.index - b.index);
}

export function getTopicById(id: string) {
    return TOPICS.find((t) => t.id === id);
}
