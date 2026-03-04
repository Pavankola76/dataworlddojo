import { NextResponse } from "next/server";

type NewsItem = {
    title: string;
    link: string;
    source: string;
    category: string;
    pubDate: string;
    timeAgo: string;
};

function getTimeAgo(dateStr: string): string {
    const now = Date.now();
    const then = new Date(dateStr).getTime();
    const diffMs = now - then;
    const mins = Math.floor(diffMs / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
}

async function fetchRSS(url: string, source: string, category: string): Promise<NewsItem[]> {
    try {
        const res = await fetch(url, { next: { revalidate: 1800 } }); // 30 min cache
        const xml = await res.text();
        const items: NewsItem[] = [];
        // Simple XML parsing without dependencies
        const itemRegex = /<item>([\s\S]*?)<\/item>/g;
        let match;
        while ((match = itemRegex.exec(xml)) !== null && items.length < 5) {
            const block = match[1];
            const title = block.match(/<title>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?<\/title>/)?.[1] || "";
            const link = block.match(/<link>(.*?)<\/link>/)?.[1] || "";
            const pubDate = block.match(/<pubDate>(.*?)<\/pubDate>/)?.[1] || "";
            if (title) {
                items.push({ title: title.trim(), link, source, category, pubDate, timeAgo: getTimeAgo(pubDate) });
            }
        }
        return items;
    } catch {
        return [];
    }
}

export async function GET() {
    const feeds = [
        { url: "https://techcrunch.com/category/artificial-intelligence/feed/", source: "TechCrunch", category: "AI & ML" },
        { url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml", source: "The Verge", category: "AI & ML" },
        { url: "https://hnrss.org/newest?q=data+engineering&count=5", source: "Hacker News", category: "Data Engineering" },
        { url: "https://hnrss.org/newest?q=machine+learning&count=5", source: "Hacker News", category: "AI & ML" },
        { url: "https://cloudblog.withgoogle.com/rss/", source: "Google Cloud", category: "Cloud" },
    ];

    const results = await Promise.allSettled(
        feeds.map((f) => fetchRSS(f.url, f.source, f.category))
    );

    let allItems: NewsItem[] = [];
    for (const r of results) {
        if (r.status === "fulfilled") allItems.push(...r.value);
    }

    // Sort by pubDate descending
    allItems.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

    // Mark top 2 as trending
    const trending = allItems.slice(0, 2).map((item) => ({ ...item, trending: true }));
    const rest = allItems.slice(2).map((item) => ({ ...item, trending: false }));

    return NextResponse.json([...trending, ...rest].slice(0, 20));
}
