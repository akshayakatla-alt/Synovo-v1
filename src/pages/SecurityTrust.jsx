import { FileClock, KeyRound, Lock, Server } from "lucide-react";
import { CallToAction, FeatureGrid, PageHero, SectionHeading } from "../components/Enterprise";

export default function SecurityTrust() {
  return (
    <main className="pt-20">
      <PageHero eyebrow="Security and trust" title="Transparent by design." description="SYNOVO's public website uses secure session authentication, CSRF protection, restricted admin routes and SQLite persistence. Product security claims remain clearly separated from actual website controls." status="Website controls verified" />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading eyebrow="Implemented website controls" title="Security controls used by this website." description="These controls describe the current website and administrative system. They do not imply certification or operational AI Firewall protection." />
        <div className="mt-14"><FeatureGrid items={[
          { icon: Lock, title: "Session authentication", description: "Server-side sessions and secure cookies protect administrative access." },
          { icon: KeyRound, title: "CSRF protection", description: "Unsafe requests require a valid per-session CSRF token." },
          { icon: FileClock, title: "Audit logging", description: "Administrative and request actions are written to SQLite audit logs." },
          { icon: Server, title: "Controlled persistence", description: "Application records are stored in SQLite and resume files remain in configured storage." }
        ]} columns="md:grid-cols-2" /></div>
      </section>
      <section className="border-y border-white/10 bg-[#080b14] px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="Evidence and claims" title="No unverified certifications." description="SYNOVO does not claim SOC 2, ISO 27001, GDPR certification or regulatory compliance without verified evidence. Product capabilities are labeled under development." />
        </div>
      </section>
      <CallToAction title="Review SYNOVO's current trust posture." description="For product or security questions, contact SYNOVO directly. This page does not replace a formal security review." />
    </main>
  );
}
