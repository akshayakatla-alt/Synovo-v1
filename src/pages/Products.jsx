import { BrainCircuit, HardDrive, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHero, SectionHeading } from "../components/Enterprise";

export default function Products() {
  const products = [
    { icon: ShieldCheck, name: "SYNOVO AI Firewall", status: "Under development", description: "Planned security infrastructure for AI applications, agents, sensitive data and enterprise workflows.", link: "/ai-firewall" },
    { icon: ShieldCheck, name: "SYNOVO BlastRadius", status: "Under development", description: "A planned integrated AI Firewall module for agent access, permissions and security risk.", link: "/blast-radius" },
    { icon: BrainCircuit, name: "SYNOVO AI", status: "Coming Soon", description: "A future privacy-focused AI assistant concept for secure interactions and personal productivity.", link: "/synovo-ai" },
    { icon: HardDrive, name: "SYNOVO Offline AI", status: "Coming Soon", description: "A future local AI concept for offline assistance and reduced cloud dependence.", link: "/offline-ai" }
  ];
  return (
    <main className="pt-20">
      <PageHero eyebrow="Product portfolio" title="Security infrastructure for the AI era." description="Explore SYNOVO's planned product direction. Product capabilities are clearly marked as under development or coming soon." status="Development roadmap" />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading eyebrow="Portfolio" title="Four focused product directions." description="SYNOVO is building an AI security infrastructure vision while keeping future products distinct from currently operational website functionality." />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {products.map((product) => {
            const Icon = product.icon;
            return <article key={product.name} className="rounded-3xl border border-white/10 bg-[#0c101b] p-8">
              <Icon size={38} className="text-blue-400" />
              <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-cyan-300">{product.status}</p>
              <h2 className="mt-3 text-3xl font-bold">{product.name}</h2>
              <p className="mt-5 leading-7 text-gray-400">{product.description}</p>
              <Link to={product.link} className="mt-8 inline-block text-blue-400">Explore product →</Link>
            </article>;
          })}
        </div>
      </section>
    </main>
  );
}
