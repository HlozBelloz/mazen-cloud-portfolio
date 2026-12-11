import { CaseStudies } from "@/components/CaseStudies";
import { Certifications } from "@/components/Certifications";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { SkillsMatrix } from "@/components/SkillsMatrix";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CaseStudies />
        <Certifications />
        <SkillsMatrix />
      </main>
      <Footer />
    </div>
  );
}
