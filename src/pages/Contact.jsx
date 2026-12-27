import { useState } from "react";
import {
  Mail,
  Globe2,
  MessageSquare,
  Handshake,
  Building2,
  Send
} from "lucide-react";
import { apiRequest } from "../api";

export default function Contact() {
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [consent, setConsent] = useState(false);
  const [partnershipStatus, setPartnershipStatus] = useState(null);
  const [partnershipSubmitting, setPartnershipSubmitting] = useState(false);
  const [partnershipConsent, setPartnershipConsent] = useState(false);

  const inputStyle =
    "w-full bg-[#080c16] border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-blue-500 text-white";

  async function handleSubmit(e) {
    e.preventDefault();

    if (!consent) {
      setStatus({ type: "error", message: "Please confirm that you have read the privacy notice." });
      return;
    }

    const form = e.currentTarget;
    const data = new FormData(form);
    setSubmitting(true);
    setStatus(null);
    try {
      const result = await apiRequest("/contact", {
        method: "POST",
        body: {
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          organization: data.get("organization"),
          enquiry_type: data.get("enquiry_type"),
          subject: data.get("subject"),
          project_requirements: data.get("project_requirements"),
          budget: data.get("budget"),
          timeline: data.get("timeline"),
          message: data.get("message"),
          consent: true
        }
      });
      setStatus({
        type: "success",
        message: `Enquiry submitted. Reference: ${result.id}`
      });
      form.reset();
      setConsent(false);
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Enquiry could not be submitted."
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handlePartnershipSubmit(e) {
    e.preventDefault();
    if (!partnershipConsent) {
      setPartnershipStatus({
        type: "error",
        message: "Please confirm that you have read the privacy notice."
      });
      return;
    }

    const form = e.currentTarget;
    const data = new FormData(form);
    setPartnershipSubmitting(true);
    setPartnershipStatus(null);
    try {
      const result = await apiRequest("/partnerships", {
        method: "POST",
        body: {
          name: data.get("name"),
          email: data.get("email"),
          organization: data.get("organization"),
          partnership_type: data.get("partnership_type"),
          message: data.get("message"),
          consent: true,
          ...(data.get("phone") ? { phone: data.get("phone") } : {})
        }
      });
      setPartnershipStatus({
        type: "success",
        message: `Partnership request submitted. Reference: ${result.id}`
      });
      form.reset();
      setPartnershipConsent(false);
    } catch (error) {
      setPartnershipStatus({
        type: "error",
        message: error.message || "Partnership request could not be submitted."
      });
    } finally {
      setPartnershipSubmitting(false);
    }
  }

  return (
    <main className="pt-20">

      <section className="py-28 px-6 text-center bg-[radial-gradient(ellipse_at_top,#14245c_0%,#05070d_70%)]">

        <MessageSquare
          size={50}
          className="mx-auto text-blue-400 mb-6"
        />

        <p className="text-blue-400 uppercase tracking-widest mb-5">
          Contact Synovo
        </p>

        <h1 className="text-5xl md:text-7xl font-bold">
          Great Ideas Begin
          <br />
          <span className="text-blue-400">
            With a Conversation.
          </span>
        </h1>

        <p className="text-gray-400 text-xl mt-7 max-w-3xl mx-auto">
          Whether you are a business, investor,
          developer or potential partner,
          we would love to hear from you.
        </p>

      </section>

      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12">

        <div>

          <h2 className="text-4xl font-bold mb-6">
            Let's Connect
          </h2>

          <p className="text-gray-400 leading-relaxed mb-10">
            Connect with Synovo to discuss technology,
            business opportunities, collaborations
            and innovative projects.
          </p>

          {[
            {
              icon: Building2,
              title: "Business Enquiries",
              text: "Software development and technology solutions."
            },
            {
              icon: Handshake,
              title: "Partnerships",
              text: "Strategic collaborations and growth opportunities."
            },
            {
              icon: Mail,
              title: "General Enquiries",
              text: "Questions, feedback and company information."
            },
            {
              icon: Globe2,
              title: "Our Location",
              text: "India — Building technology for the world."
            }
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex gap-5 bg-[#0c101b] border border-white/10 rounded-2xl p-6 mb-5"
              >

                <Icon
                  size={30}
                  className="text-blue-400 shrink-0"
                />

                <div>

                  <h3 className="text-xl font-bold mb-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-400">
                    {item.text}
                  </p>

                </div>

              </div>
            );
          })}

        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[#0c101b] border border-white/10 rounded-3xl p-6 md:p-10"
        >

          <h2 className="text-3xl font-bold mb-8">
            Send Us a Message
          </h2>

          <div className="space-y-6">

            <input
              className={inputStyle}
              name="name"
              placeholder="Full Name"
              aria-label="Full Name"
              required
            />

            <input
              className={inputStyle}
              name="email"
              type="email"
              placeholder="Email Address"
              aria-label="Email Address"
              required
            />

            <input
              className={inputStyle}
              name="organization"
              placeholder="Company / Organization"
              aria-label="Company or Organization"
            />

            <input
              className={inputStyle}
              name="phone"
              type="tel"
              placeholder="Phone Number"
              aria-label="Phone Number"
            />

            <select
              className={inputStyle}
              name="enquiry_type"
              aria-label="Enquiry Type"
              defaultValue=""
              required
            >

              <option value="">Select Enquiry Type</option>
              <option>Software Development</option>
              <option>AI Solutions</option>
              <option>Cybersecurity</option>
              <option>Business Partnership</option>
              <option>Investment</option>
              <option>Career Opportunities</option>
              <option>General Enquiry</option>

            </select>

            <input
              className={inputStyle}
              name="subject"
              placeholder="Subject"
              aria-label="Subject"
              required
            />

            <textarea
              className={inputStyle}
              name="project_requirements"
              rows={4}
              placeholder="Project requirements"
              aria-label="Project Requirements"
            />

            <div className="grid gap-6 md:grid-cols-2">
              <input
                className={inputStyle}
                name="budget"
                placeholder="Estimated Budget (optional)"
                aria-label="Estimated Budget"
              />
              <input
                className={inputStyle}
                name="timeline"
                placeholder="Expected Timeline (optional)"
                aria-label="Expected Timeline"
              />
            </div>

            <textarea
              className={inputStyle}
              name="message"
              rows={6}
              placeholder="Tell us about your requirements..."
              aria-label="Message"
              required
            />

            <label className="flex gap-3 text-sm text-gray-400">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
                required
              />
              I consent to my details being used to respond to this enquiry.
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-60 py-4 rounded-xl flex justify-center items-center gap-3 font-semibold"
            >
              {submitting ? "Sending..." : "Send Message"} <Send size={18} />
            </button>

            {status && (
              <p
                role="status"
                className={`${status.type === "error" ? "text-red-400" : "text-emerald-400"} text-center`}
              >
                {status.message}
              </p>
            )}

          </div>

        </form>

      </section>

      <section className="border-t border-white/10 bg-[#080c16] px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <Handshake size={42} className="mx-auto mb-5 text-blue-400" />
            <h2 className="text-4xl font-bold">Partnership Enquiry</h2>
            <p className="mt-4 text-gray-400">
              Tell us about your organization and proposed collaboration.
            </p>
          </div>
          <form
            onSubmit={handlePartnershipSubmit}
            className="rounded-3xl border border-white/10 bg-[#0c101b] p-6 md:p-10"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <input name="name" required placeholder="Contact Name" aria-label="Contact Name" className={inputStyle} />
              <input name="email" required type="email" placeholder="Email Address" aria-label="Email Address" className={inputStyle} />
              <input name="organization" required placeholder="Organization" aria-label="Organization" className={inputStyle} />
              <input name="phone" type="tel" placeholder="Phone Number" aria-label="Phone Number" className={inputStyle} />
              <select name="partnership_type" required defaultValue="" aria-label="Partnership Type" className={inputStyle}>
                <option value="">Select Partnership Type</option>
                <option>Strategic Partnership</option>
                <option>Technology Partnership</option>
                <option>Research Collaboration</option>
                <option>Investment</option>
                <option>Other</option>
              </select>
            </div>
            <textarea name="message" required rows={6} placeholder="Describe your partnership proposal..." aria-label="Partnership Proposal" className={`${inputStyle} mt-6`} />
            <label className="mt-6 flex gap-3 text-sm text-gray-400">
              <input
                type="checkbox"
                checked={partnershipConsent}
                onChange={(event) => setPartnershipConsent(event.target.checked)}
                required
              />
              I consent to Synovo using these details to respond to this partnership enquiry.
            </label>
            <button
              type="submit"
              disabled={partnershipSubmitting}
              className="mt-6 w-full rounded-xl bg-blue-600 py-4 font-semibold hover:bg-blue-500 disabled:opacity-60"
            >
              {partnershipSubmitting ? "Sending..." : "Submit Partnership Request"}
            </button>
            {partnershipStatus && (
              <p
                role="status"
                className={`${partnershipStatus.type === "error" ? "text-red-400" : "text-emerald-400"} mt-5 text-center`}
              >
                {partnershipStatus.message}
              </p>
            )}
          </form>
        </div>
      </section>

    </main>
  );
}