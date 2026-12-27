import { HardDrive, WifiOff, Lock, CloudOff } from "lucide-react";
import { CallToAction, FeatureGrid, PageHero, SectionHeading } from "../components/Enterprise";

export default function OfflineAI() {
  return (
    <main className="pt-20">
      <PageHero eyebrow="Future product" title="SYNOVO Offline AI" description="A privacy-first AI assistance concept for local processing, offline assistance and reduced dependence on cloud services." status="Coming Soon" />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading eyebrow="Product preview" title="AI assistance closer to the device." description="SYNOVO Offline AI is a future product concept. No local AI service or simulated chatbot is currently available." />
        <div className="mt-14"><FeatureGrid items={[
          { icon: HardDrive, title: "Local AI processing", description: "Explore AI workloads designed to run on local devices." },
          { icon: WifiOff, title: "Offline assistance", description: "A planned experience for assistance without continuous cloud connectivity." },
          { icon: Lock, title: "Privacy-first architecture", description: "Design principles intended to keep sensitive interactions closer to the user." },
          { icon: CloudOff, title: "Reduced cloud dependence", description: "A future direction for organizations that need more control over AI dependencies." }
        ]} columns="md:grid-cols-2" /></div>
      </section>
      <CallToAction title="Stay informed about Offline AI." description="Request early access to register your interest in future product discovery." />
    </main>
  );
}
