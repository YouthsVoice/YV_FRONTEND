
import NewsEditor, {
  type NewsArticle,
} from "@/components/admin/NewsEditor";

const emptyArticle: NewsArticle = {
  title: "",
  slug: "",
  category: "news",
  excerpt: "",
  content: "",
  cover_image: "",
  source_name: "",
  article_url: "",
  featured: false,
  status: "draft",
  published_at: new Date().toISOString().slice(0, 16),
};

export default function NewNewsPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Create News Article
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Publish organizational news, announcements, press releases,
          and media coverage.
        </p>
      </div>

      <NewsEditor
        initialArticle={emptyArticle}
        mode="create"
      />
    </div>
  );
}
