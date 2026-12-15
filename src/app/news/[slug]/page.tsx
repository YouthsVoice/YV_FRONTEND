
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarDays } from "lucide-react";
import { notFound } from "next/navigation";

import { API_URL } from "@/lib/api/event";

interface NewsArticle {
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
  status: "draft" | "published";
  published_at: string;
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

const categoryLabels: Record<NewsArticle["category"], string> = {
  news: "News",
  press_release: "Press Release",
  campaign: "Campaign",
  announcement: "Announcement",
  media_coverage: "Media Coverage",
};

async function getNewsArticle(
  slug: string
): Promise<NewsArticle | null> {
  const response = await fetch(
    `${API_URL}/api/news/${encodeURIComponent(slug)}/`,
    {
      next: {
        revalidate: 60,
      },
    }
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Failed to fetch news article: ${response.status}`
    );
  }

  const article: NewsArticle = await response.json();

  if (
    article.status !== "published" ||
    !article.published_at ||
    new Date(article.published_at).getTime() > Date.now()
  ) {
    return null;
  }

  return article;
}

const SITE_URL = "https://youthsvoice.org";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsArticle(slug);

  if (!article) {
    return {
      title: "News Not Found | Youth's Voice",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${article.title} | Youth's Voice`;

  const description =
    article.excerpt?.trim() ||
    `Read ${article.title} on Youth's Voice. Discover the latest news, announcements, campaigns, and social impact stories.`;

  const url = `${SITE_URL}/news/${article.slug}`;

  return {
    title,
    description,

    alternates: {
      canonical: url,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },

    openGraph: {
      type: "article",
      locale: "en_BD",
      url,
      siteName: "Youth's Voice",
      title,
      description,
      publishedTime: article.published_at,
      authors: [
        article.source_name || "Youth's Voice",
      ],
      section: categoryLabels[article.category],
      images: article.cover_image
        ? [
            {
              url: article.cover_image,
              width: 1200,
              height: 630,
              alt: article.title,
            },
          ]
        : [],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: article.cover_image
        ? [article.cover_image]
        : [],
    },

    publisher: "Youth's Voice",
  };
}

export default async function NewsDetailPage({
  params,
}: PageProps) {
  const { slug } = await params;
  const article = await getNewsArticle(slug);

  if (!article) {
    notFound();
  }

  const publishedDate = new Date(
    article.published_at
  ).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="min-h-screen bg-white">
      {/* Article Header */}
      <section className="bg-[#F8FAF8]">
        <div className="mx-auto max-w-5xl px-4 pb-12 pt-10 sm:pb-16 sm:pt-14">
          <Link
            href="/"
            className="
              inline-flex
              items-center
              gap-2
              text-sm
              font-medium
              text-[#155E4B]
              transition
              hover:gap-3
            "
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <div className="mt-10">
            <span
              className="
                inline-flex
                rounded-full
                bg-green-50
                px-4
                py-2
                text-sm
                font-medium
                text-[#155E4B]
              "
            >
              {categoryLabels[article.category]}
            </span>

            <h1
              className="
                mt-6
                max-w-4xl
                text-3xl
                font-bold
                leading-tight
                tracking-tight
                text-gray-900
                sm:text-4xl
                lg:text-5xl
              "
            >
              {article.title}
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-gray-600 sm:text-lg">
              {article.excerpt}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CalendarDays size={17} className="text-[#155E4B]" />
                <time dateTime={article.published_at}>
                  {publishedDate}
                </time>
              </div>

              {article.source_name && (
                <span>
                  Published by{" "}
                  <span className="font-semibold text-gray-700">
                    {article.source_name}
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Cover Image */}
      {article.cover_image && (
        <section className="mx-auto max-w-6xl px-4">
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl bg-gray-100 sm:mt-12 sm:rounded-3xl">
            <Image
              src={article.cover_image}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1152px"
              className="object-cover"
            />
          </div>
        </section>
      )}

      {/* Article Content */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:py-20">
        <article
          className="
            whitespace-pre-line
            break-words
            text-base
            leading-8
            text-gray-700
            sm:text-lg
            sm:leading-9
          "
        >
          {article.content}
        </article>

        {article.article_url && (
          <div className="mt-12 border-t border-gray-200 pt-8">
            <p className="text-sm text-gray-500">
              Originally published by{" "}
              <span className="font-semibold text-gray-800">
                {article.source_name || "External source"}
              </span>
            </p>

            <a
              href={article.article_url}
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-4
                inline-flex
                items-center
                gap-2
                rounded-full
                bg-[#155E4B]
                px-6
                py-3
                text-sm
                font-semibold
                text-white
                transition
                hover:bg-[#104b3d]
              "
            >
              View Original Publication
              <ArrowUpRight size={17} />
            </a>
          </div>
        )}
      </section>

      {/* Back Navigation */}
      <section className="border-t border-gray-100 bg-[#F8FAF8]">
        <div className="mx-auto max-w-5xl px-4 py-10">
          <Link
            href="/"
            className="
              inline-flex
              items-center
              gap-2
              font-semibold
              text-[#155E4B]
              transition
              hover:gap-3
            "
          >
            <ArrowLeft size={18} />
            Explore more from Youth&apos;s Voice
          </Link>
        </div>
      </section>
    </main>
  );
}
