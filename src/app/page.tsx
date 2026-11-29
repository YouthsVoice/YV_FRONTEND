
import Hero from "@/components/home/Hero";
import ImpactStats from "@/components/home/ImpactStats";
import SignaturePrograms from "@/components/home/SignaturePrograms";
import VolunteerHub from "@/components/home/VolunteerHub";
import ImpactStories from "@/components/home/ImpactStories";
import DonationCTA from "@/components/home/DonationCTA";
import MediaUpdates from "@/components/home/MediaUpdates";
import Newsletter from "@/components/home/Newsletter";

import { getHomeEvents } from "@/lib/api/event";
import { getHomeNews } from "@/lib/api/news";
import {
  getPrograms,
  toProgramCard,
  getProgramStories,
} from "@/lib/api/program";

export default async function HomePage() {
  const [events, apiPrograms, news] = await Promise.all([
    getHomeEvents(),
    getPrograms(),
    getHomeNews(),
  ]);

  const programs = apiPrograms.map(toProgramCard);
  const stories = getProgramStories(apiPrograms);

  return (
    <>
      <Hero />
      <ImpactStats />
      <SignaturePrograms programs={programs} />
      <VolunteerHub events={events} />
      <ImpactStories stories={stories} />
      <DonationCTA />
      <MediaUpdates articles={news} />
      <Newsletter />
    </>
  );
}
