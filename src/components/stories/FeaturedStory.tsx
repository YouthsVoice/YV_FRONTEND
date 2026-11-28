
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  User,
} from "lucide-react";

import type { StoryListingData } from "@/lib/api/program";

interface Props {
  story: StoryListingData | null;
}

export default function FeaturedStory({ story }: Props) {
  if (!story) return null;

  return (
    <section id="featured-story" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-14 text-center">
          <span className="rounded-full bg-[#155E4B]/10 px-4 py-2 text-sm font-semibold text-[#155E4B]">
            Featured Story
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            One Story. Lasting Impact.
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Every initiative leaves behind unforgettable moments.
            Discover the people and experiences behind our work.
          </p>
        </div>

        <div className="overflow-hidden rounded-[36px] border border-gray-200 bg-white shadow-xl">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[350px] bg-[#E7EDE8] lg:min-h-[520px]">
              {story.image ? (
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-[#155E4B]">
                  Story image unavailable
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center p-8 md:p-12">
              <span className="w-fit rounded-full bg-[#155E4B]/10 px-4 py-2 text-sm font-semibold text-[#155E4B]">
                {story.category}
              </span>

              <h3 className="mt-6 text-3xl font-black leading-tight text-slate-900 md:text-4xl">
                {story.title}
              </h3>

              <p className="mt-6 whitespace-pre-line text-base leading-8 text-slate-600">
                {story.excerpt}
              </p>

              {(story.author || story.role) && (
                <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
                  <User size={18} />

                  <div>
                    {story.author && (
                      <p className="font-semibold text-slate-800">
                        {story.author}
                      </p>
                    )}

                    {story.role && <p>{story.role}</p>}
                  </div>
                </div>
              )}

              <div className="mt-8 text-sm text-slate-500">
                Part of{" "}
                <span className="font-semibold text-[#155E4B]">
                  {story.programTitle}
                </span>
              </div>

              <Link
                href={`/programs/${story.programSlug}`}
                className="mt-10 inline-flex w-fit items-center gap-2 rounded-2xl bg-[#155E4B] px-7 py-4 font-semibold text-white transition hover:bg-[#114A3B]"
              >
                Explore This Program
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
