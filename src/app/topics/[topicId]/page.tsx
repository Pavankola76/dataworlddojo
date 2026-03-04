import { getLessonsForTopic } from "@/lib/content";
import { redirect, notFound } from "next/navigation";

export default async function TopicIndexPage(props: { params: Promise<{ topicId: string }> }) {
    const params = await props.params;
    const lessons = getLessonsForTopic(params.topicId);

    if (lessons.length > 0) {
        redirect(`/topics/${params.topicId}/${lessons[0].slug}`);
    }

    return (
        <div className="p-12 text-center">
            <h2 className="text-2xl font-space font-bold mb-4">Content Coming Soon</h2>
            <p className="text-text-secondary">We are currently authoring the tutorials for this track.</p>
        </div>
    );
}
