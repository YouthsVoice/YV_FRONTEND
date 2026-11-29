
import type { Metadata } from "next";

import PartnershipsHero from "@/components/partnerships/PartnershipsHero";
import WhyPartnerWithUs from "@/components/partnerships/WhyPartnerWithUs";
import PartnershipOpportunities from "@/components/partnerships/PartnershipOpportunities";
import PartnershipProcess from "@/components/partnerships/PartnershipProcess";
import PartnershipCTA from "@/components/partnerships/PartnershipCTA";

export const metadata: Metadata = {
  title: "Partnerships - Youth's Voice",
  description:
    "Partner with Youth's Voice to empower young people, strengthen communities and create meaningful social impact across Bangladesh.",
  authors: [
    { name: "Md. Sajid Hossain" },
    { name: "Youth's Voice", url: "https://youthsvoice.org/" },
  ],
  keywords: [
    "Youth's Voice partnerships",
    "Youth partnerships Bangladesh",
    "NGO collaboration Bangladesh",
    "Corporate partnerships",
    "Youth development",
    "Community development",
    "Social impact Bangladesh",
  ],
};

export default function PartnershipsPage() {
  return (
    <>
      <PartnershipsHero />
      <WhyPartnerWithUs />
      <PartnershipOpportunities />
      <PartnershipProcess />
      <PartnershipCTA />
    </>
  );
}
