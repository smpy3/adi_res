"use client";

// SkillsSection highlights your core skills in a resume-friendly layout.
import { motion } from "framer-motion";
import { Braces, BrainCircuit, Database } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { skills } from "@/data/portfolio";
import { useReveal } from "@/hooks/use-reveal";

const buckets = [
  {
    icon: BrainCircuit,
    title: "AI + LLM",
    keywords: ["LLM", "Hugging Face", "TensorFlow", "Scikit-learn", "Vector db"],
    accent: "from-cyan-300/18 to-fuchsia-400/12",
  },
  {
    icon: Database,
    title: "Data + Analytics",
    keywords: ["Power BI", "Databricks", "PySpark", "Pandas", "NumPy", "Azure"],
    accent: "from-emerald-300/14 to-cyan-300/10",
  },
  {
    icon: Braces,
    title: "Backend + Web",
    keywords: ["Python", "Django", "Streamlit", "Docker", "JavaScript", "HTML/CSS"],
    accent: "from-fuchsia-400/14 to-indigo-300/10",
  },
];

export function SkillsSection() {
  useReveal(".skills-reveal");

  return (
    <section id="skills" className="px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl space-y-12">
        <SectionHeading
          eyebrow="Skills"
          title="Skills that show up in real builds."
          description="A quick overview of my core strengths, followed by the full toolset."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {buckets.map((bucket, index) => {
            const Icon = bucket.icon;
            return (
              <motion.article
                key={bucket.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="skills-reveal overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.05] p-6 backdrop-blur"
              >
                <div className={`-mx-6 -mt-6 h-24 bg-gradient-to-br ${bucket.accent}`} />
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/55 text-cyan-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{bucket.title}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {bucket.keywords.map((keyword) => (
                    <span
                      key={`${bucket.title}-${keyword}`}
                      className="rounded-full border border-white/10 bg-slate-950/50 px-3 py-2 text-xs font-medium text-slate-200"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="skills-reveal rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:p-8"
        >
          <p className="text-sm font-medium uppercase tracking-[0.32em] text-slate-400">
            Full Toolset
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-300/35 hover:text-white"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
