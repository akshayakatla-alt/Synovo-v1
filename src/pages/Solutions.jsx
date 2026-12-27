import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Globe,
  Smartphone,
  BrainCircuit,
  Database,
  Cloud,
  Workflow,
  ArrowRight
} from "lucide-react";

export default function Solutions() {
  const services = [
    {
      icon: Globe,
      title: "Web Development",
      description:
        "Responsive websites, modern web applications and business platforms."
    },
    {
      icon: Smartphone,
      title: "Application Development",
      description:
        "Custom applications designed around business requirements."
    },
    {
      icon: BrainCircuit,
      title: "Artificial Intelligence",
      description:
        "AI assistants, intelligent automation and AI-powered integrations."
    },
    {
      icon: Database,
      title: "Backend Engineering",
      description:
        "APIs, database architecture and scalable backend systems."
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description:
        "Cloud deployment, infrastructure planning and application hosting."
    },
    {
      icon: Workflow,
      title: "Business Automation",
      description:
        "Digital workflows designed to reduce repetitive manual tasks."
    }
  ];

  return (
    <main className="pt-20">

      <section className="py-28 text-center px-6 bg-[radial-gradient(ellipse_at_top,#14245c_0%,#05070d_70%)]">

        <p className="text-blue-400 uppercase tracking-widest mb-5">
          Synovo Solutions
        </p>

        <h1 className="text-5xl md:text-7xl font-bold">
          Your Vision.
          <br />
          <span className="text-blue-400">
            Our Technology.
          </span>
        </h1>

        <p className="text-gray-400 text-xl mt-8 max-w-3xl mx-auto">
          We aim to help startups and businesses transform
          their ideas into intelligent digital experiences.
        </p>

        <Link
          to="/contact"
          className="inline-flex items-center gap-3 bg-blue-600 px-8 py-4 rounded-xl mt-10"
        >
          Discuss Your Project
          <ArrowRight size={20} />
        </Link>

      </section>

      <section className="max-w-7xl mx-auto px-6 py-24">

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Our Technology Services
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                whileHover={{ y: -8 }}
                className="bg-[#0c101b] border border-white/10 hover:border-blue-500/50 rounded-3xl p-8 transition"
              >

                <Icon
                  size={45}
                  className="text-blue-400 mb-6"
                />

                <h3 className="text-2xl font-bold mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </section>

      <section className="bg-[#080c16] border-y border-white/10 py-24 px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          Our Development Process
        </h2>

        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {[
            ["01", "Discover", "Understand your requirements."],
            ["02", "Design", "Plan the architecture and experience."],
            ["03", "Develop", "Build and test your solution."],
            ["04", "Deliver", "Deploy and support the application."]
          ].map(([number, title, description]) => (

            <div key={number} className="text-center">

              <div className="text-6xl font-bold text-blue-500/50 mb-5">
                {number}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {title}
              </h3>

              <p className="text-gray-400">
                {description}
              </p>

            </div>

          ))}

        </div>

      </section>

      <section className="text-center py-24 px-6">

        <h2 className="text-4xl font-bold">
          Have an Idea?
        </h2>

        <p className="text-gray-400 mt-5 mb-8">
          Start a conversation with Synovo.
        </p>

        <Link
          to="/contact"
          className="inline-flex items-center gap-3 bg-blue-600 px-8 py-4 rounded-xl"
        >
          Let's Build Together
          <ArrowRight size={20} />
        </Link>

      </section>

    </main>
  );
}