"use client";

// HeroSection renders the first-viewport intro, key stats, and quick navigation.
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { profile, specialties, stats } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-8 sm:px-10 lg:px-16 lg:pb-28 lg:pt-12">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.24),_transparent_28%),radial-gradient(circle_at_80%_20%,_rgba(168,85,247,0.24),_transparent_24%),linear-gradient(180deg,_#020617_0%,_#020617_48%,_#040b1a_100%)]" />
      <div className="absolute inset-0 -z-10 opacity-80">
        <motion.div
          animate={{ y: [0, -18, 0], x: [0, 12, 0] }}
          transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="absolute left-[8%] top-20 h-48 w-48 rounded-full bg-cyan-400/18 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
          transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="absolute right-[10%] top-32 h-64 w-64 rounded-full bg-fuchsia-500/16 blur-3xl"
        />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-6 text-sm text-slate-300">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(74,222,128,0.8)]" />
            <span>Open to full-time AI / Python roles</span>
          </div>
          <nav className="hidden items-center gap-5 text-xs font-medium uppercase tracking-[0.26em] text-slate-400 lg:flex">
            <a className="transition hover:text-white" href="#projects">
              Projects
            </a>
            <a className="transition hover:text-white" href="#skills">
              Skills
            </a>
            <a className="transition hover:text-white" href="#experience">
              Experience
            </a>
            <a className="transition hover:text-white" href="#contact">
              Contact
            </a>
          </nav>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-4 py-2 text-sm text-slate-200 backdrop-blur"
            >
              <Sparkles className="h-4 w-4 text-cyan-300" />
              AI assistants, automation, and analytics delivery
            </motion.div>

            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08 }}
                className="max-w-xl text-sm font-medium uppercase tracking-[0.32em] text-cyan-300/80"
              >
                {profile.location}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12 }}
                className="max-w-5xl text-5xl font-semibold leading-[1.02] text-white sm:text-6xl lg:text-8xl"
              >
                {profile.name}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="max-w-3xl text-xl leading-8 text-slate-200 sm:text-2xl"
              >
                {profile.role}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.28 }}
                className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
              >
                {profile.intro}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.36 }}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <a
                href={profile.cta.primaryHref}
                className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-slate-950 transition-transform duration-300 hover:-translate-y-1"
              >
                {profile.cta.primaryLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
              <a
                href={profile.cta.secondaryHref}
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/15 bg-white/6 px-7 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                {profile.cta.secondaryLabel}
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24 }}
            className="relative overflow-hidden rounded-[28px] border border-white/12 bg-white/[0.06] p-6 shadow-[0_20px_80px_rgba(15,23,42,0.45)] backdrop-blur-xl"
          >
            <div className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(56,189,248,0.16),_transparent_42%,_rgba(168,85,247,0.18)_100%)]" />
            <div className="relative space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                    Signature Value
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    AI that clients can feel
                  </p>
                </div>
                <div className="rounded-full border border-cyan-300/30 bg-cyan-300/12 px-3 py-1 text-xs font-medium text-cyan-200">
                  End-to-end delivery
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {stats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-3xl border border-white/10 bg-slate-950/45 p-4"
                  >
                    <p className="text-3xl font-semibold text-white">{item.value}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {specialties.map((specialty) => (
                  <span
                    key={specialty}
                    className="rounded-full border border-white/12 bg-white/6 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-300/35 hover:text-white"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
