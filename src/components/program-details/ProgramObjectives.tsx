
"use client";

import {
  Target,
  BookOpen,
  Users,
  HeartHandshake,
  Sprout,
  Lightbulb,
} from "lucide-react";

interface Objective {
  title: string;
  description?: string;
  icon?: string;
}

interface ProgramObjectivesProps {
  objectives: Objective[];
}

const objectiveIcons: Record<string, React.ElementType> = {
  target: Target,
  education: BookOpen,
  users: Users,
  community: HeartHandshake,
  growth: Sprout,
  innovation: Lightbulb,
};

export default function ProgramObjectives({
  objectives,
}: ProgramObjectivesProps) {
  if (!objectives || objectives.length === 0) return null;

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">

        {/* Section heading */}
        <div className="mb-14 max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#155E4B]" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#155E4B]">
              Our Goals
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#173D32] sm:text-4xl lg:text-5xl">
            What We Aim to <span className="text-[#155E4B]">Achieve</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-[#66756D]">
            Every action has a purpose. These objectives guide our work
            and help us create meaningful, lasting change.
          </p>
        </div>

        {/* Objectives */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {objectives.map((objective, index) => {
            const Icon =
              objectiveIcons[objective.icon?.toLowerCase() || ""] ||
              Target;

            return (
              <article
                key={`${objective.title}-${index}`}
                className="group relative overflow-hidden rounded-2xl border border-[#E5EBE6] bg-[#F8F9F6] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8D9CE] hover:shadow-lg hover:shadow-[#173D32]/5 sm:p-8"
              >
                {/* Number */}
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-sm font-semibold tracking-wider text-[#155E4B]/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E7F0E9] text-[#155E4B] transition-colors duration-300 group-hover:bg-[#155E4B] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold leading-snug text-[#173D32]">
                  {objective.title}
                </h3>

                {objective.description && (
                  <p className="mt-4 text-sm leading-7 text-[#66756D]">
                    {objective.description}
                  </p>
                )}

                {/* Bottom accent */}
                <div className="mt-8 h-1 w-10 rounded-full bg-[#155E4B]/30 transition-all duration-300 group-hover:w-16 group-hover:bg-[#155E4B]" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
