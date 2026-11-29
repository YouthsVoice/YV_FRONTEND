
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import StoryCard from "./StoryCard";
import type { ProgramStoryData } from "@/lib/api/program";

interface ImpactStoriesProps {
  stories: ProgramStoryData[];
}

export default function ImpactStories({
  stories,
}: ImpactStoriesProps) {
  const featuredStory = stories[0];

  return (
    <section className="bg-[#FFFDF7] py-24">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-[#155E4B]">
            Real Impact
          </span>

          <h2 className="mt-6 text-4xl font-bold lg:text-5xl">
            Stories That
            <span className="block text-[#155E4B]">
              Inspire Change
            </span>
          </h2>

          <p className="mt-6 text-lg text-gray-600">
            Behind every initiative is a story
            of courage, growth and transformation.
          </p>
        </div>

        {featuredStory ? (
          <>
            {/* Featured Story */}
            <div className="mt-16 overflow-hidden rounded-[40px] bg-[#155E4B]">
              <div className="grid lg:grid-cols-2">
                <div className="relative min-h-[450px] bg-gray-100">
                  <Image
                    src={featuredStory.image}
                    alt={featuredStory.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col justify-center p-10 text-white lg:p-16">
                  <span className="text-white/70">
                    Featured Story
                  </span>

                  <h3 className="mt-4 text-4xl font-bold">
                    {featuredStory.name}
                  </h3>

                  <p className="mt-2 text-white/70">
                    {featuredStory.impact}
                  </p>

                  <blockquote className="mt-8 text-2xl leading-relaxed">
                    {featuredStory.quote}
                  </blockquote>

                  <Link
                    href={`/programs/${featuredStory.programSlug}`}
                    className="mt-10 inline-flex items-center gap-2 font-semibold"
                  >
                    Explore Program
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Story Grid */}
            {stories.length > 1 && (
              <div className="mt-12 grid gap-8 lg:grid-cols-3">
                {stories.slice(1).map((story) => (
                  <StoryCard
                    key={story.id}
                    story={story}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <p className="mt-16 text-center text-gray-500">
            Stories will be available here soon.
          </p>
        )}
      </div>
    </section>
  );
}
