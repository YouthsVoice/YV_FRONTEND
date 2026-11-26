
"use client";

import Image from "next/image";
import { ArrowUpRight, Quote } from "lucide-react";

interface ProgramStory {
  title: string;
  description?: string;
  content?: string;
  author?: string;
  role?: string;
  image?: string;
}

interface ProgramStoriesProps {
  stories: ProgramStory[];
}

export default function ProgramStories({
  stories,
}: ProgramStoriesProps) {
  if (!stories || stories.length === 0) return null;

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">

        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#155E4B]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#155E4B]">
                Voices of Change
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#173D32] sm:text-4xl lg:text-5xl">
              Every Impact Has
              <span className="text-[#155E4B]"> a Story</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-[#66756D]">
              Behind every initiative are people, experiences, and
              moments that remind us why this work matters.
            </p>
          </div>

          <div className="hidden items-center gap-2 text-sm font-medium text-[#155E4B] md:flex">
            <span>Real people. Real experiences.</span>
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>

        {/* Stories */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story, index) => {
            const description = story.description || story.content || "";

            return (
              <article
                key={`${story.title}-${index}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5EBE6] bg-[#F8F9F6] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#173D32]/5"
              >
                {/* Story image */}
                {story.image && (
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E7EDE8]">
                    <Image
                      src={story.image}
                      alt={story.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  {/* Quote icon */}
                  <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E7F0E9] text-[#155E4B]">
                    <Quote className="h-5 w-5" />
                  </div>

                  {/* Story content */}
                  <h3 className="text-xl font-semibold leading-snug text-[#173D32]">
                    {story.title}
                  </h3>

                  {description && (
                    <p className="mt-4 flex-1 text-sm leading-7 text-[#66756D]">
                      {description}
                    </p>
                  )}

                  {/* Author */}
                  {(story.author || story.role) && (
                    <div className="mt-8 border-t border-[#E0E8E1] pt-5">
                      {story.author && (
                        <p className="text-sm font-semibold text-[#173D32]">
                          {story.author}
                        </p>
                      )}

                      {story.role && (
                        <p className="mt-1 text-xs text-[#7B8981]">
                          {story.role}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
