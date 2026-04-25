"use client";

import { motion } from "framer-motion";
import { BrainCircuit, ChartSpline, Landmark, Workflow } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { useReveal } from "@/hooks/use-reveal";

const pillars = [
  {
    icon: BrainCircuit,
    title: "AI Product Thinking",
    description:
      "I turn AI ideas into working products people can use, trust, and share.",
  },
  {
    icon: ChartSpline,
    title: "Data That Drives Decisions",
    description:
      "From trading assistants to board-ready dashboards, I build tools around real business action.",
  },
  {
    icon: Workflow,
    title: "Automation That Saves Time",
    description:
      "I automate repetitive work so teams can focus on the work that actually matters.",
  },
  {
    icon: Landmark,
    title: "Banking-Grade Delivery",
    description:
      "Years in regulated environments taught me how to balance speed, precision, and trust.",
  },
];

export function CredibilityStrip() {
  useReveal(".reveal");

  return (
    <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl space-y-12">
        <SectionHeading
          eyebrow="How I Work"
          title="Delivery you can trust, outcomes you can point to."
          description="I build with a bias for clarity and quality, so the work stands up in demos, reviews, and real usage."
        />

        <div className="grid gap-5 lg:grid-cols-4">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;

            return (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="group reveal overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.05] p-6 backdrop-blur transition duration-500 hover:-translate-y-2 hover:border-cyan-300/30 hover:bg-white/[0.07]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/80 text-cyan-200 transition group-hover:scale-105 group-hover:border-cyan-300/30">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-8 text-xl font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
