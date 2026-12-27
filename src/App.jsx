import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

// Components

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import PageMeta from "./components/PageMeta";

// Company Pages

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Team = lazy(() => import("./pages/Team"));
const Products = lazy(() => import("./pages/Products"));
const Solutions = lazy(() => import("./pages/Solutions"));
const Research = lazy(() => import("./pages/Research"));
const Careers = lazy(() => import("./pages/Careers"));
const Contact = lazy(() => import("./pages/Contact"));
const AIChat = lazy(() => import("./pages/AIChat"));
const AdminPreview = lazy(() => import("./pages/AdminPreview"));
const Legal = lazy(() => import("./pages/Legal"));
const EarlyAccess = lazy(() => import("./pages/EarlyAccess"));
const AIFirewall = lazy(() => import("./pages/AIFirewall"));
const OfflineAI = lazy(() => import("./pages/OfflineAI"));
const Developers = lazy(() => import("./pages/Developers"));
const SecurityTrust = lazy(() => import("./pages/SecurityTrust"));

// Product Pages

const SynovoAI = lazy(() => import("./pages/SynovoAI"));
const BlastRadius = lazy(() => import("./pages/BlastRadius"));

// Page Not Found

function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center pt-20 px-6">

      <div className="text-center">

        <h1 className="text-8xl font-bold text-blue-400">

          404

        </h1>

        <h2 className="text-4xl font-bold mt-6">

          Page Not Found

        </h2>

        <p className="text-gray-400 mt-5 mb-8">

          The page you are looking for does not exist.

        </p>

        <Link
          to="/"
          className="inline-block bg-blue-600 px-8 py-4 rounded-xl"
        >

          Return to Homepage

        </Link>

      </div>

    </main>
  );
}

// Main Application

export default function App() {
  return (
    <BrowserRouter>

      <PageMeta />
      <ScrollToTop />

      <a
        href="#main-content"
        className="fixed left-4 top-3 z-[60] -translate-y-20 rounded-lg bg-blue-600 px-4 py-2 text-white focus:translate-y-0"
      >
        Skip to content
      </a>

      <Navbar />

      <div id="main-content" tabIndex="-1">
        <Suspense fallback={<main className="min-h-screen pt-20 grid place-items-center text-gray-400">Loading SYNOVO...</main>}>
          <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/team" element={<Team />} />

        <Route path="/products" element={<Products />} />

        <Route path="/solutions" element={<Solutions />} />

        <Route path="/research" element={<Research />} />

        <Route path="/careers" element={<Careers />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/synovo-ai" element={<SynovoAI />} />

        <Route path="/blast-radius" element={<BlastRadius />} />
        <Route path="/ai-firewall" element={<AIFirewall />} />
        <Route path="/offline-ai" element={<OfflineAI />} />
        <Route path="/developers" element={<Developers />} />
        <Route path="/security-and-trust" element={<SecurityTrust />} />

        <Route path="/ai/chat" element={<AIChat />} />
        <Route path="/early-access" element={<EarlyAccess />} />
        <Route path="/privacy" element={<Legal />} />
        <Route path="/terms" element={<Legal />} />
        <Route path="/candidate-privacy" element={<Legal />} />

        <Route path="/admin/:section" element={<AdminPreview />} />

        <Route path="*" element={<NotFound />} />

          </Routes>
        </Suspense>
      </div>

      <Footer />

    </BrowserRouter>
  );
}