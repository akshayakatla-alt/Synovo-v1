import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  BrainCircuit,
  ShieldCheck,
  Globe2,
  Target,
  Lightbulb,
  Users,
  ArrowRight
} from "lucide-react";

export default function About() {

  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      text: "Exploring new possibilities through technology."
    },
    {
      icon: ShieldCheck,
      title: "Trust and Security",
      text: "Designing technology with privacy and security in mind."
    },
    {
      icon: Users,
      title: "Collaboration",
      text: "Bringing talented people together to solve meaningful problems."
    },
    {
      icon: Globe2,
      title: "Global Impact",
      text: "Building solutions with a vision beyond boundaries."
    }
  ];

  return (
    <main className="pt-20">

      <section className="relative py-36 px-6 text-center bg-[radial-gradient(ellipse_at_top,#14245c_0%,#05070d_70%)]">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >

          <p className="text-blue-400 tracking-widest uppercase mb-6">
            About Synovo
          </p>

          <h1 className="text-5xl md:text-7xl font-bold">
            Beyond Technology.
            <br />
            <span className="text-blue-400">
              Towards Possibility.
            </span>
          </h1>

          <p className="text-gray-400 text-xl leading-relaxed mt-8 max-w-3xl mx-auto">
            SYNOVO is an emerging AI security infrastructure company
            building solutions to help enterprises securely adopt
            artificial intelligence and autonomous AI agents.
          </p>

        </motion.div>

      </section>

      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-8">

        <div className="bg-[#0c101b] border border-white/10 rounded-3xl p-10">

          <Target size={45} className="text-blue-400 mb-6" />

          <h2 className="text-3xl font-bold mb-5">
            Our Mission
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed">
            To build intelligent security infrastructure that helps
            enterprises adopt AI applications and agents with clear
            policy, permission and runtime controls.
          </p>

        </div>

        <div className="bg-[#0c101b] border border-white/10 rounded-3xl p-10">

          <Globe2 size={45} className="text-blue-400 mb-6" />

          <h2 className="text-3xl font-bold mb-5">
            Our Vision
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed">
            To enable a future where organizations can adopt
            artificial intelligence with confidence, visibility
            and secure-by-design infrastructure.
          </p>

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          What Drives Us
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {values.map((value) => {

            const Icon = value.icon;

            return (
              <motion.div
                key={value.title}
                whileHover={{ y: -8 }}
                className="bg-[#0c101b] border border-white/10 rounded-2xl p-7"
              >

                <Icon size={35} className="text-blue-400 mb-5" />

                <h3 className="text-xl font-bold mb-4">
                  {value.title}
                </h3>

                <p className="text-gray-400">
                  {value.text}
                </p>

              </motion.div>
            );
          })}

        </div>

      </section>

      <section className="bg-[#080c16] border-y border-white/10 py-24 px-6">

        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-12">
            Our Technology Focus
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="p-10">
              <BrainCircuit size={55} className="mx-auto text-blue-400 mb-6" />
              <h3 className="text-2xl font-bold mb-4">
                AI Security Infrastructure
              </h3>
              <p className="text-gray-400">
                Security controls for AI applications, agents and workflows.
              </p>
            </div>

            <div className="p-10">
              <ShieldCheck size={55} className="mx-auto text-blue-400 mb-6" />
              <h3 className="text-2xl font-bold mb-4">
                Enterprise Trust
              </h3>
              <p className="text-gray-400">
                Policy, permissions, monitoring and audit for AI adoption.
              </p>
            </div>

          </div>

        </div>

      </section>

      <section className="py-24 text-center px-6">

        <h2 className="text-4xl font-bold">
          Meet the People Behind Synovo
        </h2>

        <p className="text-gray-400 mt-5 mb-8">
          Driven by curiosity, ambition and a shared vision.
        </p>

        <Link
          to="/team"
          className="inline-flex items-center gap-3 bg-blue-600 px-8 py-4 rounded-xl"
        >
          Meet Our Team <ArrowRight size={20} />
        </Link>

      </section>

    </main>
  );
}