import { BrainCircuit, Lock, Sparkles, UserRound } from "lucide-react";
import { CallToAction, FeatureGrid, PageHero, SectionHeading } from "../components/Enterprise";

export default function SynovoAI() {
  return (
    <main className="pt-20">
      <PageHero eyebrow="Future product" title="SYNOVO AI" description="A privacy-focused AI assistant concept for secure AI interactions, personal productivity and sensitive information protection." status="Coming Soon" />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading eyebrow="Product preview" title="A future assistant with privacy at the center." description="SYNOVO AI is a product concept. This page does not provide chatbot responses or a simulated working AI service." />
        <div className="mt-14"><FeatureGrid items={[
          { icon: BrainCircuit, title: "Privacy-focused AI assistant", description: "A future direction for AI interaction with sensitive information in mind." },
          { icon: Lock, title: "Secure AI interactions", description: "A planned experience focused on data protection and controlled interaction." },
          { icon: UserRound, title: "Personal productivity", description: "A future concept for assisting with everyday personal tasks." },
          { icon: Sparkles, title: "Sensitive information protection", description: "A proposed emphasis on recognizing and protecting sensitive context." }
        ]} columns="md:grid-cols-2" /></div>
      </section>
      <CallToAction title="Register interest in SYNOVO AI." description="Request early access to submit future product requirements. No AI assistant service is currently enabled." />
    </main>
  );
}
