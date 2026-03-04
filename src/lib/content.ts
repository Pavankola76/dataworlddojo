import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { TopicData } from "./content-data";

const contentDirectory = path.join(process.cwd(), "src/content");

export type LessonData = {
    topicId: string;
    slug: string; // the filename without .mdx
    title: string;
    description: string;
    order: number;
    content: string;
};

export function getLessonsForTopic(topicId: string): Omit<LessonData, "content">[] {
    const topicPath = path.join(contentDirectory, "topics", topicId);

    if (!fs.existsSync(topicPath)) {
        return [];
    }

    const fileNames = fs.readdirSync(topicPath);
    const lessons = fileNames
        .filter((fileName) => fileName.endsWith(".mdx"))
        .map((fileName) => {
            const slug = fileName.replace(/\.mdx$/, "");
            const fullPath = path.join(topicPath, fileName);
            const fileContents = fs.readFileSync(fullPath, "utf8");

            const { data } = matter(fileContents);

            return {
                topicId,
                slug,
                title: data.title || slug,
                description: data.description || "",
                order: data.order || 99,
            };
        });

    return lessons.sort((a, b) => a.order - b.order);
}

export function getLesson(topicId: string, slug: string): LessonData | null {
    const fullPath = path.join(contentDirectory, "topics", topicId, `${slug}.mdx`);

    if (!fs.existsSync(fullPath)) {
        return null;
    }

    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    return {
        topicId,
        slug,
        title: data.title || slug,
        description: data.description || "",
        order: data.order || 99,
        content,
    };
}
