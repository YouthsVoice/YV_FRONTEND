import { API_URL } from "@/lib/api/event";

import NewsManager from "@/components/admin/NewsManager";

export interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  category:
    | "news"
    | "press_release"
    | "campaign"
    | "announcement"
    | "media_coverage";
  excerpt: string;
  content: string;
  cover_image: string;
  source_name: string;
  article_url: string;
  featured: boolean;
  published_at: string;
}

async function getNews(): Promise<NewsArticle[]> {
  const response = await fetch(`${API_URL}/api/news/`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch news articles.");
  }

  return response.json();
}

export default async function AdminNewsPage() {
  let articles: NewsArticle[] = [];
  let error = "";

  try {
    articles = await getNews();
  } catch (err) {
    console.error("News API error:", err);
    error = "Unable to load news articles.";
  }

  return (
    <div className="mx-auto max-w-7xl">
      <NewsManager
        initialArticles={articles}
        initialError={error}
      />
    </div>
  );
}
