
import StoriesHero from "@/components/stories/StoriesHero";
import FeaturedStory from "@/components/stories/FeaturedStory";
import StoriesGrid from "@/components/stories/StoriesGrid";

import {
  getPrograms,
  getStoriesForListing,
} from "@/lib/api/program";

export default async function StoriesPage() {
  const programs = await getPrograms();

  const stories = getStoriesForListing(programs);

  const featuredStory = stories[0] ?? null;
  const remainingStories = stories.slice(1);

  const programsWithStories = new Set(
    stories.map((story) => story.programSlug)
  ).size;

  return (
    <>
      <StoriesHero
        storyCount={stories.length}
        programCount={programsWithStories}
      />

      <FeaturedStory story={featuredStory} />

      <StoriesGrid stories={remainingStories} />
    </>
  );
}
