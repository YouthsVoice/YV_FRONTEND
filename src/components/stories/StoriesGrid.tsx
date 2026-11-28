
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, User } from "lucide-react";

import type { StoryListingData } from "@/lib/api/program";

interface Props {
  stories: StoryListingData[];
}

export default function StoriesGrid({ stories }: Props) {
  return (
    <section id="stories" className="bg-[#F8FAF9] py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-14 text-center">
          <span className="rounded-full bg-[#155E4B]/10 px-4 py-2 text-sm font-semibold text-[#155E4B]">
            All Stories
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Stories That Inspire Change
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Discover inspiring moments from our volunteers,
            beneficiaries, and community initiatives.
          </p>
        </div>

        {stories.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {stories.map((story) => (
              <article
                key={story.id}
                className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden bg-[#E7EDE8]">
                  {story.image ? (
                    <Image
                      src={story.image}
                      alt={story.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[#155E4B]">
                      Image unavailable
                    </div>
                  )}
                </div>

                <div className="p-7">
                  <span className="rounded-full bg-[#155E4B]/10 px-3 py-1 text-xs font-semibold text-[#155E4B]">
                    {story.category}
                  </span>

                  <h3 className="mt-5 text-2xl font-bold leading-snug text-slate-900 transition group-hover:text-[#155E4B]">
                    {story.title}
                  </h3>

                  <p className="mt-4 line-clamp-4 whitespace-pre-line leading-7 text-slate-600">
                    {story.excerpt}
                  </p>

                  {story.author && (
                    <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">
                      <User size={16} />
                      {story.author}
                    </div>
                  )}

                  <div className="mt-6 border-t border-gray-100 pt-5">
                    <p className="text-xs text-slate-500">
                      Program
                    </p>

                    <p className="mt-1 font-semibold text-slate-800">
                      {story.programTitle}
                    </p>
                  </div>

                  <Link
                    href={`/programs/${story.programSlug}`}
                    className="mt-7 inline-flex items-center gap-2 font-semibold text-[#155E4B] transition hover:gap-3"
                  >
                    Explore Program
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-[#C8D9CE] bg-white px-6 py-16 text-center">
            <h3 className="text-xl font-bold text-[#173D32]">
              More stories are coming soon
            </h3>

            <p className="mt-3 text-gray-600">
              We&apos;re working on sharing more experiences
              from our programs and communities.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
