
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Handshake } from "lucide-react";

export default function PartnershipsHero() {
  return (
    <section className="relative overflow-hidden bg-[#155E4B] py-20 text-white sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-emerald-300/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-orange-300/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
            <Handshake size={16} />
            Partnerships
          </span>

          <h1 className="mt-7 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Stronger Together.
            <span className="mt-2 block text-emerald-200">
              Greater Impact.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
            Meaningful change happens when people and organizations work
            together. Join Youth&apos;s Voice to turn shared values, ideas and
            resources into action that strengthens communities across
            Bangladesh.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#partnership-opportunities"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#155E4B] transition hover:-translate-y-0.5 hover:bg-emerald-50"
            >
              Explore Opportunities
              <ArrowDown size={18} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Talk With Our Team
              <ArrowRight size={18} />
            </Link>
          </div>

          <p className="mt-8 text-sm text-white/60">
            Collaboration rooted in shared purpose, trust and action.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
          <div className="absolute -inset-3 rounded-[2.25rem] border border-white/20" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-white/10 shadow-2xl">
            <Image
              src="/about/about-hero.webp"
              alt="Youth's Voice team working together to create community impact"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-white/15 bg-[#0D3D31]/95 p-5 shadow-xl backdrop-blur sm:left-8 sm:right-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
              Shared purpose. Collective action.
            </p>
            <p className="mt-2 text-sm leading-6 text-white/85 sm:text-base">
              Bringing communities, institutions and changemakers together
              for a more equitable future.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
