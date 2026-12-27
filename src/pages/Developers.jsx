import { Blocks, Code2, GitBranch, ShieldCheck } from "lucide-react";
import { CallToAction, FeatureGrid, PageHero, SectionHeading } from "../components/Enterprise";

export default function Developers() {
  return (
    <main className="pt-20">
      <PageHero eyebrow="Developer infrastructure" title="Security controls for AI-native engineering." description="SYNOVO is designing developer-focused infrastructure for teams building AI applications and autonomous agents." status="Under development" />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading eyebrow="Planned integration model" title="A clear boundary for AI runtime decisions." description="The proposed developer experience focuses on policy, observability and deployable controls without implying that any SDK or service is operational today." />
        <div className="mt-14"><FeatureGrid items={[
          { icon: Blocks, title: "Application integration", description: "A planned path for inserting policy controls around AI application calls." },
          { icon: Code2, title: "Developer APIs", description: "A future API surface for policy, activity and enforcement workflows." },
          { icon: GitBranch, title: "Agent workflow controls", description: "Proposed controls for tool calls, permissions and human approval." },
          { icon: ShieldCheck, title: "Security observability", description: "A planned model for runtime activity, audit evidence and review." }
        ]} columns="md:grid-cols-2" /></div>
      </section>
      <section className="border-y border-white/10 bg-[#080b14] px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="Integration sequence" title="From application request to governed action." />
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {["Application request", "Policy evaluation", "Controlled AI action", "Audit record"].map((item, index) => <div key={item} className="rounded-2xl border border-white/10 bg-[#0c101b] p-6"><span className="text-cyan-400">0{index + 1}</span><h3 className="mt-4 font-bold">{item}</h3></div>)}
          </div>
        </div>
      </section>
      <CallToAction title="Build with AI security requirements in mind." description="Request early access to contribute engineering requirements to future SYNOVO infrastructure." />
    </main>
  );
}
