import { motion } from "framer-motion";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export function StatusBadge({ children, tone = "blue" }) {
  const tones = {
    blue: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    amber: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    cyan: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
  };
  return (
    <span className={`inline-flex rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function PageHero({ eyebrow, title, description, children, status }) {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-32 md:pb-32 md:pt-40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,.24),transparent_38%),linear-gradient(to_bottom,#05070d,#05070d)]" />
      <div className="absolute left-[10%] top-32 h-64 w-64 rounded-full bg-blue-600/10 blur-[100px]" />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="relative mx-auto max-w-5xl text-center">
        {status && <StatusBadge>{status}</StatusBadge>}
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.22em] text-blue-400">{eyebrow}</p>
        <h1 className="mt-5 text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">{title}</h1>
        <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-gray-400 md:text-xl">{description}</p>
        {children && <div className="mt-10 flex flex-wrap justify-center gap-4">{children}</div>}
      </motion.div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description, align = "center" }) {
  return (
    <div className={align === "left" ? "max-w-2xl" : "mx-auto max-w-3xl text-center"}>
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-400">{eyebrow}</p>
      <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
      {description && <p className="mt-6 text-lg leading-8 text-gray-400">{description}</p>}
    </div>
  );
}

export function FeatureGrid({ items, columns = "md:grid-cols-3" }) {
  return (
    <div className={`grid gap-5 ${columns}`}>
      {items.map((item, index) => {
        const Icon = item.icon || ShieldCheck;
        return (
          <motion.article key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="rounded-2xl border border-white/10 bg-[#0b0f19] p-7">
            <Icon size={28} className="text-blue-400" />
            <h3 className="mt-6 text-xl font-bold">{item.title}</h3>
            <p className="mt-3 leading-7 text-gray-400">{item.description}</p>
            {item.status && <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-amber-300">{item.status}</p>}
          </motion.article>
        );
      })}
    </div>
  );
}

export function CapabilityList({ items }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item} className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-4 text-sm text-gray-300">
          <Check size={18} className="shrink-0 text-cyan-400" />
          {item}
        </div>
      ))}
    </div>
  );
}

export function ArchitectureDiagram({ steps }) {
  return (
    <div className="relative overflow-x-auto rounded-3xl border border-blue-500/20 bg-[#080c16] p-6 md:p-10">
      <div className="flex min-w-[760px] items-center justify-between gap-3">
        {steps.map((step, index) => (
          <div key={step} className="contents">
            <div className="min-w-36 rounded-2xl border border-white/10 bg-[#0d1424] px-5 py-6 text-center">
              <div className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-blue-500/15 text-sm font-bold text-blue-300">{index + 1}</div>
              <p className="mt-4 text-sm font-semibold">{step}</p>
            </div>
            {index < steps.length - 1 && <ArrowRight className="shrink-0 text-cyan-400" />}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CallToAction({ title, description, primary = "/early-access", primaryLabel = "Request Early Access" }) {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-950/70 to-[#0b0f19] px-8 py-16 text-center md:px-16">
        <h2 className="text-4xl font-bold md:text-5xl">{title}</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">{description}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link to={primary} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold hover:bg-blue-500"> {primaryLabel} <ArrowRight size={18} /></Link>
          <Link to="/contact" className="rounded-xl border border-white/20 px-7 py-4 font-semibold hover:bg-white/5">Contact SYNOVO</Link>
        </div>
      </div>
    </section>
  );
}
