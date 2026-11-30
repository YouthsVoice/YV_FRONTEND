export interface HomeEvent {
  title: string;
  location: string;
  slug: string;
  status: "upcoming" | "ongoing" | "completed";
}
import { HomeEventType ,VoluntterEventType } from "@/types/events/event";

//export const API_URL = process.env.DJANGO_API_URL || "http://localhost:8000";
export const API_URL = process.env.DJANGO_API_URL || "https://server-rippling-lantern-482.fly.dev";

export async function getHomeEvents(): Promise<HomeEvent[]> {
  const response = await fetch(`${API_URL}/api/events/home/`, {
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch events");
  }

  return response.json();
}


export async function getTopEvent(): Promise<HomeEventType | null> {
  const response = await fetch(`${API_URL}/api/events/home/top/`, {
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();

    console.error("TOP EVENT API ERROR:", {
      status: response.status,
      statusText: response.statusText,
      body: errorText,
    });

    throw new Error(
      `Failed to fetch top event: ${response.status} ${response.statusText}`
    );
  }

  const data: HomeEventType = await response.json();

  return data;
}

export async function getVolunteerEvents(): Promise<VoluntterEventType[]> {
  const response = await fetch(`${API_URL}/api/events/volunteer/`, {
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch events");
  }

  return response.json();
}

export async function getDonationEvents(): Promise<VoluntterEventType[]> {
  const response = await fetch(`${API_URL}/api/events/donation/`, {
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch events");
  }

  return response.json();
}