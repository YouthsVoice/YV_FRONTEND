
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { API_URL } from "@/lib/api/event";

import EventHero from "@/components/event-details/EventHero";
import EventInfo from "@/components/event-details/EventInfo";
import EventOverview from "@/components/event-details/EventOverview";
import EventSchedule from "@/components/event-details/EventSchedule";
import EventGallery from "@/components/event-details/EventGallery";
import RelatedEvents from "@/components/event-details/RelatedEvents";
import RegistrationCTA from "@/components/event-details/RegistrationCTA";

import type { Event } from "@/types/events/event";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

const SITE_URL = "https://youthsvoice.org";
const SITE_NAME = "Youth's Voice";

async function getEvent(slug: string): Promise<Event> {
  const response = await fetch(`${API_URL}/api/events/${slug}/`, {
    next: {
      revalidate: 60,
    },
  });

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error("Failed to fetch event");
  }

  return response.json();
}

async function getEvents(): Promise<Event[]> {
  const response = await fetch(`${API_URL}/api/events/`, {
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch events");
  }

  return response.json();
}

// Dynamic SEO + Social Sharing Metadata
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  let event: Event;

  try {
    event = await getEvent(slug);
  } catch {
    return {
      title: "Event Not Found | Youth's Voice",
      description: "Explore events and initiatives by Youth's Voice.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }


  const description = (
    event.description ||
    event.tagline ||
    `Discover ${event.title}, an initiative by Youth's Voice.`
  ).replace(/\s+/g, " ").slice(0, 160);

  const url = `${SITE_URL}/events/${event.slug}`;

  // Make sure the image URL is absolute.
  const image = event.cover_image.startsWith("http")
    ? event.cover_image
    : new URL(event.cover_image, SITE_URL).toString();

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const title = normalize(event.title);
const category = normalize(event.category);
const location = normalize(event.location);

const titleWords = title.split(" ").filter(Boolean);

// Generate title variations and meaningful partial phrases
const titleKeywords = [
  title,
  ...titleWords,
  ...titleWords.map((_, index) =>
    titleWords.slice(index).join(" ")
  ),
  ...titleWords.flatMap((_, index) =>
    titleWords.slice(index, index + 2).length === 2
      ? [titleWords.slice(index, index + 2).join(" ")]
      : []
  ),
];

const keywords = [
  ...titleKeywords,
  category,
  location,
  "youth's voice",
  "youth's voice bangladesh",
  "youth events bangladesh",
  "youth volunteering",
  "social impact bangladesh",
].filter(Boolean);

const uniqueKeywords = [...new Set(keywords.filter(Boolean))];

  return {
    title,
    description,
    keywords: uniqueKeywords,

    alternates: {
      canonical: url,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      type: "website",
      locale: "en_BD",
      url,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: image,
          alt: `${event.title} - Youth's Voice`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "@youthsvoice",
    },

    other: {
      "og:site_name": SITE_NAME,
      "og:image:alt": `${event.title} - Youth's Voice`,
    },
  };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;

  const event = await getEvent(slug);

  if (!event) {
    notFound();
  }

  const events = await getEvents();

  // Google Event structured data
  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.description || event.tagline,
    image: [event.cover_image],
    startDate: event.date,
    location: {
      "@type": "Place",
      name: event.location,
      address: {
        "@type": "PostalAddress",
        addressLocality: event.location,
        addressCountry: "BD",
      },
    },
    organizer: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    url: `${SITE_URL}/events/${event.slug}`,
    eventStatus:
      event.status === "completed"
        ? "https://schema.org/EventCompleted"
        : event.status === "ongoing"
          ? "https://schema.org/EventInProgress"
          : "https://schema.org/EventScheduled",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventSchema).replace(/</g, "\\u003c"),
        }}
      />

      <EventHero event={event} />
      <EventInfo event={event} />
      <EventOverview event={event} />
      <EventSchedule event={event} />
      <EventGallery event={event} />
      <RelatedEvents events={events} event={event} />
      <RegistrationCTA event={event} />
    </>
  );
}
