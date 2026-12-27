import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Bot, BrainCircuit, Cloud, Code2, EyeOff, KeyRound, Network, ShieldCheck, Zap } from "lucide-react";
import { ArchitectureDiagram, CallToAction, FeatureGrid, SectionHeading } from "../components/Enterprise";

const challenges = [
  { icon: Bot, title: "Autonomous action risk", description: "Agents can chain tools and permissions in ways that are difficult to predict." },
  { icon: EyeOff, title: "Sensitive data exposure", description: "Prompts, context and outputs can carry confidential or regulated information." },
  { icon: KeyRound, title: "Permission sprawl", description: "AI systems often inherit broad access across applications and cloud services." },
  { icon: Network, title: "Unobserved workflows", description: "Runtime decisions and tool calls need consistent policy and audit evidence." }
];

const capabilities = [
  { icon: ShieldCheck, title: "AI Firewall", description: "A planned enforcement layer for AI applications and agents.", status: "Under development" },
  { icon: Network, title: "BlastRadius", description: "A planned module for AI agent access and permission risk.", status: "Under development" },
  { icon: Cloud, title: "Self-hosted control", description: "A planned deployment direction for enterprise environments.", status: "Under development" },
  { icon: BrainCircuit, title: "Policy intelligence", description: "Designed to connect runtime policy with context-aware decisions.", status: "Under development" },
  { icon: Zap, title: "Emergency controls", description: "A proposed kill switch and high-risk action controls.", status: "Under development" },
  { icon: Code2, title: "Developer infrastructure", description: "A planned integration surface for engineering teams.", status: "Under development" }
];

export default function Home() {
  return (
    <main className="overflow-hidden pt-20">
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden px-6 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(37,99,235,.28),transparent_42%),radial-gradient(circle_at_85%_70%,rgba(56,189,248,.10),transparent_28%)]" />
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] [background-size:64px_64px]" />
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} className="relative mx-auto max-w-6xl text-center">
          <span className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">AI Security Infrastructure</span>
          <h1 className="mt-8 text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl lg:text-8xl">Security Infrastructure<br /><span className="text-blue-400">for the AI Era.</span></h1>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-400 md:text-xl">SYNOVO is building intelligent security infrastructure designed to protect AI applications, autonomous agents, sensitive data and enterprise workflows.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/ai-firewall" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold hover:bg-blue-500">Explore AI Firewall <ArrowRight size={18} /></Link>
            <Link to="/early-access" className="rounded-xl border border-white/20 px-7 py-4 font-semibold hover:bg-white/5">Request Early Access</Link>
          </div>
          <p className="mt-8 text-xs uppercase tracking-[0.16em] text-gray-500">SYNOVO AI Firewall is under development</p>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading eyebrow="Why AI security now" title="AI expands the enterprise attack surface." description="AI applications introduce dynamic prompts, tool access and agent-driven actions. Security teams need controls that understand context, permissions and runtime behavior." />
        <div className="mt-14"><FeatureGrid items={challenges} /></div>
      </section>

      <section className="border-y border-white/10 bg-[#080b14] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Proposed solution" title="An enforceable security layer for AI." description="SYNOVO is designing a control plane that sits between enterprise applications and AI models or agents, with policy, monitoring and audit as first-class concerns." />
          <div className="mt-14"><ArchitectureDiagram steps={["User / Application", "SYNOVO AI Firewall", "Policy Engine", "AI Model / Agent", "Monitoring & Audit"]} /></div>
          <p className="mt-5 text-center text-sm text-gray-500">Conceptual architecture — planned capabilities, not a deployed service.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading eyebrow="Core capabilities" title="Security designed for dynamic AI behavior." description="Each capability is part of the planned SYNOVO product roadmap and remains under development." />
        <div className="mt-14"><FeatureGrid items={capabilities} /></div>
      </section>

      <section className="border-y border-white/10 bg-[#080b14] px-6 py-24">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading align="left" eyebrow="Enterprise use cases" title="Protect AI adoption across teams." description="SYNOVO is focused on the security needs of AI-native SaaS companies, enterprise engineering teams, cybersecurity teams, AI application developers and regulated software companies." />
          <div className="grid gap-4 sm:grid-cols-2">
            {["Secure AI application rollout", "Agent permission governance", "Sensitive data protection", "Developer workflow controls", "Runtime policy enforcement", "Security evidence and audit"].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-[#0c101b] p-5 text-sm font-semibold">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading eyebrow="Developer-focused infrastructure" title="Build secure AI experiences without rebuilding controls." description="The proposed integration path is designed for application teams that need clear policy boundaries, runtime observability and deployable controls." />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[["Integrate", "Design an application or agent boundary."], ["Enforce", "Apply policy to prompts, data and actions."], ["Observe", "Monitor decisions and retain audit evidence."]].map(([title, description], index) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-[#0b0f19] p-7"><span className="text-sm text-cyan-400">0{index + 1}</span><h3 className="mt-5 text-2xl font-bold">{title}</h3><p className="mt-3 text-gray-400">{description}</p></div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#080b14] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Product roadmap" title="A staged path to AI security infrastructure." description="The roadmap reflects planned development. Timelines and availability are not yet confirmed." />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[["Discovery", "Architecture, threat models and enterprise requirements."], ["Foundation", "Core policy, data controls and monitoring design."], ["Expansion", "BlastRadius, self-hosted options and developer integrations."]].map(([title, description], index) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-[#0c101b] p-7"><p className="text-xs uppercase tracking-widest text-blue-400">Phase {index + 1}</p><h3 className="mt-4 text-2xl font-bold">{title}</h3><p className="mt-3 text-gray-400">{description}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24">
        <SectionHeading eyebrow="Frequently asked questions" title="What SYNOVO is building." />
        <div className="mt-12 space-y-4">
          {[["Is SYNOVO AI Firewall available?", "No. The AI Firewall is under development and this website does not provide a working firewall service."], ["What is BlastRadius?", "BlastRadius is a planned integrated module for mapping AI agent access, permissions and related risk."], ["Does SYNOVO currently offer certifications?", "No certifications or compliance status are claimed on this website."], ["How can my team participate?", "Request early access to submit requirements and product interest for future discovery."]].map(([question, answer]) => (
            <details key={question} className="rounded-2xl border border-white/10 bg-[#0b0f19] p-6"><summary className="cursor-pointer font-semibold">{question}</summary><p className="mt-4 leading-7 text-gray-400">{answer}</p></details>
          ))}
        </div>
      </section>

      <CallToAction title="Secure the future of AI adoption." description="Register your organization's requirements for the planned SYNOVO AI Firewall." />
    </main>
  );
}
