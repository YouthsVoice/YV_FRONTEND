
import Link from "next/link";
import {
  ArrowRight,
  Handshake,
  Mail,
  MessageCircle,
} from "lucide-react";

export default function PartnershipCTA() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#155E4B] px-7 py-16 text-white sm:px-12 lg:px-20 lg:py-20">
        {/* Decorative background elements */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-emerald-300/10 blur-3xl" />

        <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_auto]">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-emerald-100">
              <Handshake size={16} />
              Let&apos;s Work Together
            </span>

            <h2 className="mt-7 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Have an Idea for
              <span className="block text-emerald-200">
                Creating Change?
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
              Whether you represent an organization, institution, business or
              simply have an idea worth exploring, we would love to hear from
              you. Let&apos;s discover what we can achieve together.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#155E4B] transition hover:-translate-y-0.5 hover:bg-emerald-50"
              >
                Contact Our Team
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/about"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Learn About Us
              </Link>
            </div>
          </div>

          <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full border border-white/20 bg-white/10 sm:h-44 sm:w-44 lg:h-52 lg:w-52">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white text-[#155E4B] sm:h-32 sm:w-32 lg:h-36 lg:w-36">
              <Handshake
                size={64}
                strokeWidth={1.3}
                className="sm:h-20 sm:w-20"
              />
            </div>
          </div>
        </div>

        <div className="relative mt-14 border-t border-white/15 pt-7">
          <div className="flex flex-col gap-4 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Great things happen when we move forward together.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-medium text-emerald-200 transition hover:text-white"
            >
              <MessageCircle size={16} />
              Start a conversation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
