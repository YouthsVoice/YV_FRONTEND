
"use client";

import Image from "next/image";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Images } from "lucide-react";

interface GalleryImage {
  image: string;
  caption?: string;
  alt?: string;
}

interface ProgramGalleryProps {
  gallery: (string | GalleryImage)[];
  title?: string;
}

export default function ProgramGallery({
  gallery,
  title = "Moments That Matter",
}: ProgramGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (!gallery || gallery.length === 0) return null;

  const images = gallery
    .map((item) =>
      typeof item === "string"
        ? { image: item, caption: "", alt: title }
        : item
    )
    .filter((item) => item.image);

  if (images.length === 0) return null;

  const activeImage =
    activeIndex !== null ? images[activeIndex] : null;

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + images.length) % images.length
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current + 1) % images.length
    );
  };

  return (
    <>
      <section className="bg-[#F8F9F6] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">

          {/* Heading */}
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-[#155E4B]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#155E4B]">
                  Our Gallery
                </span>
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-[#173D32] sm:text-4xl lg:text-5xl">
                {title}
              </h2>

              <p className="mt-4 max-w-xl text-base leading-8 text-[#66756D]">
                A glimpse into the people, experiences, and moments
                behind our work.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-[#155E4B]">
              <Images className="h-4 w-4" />
              {images.length} {images.length === 1 ? "Photo" : "Photos"}
            </div>
          </div>

          {/* Gallery grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {images.map((item, index) => (
              <button
                type="button"
                key={`${item.image}-${index}`}
                onClick={() => setActiveIndex(index)}
                aria-label={`View image ${index + 1}`}
                className={`group relative overflow-hidden rounded-xl bg-[#E7EDE8] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155E4B] focus-visible:ring-offset-4 ${
                  index === 0
                    ? "col-span-2 aspect-[16/9] lg:col-span-2 lg:row-span-2 lg:aspect-auto"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.alt || item.caption || `${title} ${index + 1}`}
                  fill
                  sizes={
                    index === 0
                      ? "(max-width: 1024px) 100vw, 66vw"
                      : "(max-width: 640px) 50vw, 33vw"
                  }
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#082D25]/60 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-100" />

                {item.caption && (
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                    <p className="text-sm font-medium text-white sm:text-base">
                      {item.caption}
                    </p>
                  </div>
                )}

                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <Images className="h-4 w-4" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {activeImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061D18]/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close gallery"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous image"
            className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-8"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="relative h-[75vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeImage.image}
              alt={activeImage.alt || activeImage.caption || title}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />

            {activeImage.caption && (
              <p className="absolute -bottom-9 left-0 right-0 text-center text-sm text-white/80">
                {activeImage.caption}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-8"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="absolute bottom-5 text-xs font-medium tracking-wider text-white/60">
            {activeIndex! + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
