
import ProgramsHero from "@/components/programs/ProgramsHero";
import ProgramStats from "@/components/programs/ProgramStats";
import FeaturedPrograms from "@/components/programs/FeaturedPrograms";
import AllPrograms from "@/components/programs/AllPrograms";
import ImpactAreas from "@/components/programs/ImpactAreas";
import ProgramStories from "@/components/programs/ProgramStories";
import ProgramsCTA from "@/components/programs/ProgramsCTA";

import {
  getPrograms,
  getProgramStories,
  toFeaturedProgram,
  toProgramCard,
} from "@/lib/api/program";

export default async function ProgramsPage() {
  const programs = await getPrograms();

  const featuredPrograms = programs
    .slice(0, 3)
    .map(toFeaturedProgram);

  const allPrograms = programs.map(toProgramCard);

  const stories = getProgramStories(programs);

  return (
    <>
      <ProgramsHero />

      <ProgramStats />

      <FeaturedPrograms programs={featuredPrograms} />

      <AllPrograms programs={allPrograms} />

      <ImpactAreas />

      <ProgramStories stories={stories.slice(0, 3)} />

      <ProgramsCTA />
    </>
  );
}
