
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { NewsArticle } from "@/lib/api/news";
import MediaCard from "./MediaCard";

interface Props {
  articles: NewsArticle[];
}

const categoryLabels: Record<NewsArticle["category"], string> = {
  news: "News",
  press_release: "Press Release",
  campaign: "Campaign",
  announcement: "Announcement",
  media_coverage: "Media Coverage",
};

export default function MediaUpdates({ articles }: Props) {
  const featured = articles.find((article) => article.featured);
  const others = articles
    .filter((article) => article.slug !== featured?.slug)
    .slice(0, 3);

  const featuredDate = featured
    ? new Date(featured.published_at).toLocaleDateString("en-BD", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <span className="rounded-full bg-green-50 px-4 py-2 text-sm text-[#155E4B]">
            News &amp; Media
          </span>

          <h2 className="mt-6 text-5xl font-bold">
            Latest From
            <span className="block text-[#155E4B]">
              Youth&apos;s Voice
            </span>
          </h2>

          <p className="mt-6 text-lg text-gray-600">
            Follow our campaigns, events and impact stories.
          </p>
        </div>

        {featured && (
          <div className="mt-16">
            <div className="overflow-hidden rounded-[40px] bg-[#155E4B]">
              <div className="grid lg:grid-cols-2">
                <div className="relative min-h-[400px] bg-[#104b3d]">
                  <Image
                    src={featured.cover_image}
                    alt={featured.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col justify-center p-8 text-white sm:p-12">
                  <div className="flex flex-wrap items-center gap-3 text-sm text-white/70">
                    <span>
                      Featured {categoryLabels[featured.category]}
                    </span>
                    <span aria-hidden="true">•</span>
                    <span>{featuredDate}</span>
                  </div>

                  <h3 className="mt-4 text-3xl font-bold sm:text-4xl">
                    {featured.title}
                  </h3>

                  <p className="mt-4 leading-7 text-white/80">
                    {featured.excerpt}
                  </p>

                  <Link
                    href={`/news/${featured.slug}`}
                    className="mt-8 flex w-fit items-center gap-2 font-semibold transition hover:gap-3"
                  >
                    Read Full Story
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {others.length > 0 && (
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {others.map((article) => (
              <MediaCard key={article.id} item={article} />
            ))}
          </div>
        )}

        {articles.length === 0 && (
          <div className="mt-16 rounded-3xl bg-gray-50 px-6 py-16 text-center">
            <h3 className="text-xl font-semibold text-gray-800">
              News and updates are coming soon
            </h3>
            <p className="mt-2 text-gray-600">
              Check back later for the latest from Youth&apos;s Voice.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
