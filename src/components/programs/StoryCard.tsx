
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import type { ProgramStoryData } from "@/lib/api/program";

export default function StoryCard({
  story,
}: {
  story: ProgramStoryData;
}) {
  return (
    <article
      className="
        group overflow-hidden rounded-[32px] border
        bg-white transition-all duration-300
        hover:-translate-y-2 hover:shadow-xl
      "
    >
      <div className="relative h-72 overflow-hidden bg-[#E7EDE8]">
        {story.image ? (
          <Image
            src={story.image}
            alt={story.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="
              object-cover transition duration-700
              group-hover:scale-105
            "
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#155E4B]">
            <Quote size={42} />
          </div>
        )}
      </div>

      <div className="p-8">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50">
          <Quote size={22} className="text-[#155E4B]" />
        </div>

        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-[#155E4B]">
          {story.program}
        </span>

        <h3 className="mt-5 text-2xl font-bold">
          {story.name}
        </h3>

        <p className="mt-5 italic leading-7 text-gray-600">
          {story.quote}
        </p>

        {story.impact && (
          <p className="mt-5 text-sm font-medium text-gray-500">
            {story.impact}
          </p>
        )}

        <Link
          href={`/programs/${story.programSlug}`}
          className="
            mt-6 inline-flex items-center gap-2
            font-semibold text-[#155E4B]
          "
        >
          Explore Program
          <ArrowRight
            size={16}
            className="transition group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}
