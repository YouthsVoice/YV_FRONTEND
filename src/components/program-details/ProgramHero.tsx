
"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ProgramHeroProps {
  title: string;
  tagline: string;
  category: string;
  cover_image: string;
}

export default function ProgramHero({
  title,
  tagline,
  category,
  cover_image,
}: ProgramHeroProps) {
  return (
    <section className="relative isolate min-h-[520px] overflow-hidden bg-[#123F35] sm:min-h-[600px]">
      {/* Background image */}
      {cover_image && (
        <Image
          src={cover_image}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      )}

      {/* Image overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#082D25]/95 via-[#082D25]/70 to-[#082D25]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#082D25]/60 via-transparent to-transparent" />

      <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-end px-6 pb-16 pt-32 sm:min-h-[600px] sm:px-10 sm:pb-20 lg:px-16">
        <div className="max-w-3xl">
          {/* Breadcrumb */}
          <Link
            href="/programs"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-white/75 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All Programs
          </Link>

          {/* Category */}
          {category && (
            <div className="mb-5">
              <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                {category}
              </span>
            </div>
          )}

          {/* Title */}
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-7xl">
            {title}
          </h1>

          {/* Tagline */}
          {tagline && (
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              {tagline}
            </p>
          )}

          {/* Scroll indicator */}
          <div className="mt-10 flex items-center gap-3 text-sm font-medium text-white/70">
            <span>Discover our impact</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
