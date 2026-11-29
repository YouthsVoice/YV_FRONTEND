
import { API_URL } from "@/lib/api/event";

export interface ApiProgram {
  title: string;
  slug: string;
  tagline: string;
  category: string;
  cover_image: string;
  overview: {
    heading?: string;
    subheading?: string;
    description?: string;
    image?: string;
  };
  objectives: {
    title: string;
    description?: string;
    icon?: string;
  }[];
  metrics: {
    value: string | number;
    label: string;
    description?: string;
    icon?: string;
  }[];
  gallery: (string | {
    image: string;
    caption?: string;
    alt?: string;
  })[];
  stories: {
    title: string;
    description?: string;
    content?: string;
    author?: string;
    role?: string;
    image?: string;
  }[];
}

export interface ProgramCardData {
  slug: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface FeaturedProgramData extends ProgramCardData {
  stats: string[];
}

export interface ProgramStoryData {
  id: string;
  name: string;
  program: string;
  programSlug: string;
  category: string;
  image: string;
  quote: string;
  impact: string;
} 
export async function getPrograms(): Promise<ApiProgram[]> {
  const response = await fetch(`${API_URL}/api/programs/`, {
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch programs: ${response.status} ${response.statusText}`
    );
  }

  const data = await response.json();

  // Supports both normal DRF arrays and paginated DRF responses.
  return Array.isArray(data) ? data : data.results ?? [];
}

export function toProgramCard(program: ApiProgram): ProgramCardData {
  return {
    slug: program.slug,
    title: program.title,
    category: program.category,
    image: program.cover_image,
    description:
      program.tagline ||
      program.overview?.description ||
      "",
  };
}

export function toFeaturedProgram(
  program: ApiProgram
): FeaturedProgramData {
  return {
    ...toProgramCard(program),
    stats: (program.metrics ?? [])
      .slice(0, 3)
      .map((metric) => `${metric.value} ${metric.label}`),
  };
}

export function getProgramStories(
  programs: ApiProgram[]
): ProgramStoryData[] {
  return programs.flatMap((program) =>
    (program.stories ?? []).map((story, index) => ({
      id: `${program.slug}-${index}`,
      name: story.author || story.title,
      program: program.title,
      programSlug: program.slug,
      category: program.category || "Community",
      image: story.image || program.cover_image,
      quote: story.description || story.content || "",
      impact: story.role || "",
    }))
  );
}

export async function getProgramBySlug(
  slug: string
): Promise<ApiProgram | null> {
  const response = await fetch(
    `${API_URL}/api/programs/slug/${encodeURIComponent(slug)}/`,
    {
      next: {
        revalidate: 60,
      },
    }
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Failed to fetch program: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
}


export interface StoryListingData {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  author: string;
  role: string;
  programTitle: string;
  programSlug: string;
}

export function getStoriesForListing(
  programs: ApiProgram[]
): StoryListingData[] {
  return programs.flatMap((program) =>
    (program.stories ?? []).map((story, index) => ({
      id: `${program.slug}-${index}`,
      title: story.title,
      excerpt: story.description || story.content || "",
      content: story.content || story.description || "",
      image: story.image || program.cover_image || "",
      category: program.category || "Community",
      author: story.author || "",
      role: story.role || "",
      programTitle: program.title,
      programSlug: program.slug,
    }))
  );
}
