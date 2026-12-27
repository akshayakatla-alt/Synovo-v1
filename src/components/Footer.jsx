import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const sections = [
    {
      title: "Company",
      links: [
        ["About Us", "/about"],
        ["Research", "/research"],
        ["Careers", "/careers"],
        ["Contact", "/contact"]
      ]
    },
    {
      title: "Technology",
      links: [
        ["AI Firewall", "/ai-firewall"],
        ["BlastRadius", "/blast-radius"],
        ["SYNOVO AI", "/synovo-ai"],
        ["Offline AI", "/offline-ai"]
      ]
    },
    {
      title: "Resources",
      links: [
        ["Developers", "/developers"],
        ["Security & Trust", "/security-and-trust"],
        ["Partnerships", "/contact"],
        ["Join Synovo", "/careers"]
      ]
    }
  ];

  return (
    <footer className="bg-[#070a12] border-t border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          <div>
            <Link to="/" aria-label="Synovo home">
              <img src="/logo.svg" alt="Synovo" className="w-36 h-auto mb-6" />
            </Link>

            <p className="text-gray-400 leading-relaxed">
              Securing the future of intelligence through
              planned AI security infrastructure.
            </p>

            <p className="text-blue-400 mt-6 text-sm">
              Emerging AI security infrastructure company.
            </p>
          </div>

          {sections.map((section) => (
            <div key={section.title}>

              <h3 className="font-semibold text-lg mb-6">
                {section.title}
              </h3>

              <div className="flex flex-col gap-4">

                {section.links.map(([name, path]) => (
                  <Link
                    key={name}
                    to={path}
                    className="text-gray-400 text-sm hover:text-blue-400 transition"
                  >
                    {name}
                  </Link>
                ))}

              </div>

            </div>
          ))}

        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-wrap justify-between items-center gap-5">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Synovo. All rights reserved.
          </p>

          <div className="flex gap-5 text-sm text-gray-500">
            <Link to="/privacy" className="hover:text-blue-400">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-blue-400">Terms and Conditions</Link>
            <Link to="/candidate-privacy" className="hover:text-blue-400">Candidate Privacy</Link>
          </div>

          <Link
            to="/contact"
            className="flex items-center gap-2 text-gray-400 hover:text-blue-400 text-sm"
          >
            Connect with Synovo <ArrowUpRight size={16} />
          </Link>

        </div>

      </div>

    </footer>
  );
}