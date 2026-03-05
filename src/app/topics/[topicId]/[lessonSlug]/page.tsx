import { getLesson, getLessonsForTopic } from "@/lib/content";
import { getTopicById } from "@/lib/content-data";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SqlInteractiveEditor from "@/components/mdx/SqlInteractiveEditor";

export async function generateStaticParams() {
    // Can be implemented to pre-generate paths
    return [];
}

const components = {
    h1: (props: any) => <h1 className="text-3xl md:text-4xl font-space font-bold mt-8 mb-6 text-text-primary" {...props} />,
    h2: (props: any) => <h2 className="text-2xl md:text-3xl font-space font-bold mt-10 mb-4 text-text-primary border-b border-border/50 pb-2" {...props} />,
    h3: (props: any) => <h3 className="text-xl font-space font-semibold mt-8 mb-4 text-text-primary" {...props} />,
    p: (props: any) => <p className="text-text-secondary leading-relaxed mb-6 text-lg" {...props} />,
    ul: (props: any) => <ul className="list-disc pl-6 mb-6 mt-2 text-text-secondary space-y-2 text-lg" {...props} />,
    ol: (props: any) => <ol className="list-decimal pl-6 mb-6 mt-2 text-text-secondary space-y-2 text-lg" {...props} />,
    li: (props: any) => <li className="" {...props} />,
    strong: (props: any) => <strong className="font-semibold text-text-primary" {...props} />,
    blockquote: (props: any) => (
        <blockquote className="border-l-4 border-accent-blue bg-bg-secondary/50 p-4 rounded-r-lg my-6 text-text-primary italic" {...props} />
    ),
    code: (props: any) => {
        // Basic inline code vs code block
        if (typeof props.children === 'string' && !props.className) {
            return <code className="bg-bg-tertiary text-accent-pink px-1.5 py-0.5 rounded font-mono text-sm" {...props} />;
        }
        return <code className="font-mono text-sm leading-relaxed" {...props} />;
    },
    pre: (props: any) => {
        return (
            <div className="relative group my-8">
                <pre className="bg-[#0d0d12] border border-border/40 p-4 rounded-xl overflow-x-auto" {...props} />
                {/* Placeholder Try It functionality; real one hooks into Monaco */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link href="/practice" className="text-xs font-semibold bg-bg-tertiary hover:bg-accent-blue text-text-primary transition-colors py-1 px-3 rounded-md border border-border/50">
                        Try it yourself ⚡
                    </Link>
                </div>
            </div>
        );
    },
    a: (props: any) => <a className="text-accent-blue hover:text-accent-purple underline underline-offset-4 decoration-accent-blue/40 hover:decoration-accent-purple transition-all" {...props} />,
    SqlEditor: (props: any) => <SqlInteractiveEditor {...props} />,
};

export default async function LessonPage(props: { params: Promise<{ topicId: string, lessonSlug: string }> }) {
    const params = await props.params;
    const lesson = getLesson(params.topicId, params.lessonSlug);

    if (!lesson) {
        notFound();
    }

    const topic = getTopicById(params.topicId);
    const lessons = getLessonsForTopic(params.topicId);

    const currentIdx = lessons.findIndex((l) => l.slug === params.lessonSlug);
    const prevLesson = currentIdx > 0 ? lessons[currentIdx - 1] : null;
    const nextLesson = currentIdx < lessons.length - 1 ? lessons[currentIdx + 1] : null;

    return (
        <article className="max-w-4xl mx-auto px-6 py-10 w-full">
            <div className="mb-10 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs font-semibold uppercase tracking-wider mb-4">
                    Lesson {currentIdx + 1} of {lessons.length}
                </div>
                <h1 className="text-4xl md:text-5xl font-space font-bold text-text-primary mb-4">
                    {lesson.title}
                </h1>
                {lesson.description && (
                    <p className="text-xl text-text-secondary">
                        {lesson.description}
                    </p>
                )}
            </div>

            <div className="prose prose-invert max-w-none">
                {/* @ts-ignore */}
                <MDXRemote source={lesson.content} components={components} />
            </div>

            {/* Lesson Navigation */}
            <div className="mt-16 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                {prevLesson ? (
                    <Link href={`/topics/${params.topicId}/${prevLesson.slug}`} className="flex items-center gap-2 group w-full sm:w-auto p-4 rounded-xl border border-border bg-bg-secondary/30 hover:bg-bg-tertiary hover:border-border-hover transition-all">
                        <ArrowLeft className="w-4 h-4 text-text-tertiary group-hover:text-accent-blue transition-colors" />
                        <div className="text-left">
                            <div className="text-xs text-text-tertiary mb-1 uppercase font-semibold">Previous</div>
                            <div className="text-text-primary group-hover:text-accent-blue font-medium transition-colors line-clamp-1">{prevLesson.title}</div>
                        </div>
                    </Link>
                ) : <div className="hidden sm:block"></div>}

                {nextLesson && (
                    <Link href={`/topics/${params.topicId}/${nextLesson.slug}`} className="flex items-center justify-between gap-4 group w-full sm:w-auto p-4 rounded-xl border border-border bg-bg-secondary/30 hover:bg-bg-tertiary hover:border-accent-blue/50 transition-all text-right">
                        <div>
                            <div className="text-xs text-text-tertiary mb-1 uppercase font-semibold">Next up</div>
                            <div className="text-text-primary group-hover:text-accent-blue font-medium transition-colors line-clamp-1">{nextLesson.title}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-text-tertiary group-hover:text-accent-blue transition-colors" />
                    </Link>
                )}
            </div>
        </article>
    );
}
