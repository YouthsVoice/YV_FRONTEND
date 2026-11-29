
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { NewsArticle } from "@/lib/api/news";

interface Props {
  item: NewsArticle;
}

const categoryLabels: Record<NewsArticle["category"], string> = {
  news: "News",
  press_release: "Press Release",
  campaign: "Campaign",
  announcement: "Announcement",
  media_coverage: "Media Coverage",
};

export default function MediaCard({ item }: Props) {
  const publishedDate = new Date(item.published_at).toLocaleDateString(
    "en-BD",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <Link
      href={`/news/${item.slug}`}
      className="group overflow-hidden rounded-[28px] border bg-white shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl"
    >
      <div className="relative h-56 overflow-hidden bg-gray-100">
        <Image
          src={item.cover_image}
          alt={item.title}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-110"
        />
      </div>

      <div className="p-6">
        <span className="rounded-full bg-green-50 px-3 py-1 text-sm text-[#155E4B]">
          {categoryLabels[item.category] ?? "News"}
        </span>

        <h3 className="mt-4 text-xl font-bold">
          {item.title}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          {publishedDate}
        </p>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-600">
          {item.excerpt}
        </p>

        <div className="mt-5 flex items-center gap-2 font-semibold text-[#155E4B]">
          Read More
          <ArrowRight size={18} />
        </div>
      </div>
    </Link>
  );
}
