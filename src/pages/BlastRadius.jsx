import { Cloud, GitBranch, KeyRound, Network, ShieldAlert, Target } from "lucide-react";
import { CallToAction, FeatureGrid, PageHero, SectionHeading } from "../components/Enterprise";

export default function BlastRadius() {
  return (
    <main className="pt-20">
      <PageHero eyebrow="Integrated AI Firewall module" title="SYNOVO BlastRadius" description="A planned security module designed to map AI agent access, identify permission risk and prioritize least-privilege improvements." status="Under development" />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading eyebrow="Product development status" title="Planned, not operational." description="BlastRadius is an integrated module concept for the planned SYNOVO AI Firewall. No access mapping or permission analysis service is currently available." />
        <div className="mt-14"><FeatureGrid items={[
          { icon: Network, title: "AI agent access mapping", description: "Planned visibility into agent access paths across tools, services and data." },
          { icon: ShieldAlert, title: "Permission risk identification", description: "A proposed method for identifying excessive or unsafe permissions." },
          { icon: GitBranch, title: "Dependency reachability analysis", description: "Planned analysis of reachable dependencies and related security exposure." },
          { icon: Cloud, title: "Cloud IAM exposure analysis", description: "A future direction for examining cloud identity and access exposure." },
          { icon: KeyRound, title: "Least-privilege recommendations", description: "Proposed recommendations to reduce unnecessary permissions." },
          { icon: Target, title: "Security risk prioritisation", description: "Planned prioritisation based on contextual reachability and impact." },
          { icon: Network, title: "Permission expansion detection", description: "A proposed control for detecting permission growth over time." }
        ]} /></div>
      </section>
      <section className="border-y border-white/10 bg-[#080b14] px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="Integration" title="BlastRadius within AI Firewall." description="The planned module will contribute access and permission context to runtime policy, monitoring and audit workflows." />
        </div>
      </section>
      <CallToAction title="Contribute AI permission requirements." description="Request early access to participate in future BlastRadius product discovery." />
    </main>
  );
}
