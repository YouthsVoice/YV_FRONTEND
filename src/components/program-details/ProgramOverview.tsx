
"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface ProgramOverviewData {
  heading?: string;
  title?: string;
  description?: string;
  content?: string;
  image?: string;
  subheading?: string;
}

interface ProgramOverviewProps {
  overview: ProgramOverviewData;
}

export default function ProgramOverview({
  overview,
}: ProgramOverviewProps) {
  if (!overview) return null;

  const heading = overview.heading || overview.title || "About This Program";
  const description = overview.description || overview.content || "";

  return (
    <section className="bg-[#F8F9F6] py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-16">

        {/* Text content */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#155E4B]" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#155E4B]">
              Program Overview
            </span>
          </div>

          <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-[#173D32] sm:text-4xl lg:text-5xl">
            {heading}
          </h2>

          {overview.subheading && (
            <p className="mt-5 text-lg font-medium leading-8 text-[#53675E]">
              {overview.subheading}
            </p>
          )}

          {description && (
            <div className="mt-6 max-w-2xl whitespace-pre-line text-base leading-8 text-[#66756D]">
              {description}
            </div>
          )}

          <div className="mt-9 flex items-center gap-2 text-sm font-semibold text-[#155E4B]">
            <span>Creating meaningful change</span>
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>

        {/* Image */}
        {overview.image && (
          <div className="relative">
            <div className="absolute -bottom-4 -left-4 h-full w-full rounded-2xl border border-[#D6E2DA]" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#E7EDE8] sm:aspect-[5/4]">
              <Image
                src={overview.image}
                alt={heading}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
