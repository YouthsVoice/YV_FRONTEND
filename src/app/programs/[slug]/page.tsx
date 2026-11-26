
import { notFound } from "next/navigation";

import { API_URL } from "@/lib/api/event";

import ProgramHero from "@/components/program-details/ProgramHero";
import ProgramOverview from "@/components/program-details/ProgramOverview";
import ProgramObjectives from "@/components/program-details/ProgramObjectives";
import ProgramMetrics from "@/components/program-details/ProgramMetrics";
import ProgramGallery from "@/components/program-details/ProgramGallery";
import ProgramStories from "@/components/program-details/ProgramStories";

interface Program {
  title: string;
  slug: string;
  tagline: string;
  category: string;
  cover_image: string;

  overview: {
    heading?: string;
    title?: string;
    subheading?: string;
    description?: string;
    content?: string;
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

  gallery: (
    | string
    | {
        image: string;
        caption?: string;
        alt?: string;
      }
  )[];

  stories: {
    title: string;
    description?: string;
    content?: string;
    author?: string;
    role?: string;
    image?: string;
  }[];
}

async function getProgram(slug: string): Promise<Program> {
  const response = await fetch(
    `${API_URL}/api/programs/slug/${encodeURIComponent(slug)}/`,
    {
      next: {
        revalidate: 60,
      },
    }
  );

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error(
      `Failed to fetch program: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
}

interface ProgramPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProgramPage({
  params,
}: ProgramPageProps) {
  const { slug } = await params;

  const program = await getProgram(slug);

  return (
    <main>
      {/* Hero */}
      <ProgramHero
        title={program.title}
        tagline={program.tagline}
        category={program.category}
        cover_image={program.cover_image}
      />

      {/* Overview */}
      <ProgramOverview
        overview={program.overview}
      />

      {/* Objectives */}
      <ProgramObjectives
        objectives={program.objectives}
      />

      {/* Impact Metrics */}
      <ProgramMetrics
        metrics={program.metrics}
      />

      {/* Gallery */}
      <ProgramGallery
        gallery={program.gallery}
        title="Moments From Our Program"
      />

      {/* Stories */}
      <ProgramStories
        stories={program.stories}
      />
    </main>
  );
}
