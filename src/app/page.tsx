// Home assembles the main portfolio sections in a job-focused order.
import { ContactSection } from "@/components/contact-section";
import { CredibilityStrip } from "@/components/credibility-strip";
import { ExperienceSection } from "@/components/experience-section";
import { HeroSection } from "@/components/hero-section";
import { ProjectsShowcase } from "@/components/projects-showcase";
import { SkillsSection } from "@/components/skills-section";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-slate-950 text-white">
      <HeroSection />
      <CredibilityStrip />
      <ProjectsShowcase />
      <SkillsSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
}
