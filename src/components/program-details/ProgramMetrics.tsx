
"use client";

import {
  TrendingUp,
  Users,
  GraduationCap,
  HeartHandshake,
  Globe,
  Target,
  Award,
  type LucideIcon,
} from "lucide-react";

interface Metric {
  value: string | number;
  label: string;
  description?: string;
  icon?: string;
}

interface ProgramMetricsProps {
  metrics: Metric[];
}

const metricIcons: Record<string, LucideIcon> = {
  users: Users,
  education: GraduationCap,
  community: HeartHandshake,
  global: Globe,
  target: Target,
  achievement: Award,
};

export default function ProgramMetrics({
  metrics,
}: ProgramMetricsProps) {
  if (!metrics || metrics.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-[#123F35] py-20 text-white sm:py-28">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* Heading */}
        <div className="mb-14 max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#D6B89C]" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B89C]">
              Our Impact
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            The Difference We&apos;re
            <span className="text-[#D6B89C]"> Making</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-white/65">
            Real progress is measured through real change. Here&apos;s a
            look at the impact this program is making in communities.
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, index) => {
            const Icon = metricIcons[metric.icon?.toLowerCase() || ""] || TrendingUp;

            return (
              <article
                key={`${metric.label}-${index}`}
                className="group bg-[#123F35] p-7 transition-colors duration-300 hover:bg-[#195346] sm:p-9"
              >
                <div className="mb-10 flex items-center justify-between">
                  <span className="text-sm font-medium tracking-wider text-white/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-[#D6B89C] transition-colors group-hover:border-[#D6B89C]/40 group-hover:bg-[#D6B89C]/10">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </div>
                </div>

                <div className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {metric.value}
                </div>

                <h3 className="mt-4 text-base font-semibold text-[#D6B89C]">
                  {metric.label}
                </h3>

                {metric.description && (
                  <p className="mt-3 text-sm leading-7 text-white/55">
                    {metric.description}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
