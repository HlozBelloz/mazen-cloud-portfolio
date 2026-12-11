import { AboutAndSkills } from "@/components/AboutAndSkills";
import { CaseStudies } from "@/components/CaseStudies";
import { Certifications } from "@/components/Certifications";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <Hero />
        <AboutAndSkills />
        <CaseStudies />
        <Certifications />
      </main>
      <Footer />
    </div>
  );
}
