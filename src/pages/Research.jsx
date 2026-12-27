import { motion } from "framer-motion";
import {
  BrainCircuit,
  ShieldCheck,
  Network,
  Bot,
  Lock,
  Cpu,
  FlaskConical
} from "lucide-react";

export default function Research() {

  const areas = [
    {
      icon: BrainCircuit,
      title: "Artificial Intelligence",
      description:
        "Exploring intelligent systems, language models and AI reasoning."
    },
    {
      icon: Bot,
      title: "Autonomous AI Agents",
      description:
        "Investigating AI systems that can plan and execute complex workflows."
    },
    {
      icon: ShieldCheck,
      title: "Cybersecurity Intelligence",
      description:
        "Exploring software vulnerabilities, risk prioritization and security automation."
    },
    {
      icon: Network,
      title: "Graph Intelligence",
      description:
        "Studying relationships between software dependencies, identities and digital infrastructure."
    },
    {
      icon: Lock,
      title: "Privacy and Trust",
      description:
        "Exploring privacy-preserving technologies and responsible data handling."
    },
    {
      icon: Cpu,
      title: "Advanced Computing",
      description:
        "Investigating efficient software architecture and scalable computing systems."
    }
  ];

  return (
    <main className="pt-20">

      <section className="py-28 px-6 text-center bg-[radial-gradient(ellipse_at_top,#14245c_0%,#05070d_70%)]">

        <FlaskConical size={50} className="mx-auto text-blue-400 mb-7" />

        <p className="text-blue-400 uppercase tracking-widest mb-5">
          Synovo Research
        </p>

        <h1 className="text-5xl md:text-7xl font-bold">
          Exploring What's Next.
        </h1>

        <p className="text-gray-400 text-xl mt-7 max-w-3xl mx-auto">
          Our proposed research directions focus on the
          intersection of intelligence, security and computing.
        </p>

      </section>

      <section className="max-w-7xl mx-auto px-6 py-24">

        <h2 className="text-4xl font-bold text-center mb-16">
          Research Focus Areas
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

          {areas.map((area, index) => {
            const Icon = area.icon;

            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#0c101b] border border-white/10 rounded-3xl p-8"
              >

                <Icon size={45} className="text-blue-400 mb-6" />

                <h3 className="text-2xl font-bold mb-5">
                  {area.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {area.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </section>

      <section className="border-t border-white/10 py-24 px-6 text-center">

        <h2 className="text-4xl font-bold">
          Research Publications
        </h2>

        <p className="text-gray-400 mt-6">
          Research findings, technical articles and project
          updates will be published here as our work progresses.
        </p>

        <span className="inline-block mt-8 border border-blue-500/30 bg-blue-500/10 text-blue-400 px-6 py-3 rounded-full">
          Coming Soon
        </span>

      </section>

    </main>
  );
}