
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Newspaper } from "lucide-react";

import { API_URL } from "@/lib/api/event";

export const metadata: Metadata = {
  title: "News & Media | Youth's Voice",
  description:
    "Explore the latest news, announcements, campaigns, press releases and media coverage from Youth's Voice.",
};

type NewsCategory =
  | "news"
  | "press_release"
  | "campaign"
  | "announcement"
  | "media_coverage";

interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  category: NewsCategory;
  excerpt: string;
  cover_image: string;
  source_name: string;
  article_url: string;
  featured: boolean;
  status: "draft" | "published";
  published_at: string;
}

interface NewsResponse {
  results?: NewsArticle[];
}

const categoryLabels: Record<NewsCategory, string> = {
  news: "News",
  press_release: "Press Release",
  campaign: "Campaign",
  announcement: "Announcement",
  media_coverage: "Media Coverage",
};

async function getNews(): Promise<NewsArticle[]> {
  const response = await fetch(`${API_URL}/api/news/`, {
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch news: ${response.status}`);
  }

  const data: NewsArticle[] | NewsResponse = await response.json();

  const articles = Array.isArray(data)
    ? data
    : data.results ?? [];

  return articles
    .filter((article) => {
      if (article.status !== "published") return false;

      const publishedAt = new Date(article.published_at).getTime();

      return (
        Number.isFinite(publishedAt) &&
        publishedAt <= Date.now()
      );
    })
    .sort(
      (a, b) =>
        new Date(b.published_at).getTime() -
        new Date(a.published_at).getTime()
    );
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function NewsPage() {
  const articles = await getNews();

  const featured =
    articles.find((article) => article.featured) ?? articles[0];

  const remainingArticles = articles
    .filter((article) => article.slug !== featured?.slug);

  return (
    <main className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-[#F8FAF8]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:py-28">

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-[#155E4B]">
              <Newspaper size={16} />
              News & Media
            </span>

            <h1 className="mt-7 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Stories that
              <span className="block text-[#155E4B]">
                move communities.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
              Stay informed about our latest initiatives,
              announcements, campaigns and the impact
              we are creating together.
            </p>
          </div>

        </div>
      </section>

      {/* Featured Article */}
      {featured && (
        <section className="mx-auto max-w-7xl px-4 pt-16 sm:pt-20">

          <div className="mb-8 flex items-center justify-between">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.15em] text-[#155E4B]">
                Featured Story
              </span>
              <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                In the spotlight
              </h2>
            </div>
          </div>

          <div className="overflow-hidden rounded-[32px] bg-[#155E4B]">
            <div className="grid lg:grid-cols-2">

              <div className="relative min-h-[300px] bg-[#104b3d] sm:min-h-[420px]">
                {featured.cover_image && (
                  <Image
                    src={featured.cover_image}
                    alt={featured.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                )}
              </div>

              <div className="flex flex-col justify-center p-8 text-white sm:p-12 lg:p-14">

                <div className="flex flex-wrap items-center gap-3 text-sm text-white/70">
                  <span className="rounded-full border border-white/20 px-3 py-1">
                    {categoryLabels[featured.category]}
                  </span>

                  <span className="flex items-center gap-2">
                    <CalendarDays size={15} />
                    {formatDate(featured.published_at)}
                  </span>
                </div>

                <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">
                  {featured.title}
                </h2>

                <p className="mt-5 line-clamp-4 leading-8 text-white/80">
                  {featured.excerpt}
                </p>

                <Link
                  href={`/news/${featured.slug}`}
                  className="mt-8 flex w-fit items-center gap-3 font-semibold transition hover:gap-4"
                >
                  Read Full Story
                  <ArrowRight size={19} />
                </Link>

              </div>
            </div>
          </div>
        </section>
      )}

      {/* All News */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:py-24">

        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.15em] text-[#155E4B]">
              Latest Updates
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              News & Publications
            </h2>

            <p className="mt-3 text-gray-500">
              The latest updates from Youth&apos;s Voice.
            </p>
          </div>

          <span className="text-sm text-gray-500">
            {articles.length} {articles.length === 1 ? "article" : "articles"}
          </span>
        </div>

        {remainingArticles.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {remainingArticles.map((article) => (
              <Link
                key={article.id}
                href={`/news/${article.slug}`}
                className="group overflow-hidden rounded-[24px] border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-60 overflow-hidden bg-gray-100">

                  {article.cover_image && (
                    <Image
                      src={article.cover_image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  )}

                </div>

                <div className="p-6">

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-[#155E4B]">
                      {categoryLabels[article.category]}
                    </span>

                    <span className="text-xs text-gray-400">
                      {formatDate(article.published_at)}
                    </span>
                  </div>

                  <h3 className="mt-5 line-clamp-2 text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#155E4B]">
                    {article.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-7 text-gray-500">
                    {article.excerpt}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#155E4B]">
                    Read Article
                    <ArrowRight size={17} className="transition group-hover:translate-x-1" />
                  </div>

                </div>
              </Link>
            ))}

          </div>
        ) : articles.length === 0 ? (
          <div className="rounded-3xl bg-[#F8FAF8] px-6 py-20 text-center">
            <Newspaper
              size={38}
              className="mx-auto text-[#155E4B]"
            />

            <h3 className="mt-6 text-xl font-bold text-gray-900">
              No news published yet
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
              We are preparing our latest updates.
              Please check back soon.
            </p>
          </div>
        ) : null}

      </section>

      {/* Bottom CTA */}
      <section className="bg-[#F8FAF8]">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:py-20">

          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Be part of the change.
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-600">
            Follow our work, take part in our initiatives
            and help us create a better future for everyone.
          </p>

          <Link
            href="/volunteer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#155E4B] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#104b3d]"
          >
            Get Involved
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
}
