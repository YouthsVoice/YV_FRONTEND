
import {
  Building2,
  GraduationCap,
  HandHeart,
  Megaphone,
  PackageCheck,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const opportunities = [
  {
    number: "01",
    icon: Building2,
    title: "Corporate Partnerships",
    description:
      "Collaborate with us through your organization's CSR initiatives and help create meaningful opportunities for communities and young people.",
    examples: [
      "Corporate social responsibility initiatives",
      "Employee volunteering programmes",
      "Long-term community development",
    ],
  },
  {
    number: "02",
    icon: GraduationCap,
    title: "Educational Partnerships",
    description:
      "Connect schools, colleges and universities with youth-led initiatives that encourage leadership, awareness and active citizenship.",
    examples: [
      "Campus engagement programmes",
      "Educational workshops and sessions",
      "Student volunteering opportunities",
    ],
  },
  {
    number: "03",
    icon: HandHeart,
    title: "NGO & Development Partnerships",
    description:
      "Bring together organizational experience, networks and resources to address shared social challenges through collaborative action.",
    examples: [
      "Joint community initiatives",
      "Knowledge and resource sharing",
      "Collaborative awareness campaigns",
    ],
  },
  {
    number: "04",
    icon: Megaphone,
    title: "Media & Promotional Partnerships",
    description:
      "Help important causes reach wider audiences through responsible storytelling, media collaboration and public awareness.",
    examples: [
      "Media coverage and publicity",
      "Awareness and advocacy campaigns",
      "Digital media collaboration",
    ],
  },
  {
    number: "05",
    icon: PackageCheck,
    title: "Sponsorship & In-Kind Support",
    description:
      "Support initiatives with financial contributions, products, services, equipment or other resources that help turn plans into action.",
    examples: [
      "Programme and event sponsorship",
      "Equipment and material support",
      "Professional services and expertise",
    ],
  },
];

export default function PartnershipOpportunities() {
  return (
    <section
      id="partnership-opportunities"
      className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-[#155E4B]/10 px-4 py-2 text-sm font-semibold text-[#155E4B]">
            Ways To Collaborate
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Find Your Way to
            <span className="block text-[#155E4B]">
              Make a Difference
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
            Every organization has something valuable to contribute. Explore
            the different ways you can join our efforts and help create
            lasting social impact.
          </p>
        </div>

        {/* Opportunity cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-6">
          {opportunities.map((opportunity, index) => {
            const Icon = opportunity.icon;

            return (
              <article
                key={opportunity.number}
                className={`group flex flex-col rounded-3xl border border-gray-200 bg-[#FFFDF7] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#155E4B]/30 hover:shadow-xl hover:shadow-[#155E4B]/5 ${
                  index < 2
                    ? "lg:col-span-3"
                    : "lg:col-span-2"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#155E4B]/10 text-[#155E4B] transition-colors duration-300 group-hover:bg-[#155E4B] group-hover:text-white">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>

                  <span className="text-sm font-semibold tracking-wider text-gray-300">
                    {opportunity.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-gray-900">
                  {opportunity.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {opportunity.description}
                </p>

                <div className="my-6 h-px bg-gray-200" />

                <p className="text-xs font-bold uppercase tracking-wider text-[#155E4B]">
                  Possible collaborations
                </p>

                <ul className="mt-4 space-y-3">
                  {opportunity.examples.map((example) => (
                    <li
                      key={example}
                      className="flex items-start gap-3 text-sm leading-6 text-gray-600"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#155E4B]" />
                      {example}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#155E4B] transition-colors hover:text-[#0D3D31]"
                  >
                    Discuss this opportunity
                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Supporting note */}
        <p className="mt-10 text-center text-sm leading-7 text-gray-500">
          Have another idea for collaboration? We are open to exploring
          partnerships that align with our mission and values.
        </p>
      </div>
    </section>
  );
}
