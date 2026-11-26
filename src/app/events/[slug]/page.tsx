import { notFound } from "next/navigation";
import { API_URL } from "@/lib/api/event";

import EventHero from "@/components/event-details/EventHero";
import EventInfo from "@/components/event-details/EventInfo";
import EventOverview from "@/components/event-details/EventOverview";
import EventSchedule from "@/components/event-details/EventSchedule";
import EventGallery from "@/components/event-details/EventGallery";
import RelatedEvents from "@/components/event-details/RelatedEvents";
import RegistrationCTA from "@/components/event-details/RegistrationCTA";

interface Props {
  params: Promise<{
    slug: string;
  }>;

}
interface Event {
  id?: number;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  cover_image: string;

  date: string;
  time: string;
  location: string;
  category: string;

  featured: boolean;
  status: "upcoming" | "ongoing" | "completed";

  registration_link: string;
  volunteer_sheet_id: string;
  donation_sheet_id: string;

  volunteer_registration: boolean;
  registration_fee: string;
  available_seats: number;

  overview: {
    title: string;
    subtitle: string;
    description: string[];
    image: string;
  };

  information: {
    participants: string;
    duration: string;
    entry: string;
    language: string;
  };

  schedule: {
    time: string;
    title: string;
    description: string;
  }[];

  gallery: string[];

  created_at: string;
  updated_at: string;
}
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

export default async function EventPage({ params }: Props) {
  const { slug } = await params;

  const event = await getEvent(slug);

  if (!event) {
    notFound();
  }

  const events = await getEvents();


  return (
    <>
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