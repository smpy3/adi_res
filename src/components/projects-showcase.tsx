"use client";

// ProjectsShowcase renders your projects in a normal vertical scroll layout.
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { projectCategories } from "@/data/portfolio";
import { useReveal } from "@/hooks/use-reveal";

export function ProjectsShowcase() {
  useReveal(".project-reveal");

  return (
    <section id="projects" className="relative px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_18%,_rgba(14,165,233,0.18),_transparent_18%),radial-gradient(circle_at_85%_36%,_rgba(236,72,153,0.14),_transparent_16%)]" />
      <div className="mx-auto max-w-7xl space-y-12">
        <SectionHeading
          eyebrow="Projects"
          title="Selected AI, automation, and web builds."
          description="These are the projects recruiters and hiring managers can click and verify in seconds."
        />

        <div className="space-y-10">
          {projectCategories.map((category) => (
            <section
              key={category.name}
              className="project-reveal overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.05] p-6 shadow-[0_30px_90px_rgba(15,23,42,0.45)] backdrop-blur-xl sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                <div className="space-y-5">
                  <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/70">
                    {category.eyebrow}
                  </p>
                  <div>
                    <h3 className="text-3xl font-semibold text-white sm:text-4xl">
                      {category.name}
                    </h3>
                    <p className="mt-4 max-w-md text-base leading-7 text-slate-300">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 lg:grid-cols-2">
                  {category.projects.map((project, index) => (
                    <motion.a
                      key={`${category.name}-${project.title}`}
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      initial={{ opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.55, delay: index * 0.06 }}
                      className="group flex h-full flex-col justify-between rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,_rgba(15,23,42,0.92),_rgba(15,23,42,0.58))] p-5 transition duration-300 hover:-translate-y-2 hover:border-cyan-300/30 hover:shadow-[0_22px_50px_rgba(14,165,233,0.14)]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
                              {project.period}
                            </p>
                            <h4 className="mt-3 text-2xl font-semibold text-white">
                              {project.title}
                            </h4>
                          </div>
                          <span className="rounded-full border border-white/10 p-2 text-slate-300 transition group-hover:border-cyan-300/30 group-hover:text-cyan-200">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>
                        <p className="mt-4 text-sm leading-7 text-slate-300">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-8 space-y-4">
                        <p className="text-sm leading-6 text-cyan-100/90">
                          {project.impact}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={`${project.title}-${tag}`}
                              className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-xs font-medium text-slate-200"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
