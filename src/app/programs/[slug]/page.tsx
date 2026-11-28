
import { notFound } from "next/navigation";

import { getProgramBySlug } from "@/lib/api/program";

import ProgramHero from "@/components/program-details/ProgramHero";
import ProgramOverview from "@/components/program-details/ProgramOverview";
import ProgramObjectives from "@/components/program-details/ProgramObjectives";
import ProgramMetrics from "@/components/program-details/ProgramMetrics";
import ProgramGallery from "@/components/program-details/ProgramGallery";
import ProgramStories from "@/components/program-details/ProgramStories";

interface ProgramPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProgramPage({
  params,
}: ProgramPageProps) {
  const { slug } = await params;

  const program = await getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  return (
    <main>
      <ProgramHero
        title={program.title}
        tagline={program.tagline}
        category={program.category}
        cover_image={program.cover_image}
      />

      <ProgramOverview
        overview={program.overview ?? {}}
      />

      <ProgramObjectives
        objectives={program.objectives ?? []}
      />

      <ProgramMetrics
        metrics={program.metrics ?? []}
      />

      <ProgramGallery
        gallery={program.gallery ?? []}
        title="Moments From Our Program"
      />

      <ProgramStories
        stories={program.stories ?? []}
      />
    </main>
  );
}
