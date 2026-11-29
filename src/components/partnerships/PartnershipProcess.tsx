
import {
  MessageCircle,
  Search,
  ClipboardCheck,
  Rocket,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Connect",
    description:
      "Start with a conversation. Tell us about your organization, your interests and what you hope to achieve through collaboration.",
    detail: "An introduction",
  },
  {
    number: "02",
    icon: Search,
    title: "Explore",
    description:
      "Together, we explore common goals, identify opportunities and understand how our strengths can complement each other.",
    detail: "Shared possibilities",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Plan",
    description:
      "Develop a clear approach with agreed objectives, responsibilities, resources and a practical direction for the collaboration.",
    detail: "A common roadmap",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Collaborate",
    description:
      "Turn plans into action through coordinated efforts, ongoing communication and a shared commitment to meaningful outcomes.",
    detail: "Collective impact",
  },
];

export default function PartnershipProcess() {
  return (
    <section className="overflow-hidden bg-[#FFFDF7] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-[#155E4B]/10 px-4 py-2 text-sm font-semibold text-[#155E4B]">
            Getting Started
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            From First Conversation
            <span className="block text-[#155E4B]">
              To Collective Impact
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
            Building a meaningful partnership does not have to be complicated.
            We believe in an open, collaborative process that begins with a
            shared willingness to make a difference.
          </p>
        </div>

        {/* Process timeline */}
        <div className="relative mt-16 lg:mt-20">
          {/* Connecting line on desktop */}
          <div className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-[#155E4B]/20 lg:block" />

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="relative text-center"
                >
                  <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-[#155E4B]/15 bg-white text-[#155E4B] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#155E4B] hover:text-white">
                    <Icon size={30} strokeWidth={1.7} />
                  </div>

                  <div className="mt-6">
                    <span className="text-xs font-bold tracking-[0.2em] text-[#155E4B]/60">
                      STEP {step.number}
                    </span>

                    <h3 className="mt-2 text-2xl font-bold text-gray-900">
                      {step.title}
                    </h3>

                    <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-gray-600">
                      {step.description}
                    </p>

                    <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#155E4B]/5 px-4 py-2 text-xs font-semibold text-[#155E4B]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#155E4B]" />
                      {step.detail}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#155E4B]/10 bg-white p-8 sm:p-10 lg:flex-row">
          <div className="max-w-2xl text-center lg:text-left">
            <h3 className="text-2xl font-bold text-gray-900">
              Every meaningful collaboration starts somewhere.
            </h3>
            <p className="mt-3 text-sm leading-7 text-gray-600">
              Let&apos;s begin with a conversation about what we can
              accomplish together.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#155E4B] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#104A3B]"
          >
            Start a Conversation
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
