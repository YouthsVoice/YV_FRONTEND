
import { notFound } from "next/navigation";

import NewsEditor, {
  type NewsArticle,
} from "@/components/admin/NewsEditor";
import { API_URL } from "@/lib/api/event";

interface EditNewsPageProps {
  params: Promise<{ slug: string }>;
}

async function getArticle(slug: string): Promise<NewsArticle | null> {
  try {
    const response = await fetch(
      `${API_URL}/api/news/${encodeURIComponent(slug)}/`,
      { cache: "no-store" }
    );

    if (!response.ok) return null;

    return response.json();
  } catch (error) {
    console.error("News article fetch error:", error);
    return null;
  }
}

export default async function EditNewsPage({
  params,
}: EditNewsPageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) notFound();

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Edit News Article
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Update the article details, publication information, and visibility.
        </p>
      </div>

      <NewsEditor initialArticle={article} mode="edit" />
    </div>
  );
}
