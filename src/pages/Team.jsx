import { motion } from "framer-motion";
import { UserRound, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Team() {

  const team = [
    {
      name: "Sai Akshaya Katla",
      role: "Founder",
      description:
        "Driving Synovo's vision, product strategy, innovation and technology development."
    }
  ];

  return (
    <main className="pt-20 min-h-screen">

      <section className="py-28 px-6 text-center bg-[radial-gradient(ellipse_at_top,#14245c_0%,#05070d_70%)]">

        <p className="text-blue-400 uppercase tracking-widest mb-5">
          Our Leadership
        </p>

        <h1 className="text-5xl md:text-7xl font-bold">
          The Minds Behind Synovo.
        </h1>

        <p className="text-gray-400 text-xl mt-6">
          Building the future, together.
        </p>

      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-3 gap-8">

          {team.map((member) => (
            <motion.div
              key={member.name}
              whileHover={{ y: -8 }}
              className="bg-[#0c101b] border border-white/10 rounded-3xl p-8 text-center"
            >

              <div className="w-32 h-32 mx-auto rounded-full bg-blue-500/10 flex items-center justify-center mb-6">

                <UserRound size={60} className="text-blue-400" />

              </div>

              <h2 className="text-2xl font-bold">
                {member.name}
              </h2>

              <p className="text-blue-400 mt-2">
                {member.role}
              </p>

              <p className="text-gray-400 mt-5 leading-relaxed">
                {member.description}
              </p>

            </motion.div>
          ))}

        </div>

      </section>

      <section className="text-center py-24 px-6">

        <Users size={50} className="mx-auto text-blue-400 mb-6" />

        <h2 className="text-4xl font-bold">
          Grow With Us
        </h2>

        <p className="text-gray-400 mt-5 mb-8">
          We are building a team of passionate innovators.
        </p>

        <Link
          to="/careers"
          className="inline-flex items-center gap-3 bg-blue-600 px-8 py-4 rounded-xl"
        >
          Explore Opportunities <ArrowRight size={18} />
        </Link>

      </section>

    </main>
  );
}