
"use client";

import { useMemo, useState } from "react";
import ProgramCard from "./ProgramCard";
import type { ProgramCardData } from "@/lib/api/program";

interface Props {
  programs: ProgramCardData[];
}

export default function AllPrograms({ programs }: Props) {
  const [selected, setSelected] = useState("All");

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(programs.map((program) => program.category).filter(Boolean))
      ),
    ],
    [programs]
  );

  const filteredPrograms =
    selected === "All"
      ? programs
      : programs.filter(
          (program) => program.category === selected
        );

  return (
    <section className="bg-[#FFFDF7] py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-[#155E4B]">
            Explore Programs
          </span>

          <h2 className="mt-6 text-4xl font-bold lg:text-5xl">
            Programs For Every
            <span className="block text-[#155E4B]">
              Area Of Impact
            </span>
          </h2>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelected(category)}
              className={`
                rounded-full px-5 py-2 text-sm font-medium transition
                ${
                  selected === category
                    ? "bg-[#155E4B] text-white"
                    : "border bg-white"
                }
              `}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filteredPrograms.map((program) => (
            <ProgramCard
              key={program.slug}
              program={program}
            />
          ))}
        </div>

        {filteredPrograms.length === 0 && (
          <p className="mt-12 text-center text-gray-500">
            No programs found in this category.
          </p>
        )}
      </div>
    </section>
  );
}
