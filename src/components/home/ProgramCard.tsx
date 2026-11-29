
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import type { ProgramCardData } from "@/lib/api/program";

interface Props {
  program: ProgramCardData;
}

export default function ProgramCard({ program }: Props) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className="group overflow-hidden rounded-[32px] border bg-white shadow-sm"
    >
      <div className="relative h-72 overflow-hidden bg-gray-100">
        {program.image && (
          <Image
            src={program.image}
            alt={program.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition duration-700 group-hover:scale-110"
          />
        )}

        <div className="absolute left-6 top-6 rounded-2xl bg-white/90 px-4 py-2 backdrop-blur">
          <span className="text-sm font-medium text-[#155E4B]">
            {program.category}
          </span>
        </div>
      </div>

      <div className="p-8">
        <h3 className="text-2xl font-bold">
          {program.title}
        </h3>

        <p className="mt-4 leading-7 text-gray-600">
          {program.description}
        </p>

        <Link
          href={`/programs/${program.slug}`}
          className="mt-6 inline-flex items-center gap-2 font-semibold text-[#155E4B]"
        >
          Learn More
          <ArrowRight size={18} />
        </Link>
      </div>
    </motion.div>
  );
}
