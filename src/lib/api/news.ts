
import { API_URL } from "@/lib/api/event";

export type NewsCategory =
  | "news"
  | "press_release"
  | "campaign"
  | "announcement"
  | "media_coverage";

export interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  category: NewsCategory;
  excerpt: string;
  content: string;
  cover_image: string;
  source_name: string;
  article_url: string;
  featured: boolean;
  status: "draft" | "published";
  published_at: string;
}

interface PaginatedNewsResponse {
  results?: NewsArticle[];
}

export async function getHomeNews(): Promise<NewsArticle[]> {
  const response = await fetch(`${API_URL}/api/news/`, {
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch news: ${response.status} ${response.statusText}`
    );
  }

  const data: NewsArticle[] | PaginatedNewsResponse =
    await response.json();

  const articles = Array.isArray(data) ? data : data.results ?? [];
  const now = Date.now();

  return articles
    .filter((article) => {
      if (article.status !== "published") return false;

      const publishedAt = new Date(article.published_at).getTime();

      return Number.isFinite(publishedAt) && publishedAt <= now;
    })
    .sort(
      (a, b) =>
        new Date(b.published_at).getTime() -
        new Date(a.published_at).getTime()
    )
    .slice(0, 4);
}
