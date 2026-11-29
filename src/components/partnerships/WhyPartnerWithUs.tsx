
import {
  Lightbulb,
  HeartHandshake,
  ShieldCheck,
  Users,
  ArrowUpRight,
} from "lucide-react";

const reasons = [
  {
    number: "01",
    icon: Users,
    title: "Youth-Led Perspective",
    description:
      "Work alongside a generation of young people who bring fresh perspectives, energy and a genuine commitment to creating positive change.",
  },
    {
    number: "02",
    icon: HeartHandshake,
    title: "Community-Rooted Action",
    description:
      "Connect your initiatives with community engagement, volunteerism and educational activities designed around real community needs.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Shared Values & Integrity",
    description:
      "Build a relationship grounded in compassion, transparency, accountability and a shared responsibility toward meaningful outcomes.",
  },
  {
    number: "04",
    icon: Lightbulb,
    title: "Ideas Into Innovation",
    description:
      "Bring together resources, knowledge and creative thinking to explore practical approaches to complex social challenges.",
  },
];

export default function WhyPartnerWithUs() {
  return (
    <section className="bg-[#FFFDF7] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <span className="inline-flex rounded-full bg-[#155E4B]/10 px-4 py-2 text-sm font-semibold text-[#155E4B]">
              Why Collaborate With Us
            </span>

            <h2 className="mt-6 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              More Than a Partnership.
              <span className="block text-[#155E4B]">
                A Shared Purpose.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-gray-600 lg:pb-2">
            We believe lasting progress comes from people and organizations
            bringing their strengths together. At Youth&apos;s Voice,
            collaboration means sharing ideas, building trust and working
            toward a common vision for stronger communities.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <article
                key={reason.number}
                className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-3xl border border-gray-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#155E4B]/30 hover:shadow-xl hover:shadow-[#155E4B]/5"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#155E4B]/10 text-[#155E4B] transition-colors duration-300 group-hover:bg-[#155E4B] group-hover:text-white">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <span className="text-sm font-semibold tracking-wider text-gray-300">
                    {reason.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-bold text-gray-900">
                  {reason.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-gray-600">
                  {reason.description}
                </p>

                <div className="mt-6 flex items-center text-sm font-semibold text-[#155E4B]">
                  Our approach
                  <ArrowUpRight
                    size={16}
                    className="ml-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* Closing statement */}
        <div className="mt-8 overflow-hidden rounded-3xl bg-[#155E4B] px-7 py-9 text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-200">
              The power of working together
            </p>

            <h3 className="mt-3 text-2xl font-bold leading-snug sm:text-3xl">
              Your strengths. Our commitment. A better future for communities.
            </h3>
          </div>

          <div className="mt-6 shrink-0 lg:mt-0">
            <span className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-medium text-white/90">
              Collaboration creates possibilities
              <HeartHandshake size={18} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
