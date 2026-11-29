
import Link from "next/link";
import {
  Plus,
  Pencil,
  Newspaper,
  CalendarDays,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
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

interface NewsManagerProps {
  initialArticles: NewsArticle[];
  initialError?: string;
}

const categoryLabels: Record<NewsArticle["category"], string> = {
  news: "Organizational News",
  press_release: "Press Release",
  campaign: "Campaign Update",
  announcement: "Announcement",
  media_coverage: "Media Coverage",
};

export default function NewsManager({
  initialArticles,
  initialError,
}: NewsManagerProps) {
  const articles = initialArticles;

  const featuredCount = articles.filter(
    (article) => article.featured
  ).length;

  const mediaCoverageCount = articles.filter(
    (article) => article.category === "media_coverage"
  ).length;

  const formatDate = (date: string) => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(parsedDate);
  };

  return (
    <div className="mx-auto max-w-7xl">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            News &amp; Media
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage organizational news, announcements, and media coverage.
          </p>
        </div>

        <Link
          href="/admin/news/new"
          className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#155E4B] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#114A3B]"
        >
          <Plus className="h-4 w-4" />
          Add News
        </Link>
      </div>

      {/* Error */}
      {initialError && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {initialError}
        </div>
      )}

      {/* Stats */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Articles"
          value={articles.length}
        />

        <StatCard
          label="Featured Articles"
          value={featuredCount}
        />

        <StatCard
          label="Media Coverage"
          value={mediaCoverageCount}
        />
      </div>

      {/* News Articles */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {articles.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <Newspaper className="mx-auto h-10 w-10 text-slate-300" />

            <h2 className="mt-4 font-semibold text-slate-900">
              No news articles yet
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Add your first article to get started.
            </p>

            <Link
              href="/admin/news/new"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#155E4B] px-4 py-2.5 text-sm font-medium text-white"
            >
              <Plus className="h-4 w-4" />
              Add News
            </Link>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Article
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Category
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Published
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Status
                    </th>

                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {articles.map((article) => (
                    <tr
                      key={article.slug}
                      className="transition hover:bg-slate-50"
                    >
                      {/* Article */}
                      <td className="px-6 py-4">
                        <div className="max-w-sm">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium text-slate-900">
                              {article.title}
                            </h3>

                            {article.featured && (
                              <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                                Featured
                              </span>
                            )}
                          </div>

                          <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                            {article.excerpt}
                          </p>

                          {article.source_name && (
                            <p className="mt-1 text-xs text-slate-400">
                              Source: {article.source_name}
                            </p>
                          )}
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4">
                        <span className="text-sm text-slate-600">
                          {categoryLabels[article.category] ??
                            article.category}
                        </span>
                      </td>

                      {/* Published Date */}
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-sm text-slate-700">
                          {formatDate(article.published_at)}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                          Published
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {article.article_url && (
                            <a
                              href={article.article_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Open original article"
                              className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-[#155E4B] hover:text-[#155E4B]"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          )}

                          <Link
                            href={`/admin/news/${article.slug}`}
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-[#155E4B] hover:text-[#155E4B]"
                          >
                            <Pencil className="h-4 w-4" />
                            Edit
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="divide-y divide-slate-100 md:hidden">
              {articles.map((article) => (
                <div
                  key={article.slug}
                  className="p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-slate-900">
                          {article.title}
                        </h3>

                        {article.featured && (
                          <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                            Featured
                          </span>
                        )}
                      </div>

                      <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                        {article.excerpt}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                      Published
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <Newspaper className="h-4 w-4" />
                      {categoryLabels[article.category] ??
                        article.category}
                    </div>

                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4" />
                      {formatDate(article.published_at)}
                    </div>

                    {article.source_name && (
                      <p className="text-xs text-slate-400">
                        Source: {article.source_name}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex gap-2">
                    <Link
                      href={`/admin/news/${article.slug}`}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-[#155E4B] hover:text-[#155E4B]"
                    >
                      <Pencil className="h-4 w-4" />
                      Edit Article
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    {article.article_url && (
                      <a
                        href={article.article_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open original article"
                        className="flex items-center justify-center rounded-lg border border-slate-200 px-3 text-slate-600 transition hover:border-[#155E4B] hover:text-[#155E4B]"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------------- */
/* Stat Card */
/* -------------------------------- */

function StatCard({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">
        {label}
      </p>

      <p className="mt-2 text-2xl font-bold text-slate-900">
        {value}
      </p>
    </div>
  );
}
