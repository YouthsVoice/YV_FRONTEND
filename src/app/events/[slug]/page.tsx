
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
      description: "Explore upcoming events, volunteering opportunities, and community initiatives by Youth's Voice.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${event.title} | Youth's Voice`;

  const description = (
    event.description ||
    event.tagline ||
    `Discover ${event.title}, an event organized by Youth's Voice in Bangladesh. Explore event details, schedule, location, and registration information.`
  )
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);

  const url = `${SITE_URL}/events/${event.slug}`;

  const image = event.cover_image
    ? event.cover_image.startsWith("http")
      ? event.cover_image
      : new URL(event.cover_image, SITE_URL).toString()
    : `${SITE_URL}/og-image.jpg`;

  return {
    title: {
      absolute: title,
    },

    description,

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
          width: 1200,
          height: 630,
          alt: `${event.title} - Youth's Voice`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: image,
          alt: `${event.title} - Youth's Voice`,
        },
      ],
      creator: "@youthsvoice",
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

  image: event.cover_image
    ? [
        event.cover_image.startsWith("http")
          ? event.cover_image
          : new URL(event.cover_image, SITE_URL).toString(),
      ]
    : [`${SITE_URL}/og-image.jpg`],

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

  eventAttendanceMode:
    "https://schema.org/OfflineEventAttendanceMode",

  ...(event.registration_link && {
    offers: {
      "@type": "Offer",
      url: event.registration_link,
      availability: event.available_seats > 0
        ? "https://schema.org/InStock"
        : "https://schema.org/SoldOut",
      price: event.registration_fee ,
      priceCurrency: "BDT",
    },
  }),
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
