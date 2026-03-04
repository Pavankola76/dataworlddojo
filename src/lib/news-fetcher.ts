import Parser from 'rss-parser';

export interface NewsItem {
    id: string;
    title: string;
    link: string;
    pubDate: string;
    source: string;
    category: string;
    excerpt: string;
}

const FEEDS = [
    { url: 'https://techcrunch.com/category/artificial-intelligence/feed/', name: 'TechCrunch', category: 'AI & ML' },
    { url: 'https://hnrss.org/newest?q=Data+Engineering', name: 'Hacker News', category: 'Data Engineering' },
    { url: 'https://export.arxiv.org/api/query?search_query=cat:cs.AI&sortBy=lastUpdatedDate&sortOrder=descending&max_results=5', name: 'ArXiv', category: 'Research' }
];

export async function getLatestNews(): Promise<NewsItem[]> {
    const parser = new Parser({
        customFields: {
            item: ['description', 'summary']
        }
    });

    let allNews: NewsItem[] = [];

    for (const feed of FEEDS) {
        try {
            // For Arxiv API (which is Atom/RSS-like), we might need special handling, 
            // but standard RSS feeds work directly.
            const feedData = await parser.parseURL(feed.url);

            const items = feedData.items.slice(0, 10).map((item) => {
                // Simple HTML stripping
                const rawDesc = item.contentSnippet || item.summary || item.description || "";
                const cleanExcerpt = rawDesc.replace(/<[^>]*>?/gm, '').substring(0, 150) + "...";

                return {
                    id: item.guid || item.link || Math.random().toString(),
                    title: item.title || "No Title",
                    link: item.link || "#",
                    pubDate: item.isoDate || item.pubDate || new Date().toISOString(),
                    source: feed.name,
                    category: feed.category,
                    excerpt: cleanExcerpt
                };
            });

            allNews = [...allNews, ...items];
        } catch (error) {
            console.error(`Failed to fetch feed from ${feed.url}:`, error);
        }
    }

    // Sort by date descending
    return allNews.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());
}
