"use client";

// ExperienceSection shows your work timeline and education in a scannable layout.
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { education, timeline } from "@/data/portfolio";
import { useReveal } from "@/hooks/use-reveal";

export function ExperienceSection() {
  useReveal(".experience-reveal");

  return (
    <section id="experience" className="px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-10">
          <SectionHeading
            eyebrow="Experience"
            title="Technical depth with business clarity."
            description="This is the proof that you can deliver in real environments: regulated systems, executive stakeholders, and high-visibility reporting."
          />

          <div className="space-y-5">
            {timeline.map((item, index) => (
              <motion.article
                key={`${item.company}-${item.title}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="experience-reveal rounded-[26px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row">
                  <div>
                    <p className="text-sm uppercase tracking-[0.26em] text-cyan-300/70">
                      {item.period}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base text-slate-300">
                      {item.company} | {item.location}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {item.bullets.map((bullet) => (
                    <div
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-7 text-slate-300"
                    >
                      <span className="mt-2 h-2 w-2 rounded-full bg-cyan-300" />
                      <p>{bullet}</p>
                    </div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="experience-reveal rounded-[28px] border border-white/10 bg-white/[0.05] p-6 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
              Education
            </p>
            <h3 className="mt-4 text-2xl font-semibold text-white">
              {education.degree}
            </h3>
            <p className="mt-3 text-base text-slate-300">
              {education.school} | {education.grade}
            </p>
            <p className="mt-2 text-sm text-slate-400">{education.period}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {education.focus.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-2 text-xs text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
