
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ProgramNotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#F8F9F6] px-6">
      <div className="max-w-lg text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#155E4B]">
          Program Not Found
        </p>

        <h1 className="mt-5 text-4xl font-bold text-[#173D32] sm:text-5xl">
          This program doesn&apos;t exist.
        </h1>

        <p className="mt-5 leading-7 text-[#66756D]">
          The program may have been removed, or the link might be incorrect.
        </p>

        <Link
          href="/programs"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#155E4B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#104A3B]"
        >
          <ArrowLeft className="h-4 w-4" />
          Explore All Programs
        </Link>
      </div>
    </main>
  );
}
