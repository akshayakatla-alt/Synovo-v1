import { ShieldCheck, ScanSearch, EyeOff, KeyRound, LockKeyhole, UserCheck, Activity, FileClock, Zap, Server } from "lucide-react";
import { Link } from "react-router-dom";
import { ArchitectureDiagram, CallToAction, CapabilityList, FeatureGrid, PageHero, SectionHeading } from "../components/Enterprise";

export default function AIFirewall() {
  const capabilities = [
    ["Prompt injection detection and mitigation", ScanSearch],
    ["Sensitive data detection and redaction", EyeOff],
    ["AI agent permission management", KeyRound],
    ["Runtime policy enforcement", LockKeyhole],
    ["Human approval for sensitive actions", UserCheck],
    ["AI activity monitoring", Activity],
    ["Audit logs", FileClock],
    ["Emergency kill switch", Zap],
    ["Self-hosted deployment options", Server],
    ["Security and compliance evidence", ShieldCheck]
  ].map(([title, icon]) => ({ title, description: "Planned capability for the SYNOVO AI Firewall.", icon, status: "Under development" }));

  return (
    <main className="pt-20">
      <PageHero eyebrow="Flagship product" title="SYNOVO AI Firewall" description="A planned security control plane designed to protect AI applications, autonomous agents, sensitive data and enterprise workflows." status="Under development">
        <Link to="/early-access" className="rounded-xl bg-blue-600 px-7 py-4 font-semibold hover:bg-blue-500">Request Early Access</Link>
        <a href="#architecture" className="rounded-xl border border-white/20 px-7 py-4 font-semibold hover:bg-white/5">View Architecture</a>
      </PageHero>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading eyebrow="The challenge" title="AI creates new paths to sensitive systems." description="AI applications and agents introduce prompt-driven behavior, new permissions and rapidly changing runtime decisions. SYNOVO is designing an enforcement layer for those paths." />
        <div className="mt-14"><FeatureGrid items={capabilities} /></div>
      </section>
      <section id="architecture" className="scroll-mt-24 border-y border-white/10 bg-[#080b14] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Conceptual architecture" title="A control plane between users and AI." description="The diagram illustrates a proposed architecture. These components are under development and are not currently operational." />
          <div className="mt-14"><ArchitectureDiagram steps={["User / Application", "SYNOVO AI Firewall", "Policy Engine", "AI Model / Agent", "Monitoring & Audit"]} /></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading eyebrow="Planned controls" title="Security from input to action." description="The proposed product is focused on observable, enforceable controls rather than passive AI monitoring." />
        <div className="mt-12"><CapabilityList items={capabilities.map((item) => item.title)} /></div>
      </section>
      <CallToAction title="Help shape the AI security control plane." description="Early access requests are stored securely for product discovery. No AI Firewall capabilities are claimed as operational." />
    </main>
  );
}
