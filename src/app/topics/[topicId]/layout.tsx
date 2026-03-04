import { getLessonsForTopic } from "@/lib/content";
import { getTopicById, TopicData } from "@/lib/content-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BookOpen, CheckCircle2 } from "lucide-react";

export default async function TopicLayout(
    props: {
        children: React.ReactNode;
        params: Promise<{ topicId: string }>;
    }
) {
    const params = await props.params;
    const topic = getTopicById(params.topicId);
    const lessons = getLessonsForTopic(params.topicId);

    if (!topic) {
        notFound();
    }

    return (
        <div className="flex-1 flex flex-col md:flex-row bg-bg-primary">
            {/* Sidebar Curriculum */}
            <aside className="w-full md:w-72 lg:w-80 border-r border-border/40 bg-bg-secondary/20 flex-shrink-0 md:sticky md:top-16 md:h-[calc(100vh-4rem)] overflow-y-auto">
                <div className="p-6">
                    <Link href="/topics" className="text-sm text-text-tertiary hover:text-white transition-colors flex items-center gap-2 mb-6">
                        ← Back to Paths
                    </Link>
                    <div className="flex items-center gap-3 mb-8">
                        <div className={`p-2 rounded-lg bg-bg-tertiary text-2xl`}>
                            {topic.icon}
                        </div>
                        <div>
                            <h2 className="font-space font-bold text-lg text-text-primary leading-tight">
                                {topic.title}
                            </h2>
                            <div className="text-xs text-text-tertiary mt-1">
                                {lessons.length} Lessons • {topic.difficulty}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-4 px-2">
                            Curriculum
                        </h3>
                        {lessons.map((lesson, idx) => (
                            <Link
                                key={lesson.slug}
                                href={`/topics/${topic.id}/${lesson.slug}`}
                                className="group flex gap-3 p-2 rounded-lg hover:bg-bg-tertiary/50 transition-colors"
                            >
                                <div className="flex flex-col items-center pt-1">
                                    <div className="w-5 h-5 rounded-full border border-border flex items-center justify-center text-[10px] text-text-tertiary group-hover:border-accent-blue/50 group-hover:text-accent-blue">
                                        {idx + 1}
                                    </div>
                                    {idx !== lessons.length - 1 && (
                                        <div className="w-px h-full bg-border/50 my-1"></div>
                                    )}
                                </div>
                                <div className="pb-4">
                                    <h4 className="font-medium text-sm text-text-primary group-hover:text-accent-blue transition-colors">
                                        {lesson.title}
                                    </h4>
                                    {lesson.description && (
                                        <p className="text-xs text-text-tertiary mt-1 line-clamp-1">
                                            {lesson.description}
                                        </p>
                                    )}
                                </div>
                            </Link>
                        ))}
                        {lessons.length === 0 && (
                            <p className="text-sm text-text-tertiary px-2 italic">
                                Content coming soon...
                            </p>
                        )}
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 w-full min-w-0">
                {props.children}
            </div>
        </div>
    );
}
