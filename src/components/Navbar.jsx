import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        setProductsOpen(false);
        setMobileProductsOpen(false);
      }
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Solutions", path: "/solutions" },
    { name: "Developers", path: "/developers" },
    { name: "Security & Trust", path: "/security-and-trust" },
    { name: "Careers", path: "/careers" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50
      bg-[#05070d]/90 backdrop-blur-xl
      border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 h-20
        flex items-center justify-between">

        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="shrink-0"
          aria-label="Synovo home"
        >
          <img
            src="/logo.svg"
            alt="Synovo"
            className="h-auto w-32 sm:w-36"
          />
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {links.map((link) => (
            link.name === "Products" ? (
              <div key={link.name} className="relative">
                <button
                  onClick={() => setProductsOpen(!productsOpen)}
                  className="flex items-center gap-1 text-sm text-gray-300 hover:text-blue-400"
                  aria-expanded={productsOpen}
                  aria-controls="desktop-products-menu"
                >
                  Products <ChevronDown size={14} />
                </button>
                {productsOpen && (
                  <div id="desktop-products-menu" className="absolute left-1/2 top-8 w-64 -translate-x-1/2 rounded-2xl border border-white/10 bg-[#0c101b] p-3 shadow-2xl">
                    {[
                      ["SYNOVO AI Firewall", "/ai-firewall"],
                      ["SYNOVO BlastRadius", "/blast-radius"],
                      ["SYNOVO AI", "/synovo-ai"],
                      ["SYNOVO Offline AI", "/offline-ai"]
                    ].map(([name, path]) => (
                      <Link key={path} to={path} onClick={() => setProductsOpen(false)} className="block rounded-xl px-4 py-3 text-sm text-gray-300 hover:bg-white/5 hover:text-blue-400">
                        {name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm transition-colors ${isActive ? "text-blue-400" : "text-gray-300 hover:text-blue-400"}`
                }
              >
                {link.name}
              </NavLink>
            )
          ))}
        </div>

        <Link
          to="/early-access"
          className="hidden lg:flex items-center gap-2
            bg-blue-600 hover:bg-blue-500
            px-5 py-3 rounded-lg text-sm font-semibold"
        >
          Request Early Access <ArrowUpRight size={16} />
        </Link>

        <button
          className="lg:hidden rounded-lg p-2 text-gray-200 hover:bg-white/10"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#090d17] px-6 py-6 flex flex-col gap-5"
        >

          {links.map((link) => (
            link.name === "Products" ? (
              <div key={link.name}>
                <button
                  onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                  className="flex w-full items-center justify-between text-left text-gray-300"
                  aria-expanded={mobileProductsOpen}
                  aria-controls="mobile-products-menu"
                >
                  Products <ChevronDown size={16} />
                </button>
                {mobileProductsOpen && (
                  <div id="mobile-products-menu" className="mt-3 ml-3 flex flex-col gap-3 border-l border-white/10 pl-4">
                    {[
                      ["SYNOVO AI Firewall", "/ai-firewall"],
                      ["SYNOVO BlastRadius", "/blast-radius"],
                      ["SYNOVO AI", "/synovo-ai"],
                      ["SYNOVO Offline AI", "/offline-ai"]
                    ].map(([name, path]) => (
                      <Link key={path} to={path} onClick={() => setOpen(false)} className="text-sm text-gray-400 hover:text-blue-400">
                        {name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  isActive ? "text-blue-400" : "text-gray-300 hover:text-blue-400"
                }
              >
                {link.name}
              </NavLink>
            )
          ))}

          <Link
            to="/early-access"
            onClick={() => setOpen(false)}
            className="bg-blue-600 p-3 rounded-lg text-center"
          >
            Request Early Access
          </Link>
        </div>
      )}
    </nav>
  );
}