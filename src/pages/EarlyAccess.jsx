import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { apiRequest } from "../api";
import { PageHero, SectionHeading } from "../components/Enterprise";

export default function EarlyAccess() {
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [consent, setConsent] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (!consent) {
      setStatus({ type: "error", message: "Please confirm privacy consent." });
      return;
    }
    const form = event.currentTarget;
    const data = new FormData(form);
    setSubmitting(true);
    setStatus(null);
    try {
      const result = await apiRequest("/early-access", {
        method: "POST",
        body: {
          full_name: data.get("full_name"),
          work_email: data.get("work_email"),
          company_name: data.get("company_name"),
          job_role: data.get("job_role"),
          company_size: data.get("company_size"),
          ai_security_requirements: data.get("ai_security_requirements"),
          message: data.get("message"),
          privacy_consent: true
        }
      });
      setStatus({ type: "success", message: `Request submitted. Reference: ${result.id}` });
      form.reset();
      setConsent(false);
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Request could not be submitted." });
    } finally {
      setSubmitting(false);
    }
  }

  const input = "w-full rounded-xl border border-white/10 bg-[#080c16] px-4 py-4 text-white outline-none focus:border-blue-500";

  return (
    <main className="pt-20">
      <PageHero eyebrow="Early access" title="Request SYNOVO early access." description="Share your organization's AI security requirements for future product discovery. This form stores requests in SYNOVO's secure SQLite backend; it does not activate an AI security service." status="Product under development" />
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <ShieldCheck size={42} className="text-blue-400" />
            <h2 className="mt-6 text-3xl font-bold">What happens next</h2>
            <p className="mt-5 leading-8 text-gray-400">Your request is stored for authenticated administrative review. No automatic response, product access or service availability is guaranteed.</p>
            <ul className="mt-8 space-y-4 text-sm text-gray-300">
              {["Secure SQLite storage", "CSRF-protected submission", "Rate-limited requests", "Authenticated admin management"].map((item) => <li key={item}>• {item}</li>)}
            </ul>
          </div>
          <form onSubmit={submit} className="rounded-3xl border border-white/10 bg-[#0c101b] p-6 md:p-10">
            <SectionHeading eyebrow="Request form" title="Tell us about your requirements." />
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <input className={input} name="full_name" required placeholder="Full name" />
              <input className={input} name="work_email" type="email" required placeholder="Work email" />
              <input className={input} name="company_name" required placeholder="Company name" />
              <input className={input} name="job_role" required placeholder="Job role" />
              <select className={input} name="company_size" required defaultValue="">
                <option value="" disabled>Company size</option>
                <option>1-50</option><option>51-200</option><option>201-500</option><option>501-1000</option><option>1001-5000</option><option>5001+</option>
              </select>
              <select className={input} name="ai_security_requirements" required defaultValue="">
                <option value="" disabled>Primary AI security requirement</option>
                <option>Prompt and data protection</option><option>AI agent permissions</option><option>Runtime policy enforcement</option><option>Monitoring and audit</option><option>Self-hosted deployment</option><option>Other</option>
              </select>
              <textarea className={`${input} md:col-span-2`} name="message" rows={5} placeholder="Message (optional)" />
            </div>
            <label className="mt-6 flex gap-3 text-sm leading-6 text-gray-400">
              <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} required />
              I consent to SYNOVO storing this information to review my early access request.
            </label>
            <button disabled={submitting} className="mt-7 w-full rounded-xl bg-blue-600 py-4 font-semibold disabled:opacity-60">{submitting ? "Submitting..." : "Submit Early Access Request"}</button>
            {status && <p role={status.type === "error" ? "alert" : "status"} className={`mt-5 text-center ${status.type === "error" ? "text-red-400" : "text-cyan-300"}`}>{status.message}</p>}
          </form>
        </div>
      </section>
    </main>
  );
}
