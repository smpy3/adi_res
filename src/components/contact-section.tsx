"use client";

// ContactSection is the closing CTA for a resume/portfolio site.
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import { useReveal } from "@/hooks/use-reveal";

export function ContactSection() {
  useReveal(".contact-reveal");

  return (
    <section id="contact" className="px-6 pb-24 pt-14 sm:px-10 lg:px-16 lg:pb-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="contact-reveal overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,_rgba(255,255,255,0.12),_rgba(15,23,42,0.72))] p-8 shadow-[0_30px_100px_rgba(15,23,42,0.4)] backdrop-blur-xl sm:p-10 lg:p-14"
        >
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/80">
                Contact
              </p>
              <h2 className="max-w-3xl text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
                I&apos;m Seeking a role where I can design and deliver AI-driven solutions that teams rely on to solve real business problems.
              </h2>
              <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                If you need someone who can handle ambiguous requirements, deliver clean automation, and communicate clearly with stakeholders, let&apos;s talk.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={profile.cta.primaryHref}
                className="group inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-slate-950 transition hover:-translate-y-1"
              >
                {profile.cta.primaryLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/10 bg-slate-950/45 p-5">
                  <div className="flex items-center gap-2 text-cyan-200">
                    <Mail className="h-4 w-4" />
                    <span className="text-sm font-medium">Email</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-300">{profile.email}</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-slate-950/45 p-5">
                  <div className="flex items-center gap-2 text-cyan-200">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm font-medium">Base</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-300">{profile.location}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
