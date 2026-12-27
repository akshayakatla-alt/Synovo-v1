import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Code2,
  BrainCircuit,
  ShieldCheck,
  Palette,
  Upload,
  ArrowRight
} from "lucide-react";
import { apiRequest } from "../api";

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [jobsError, setJobsError] = useState("");
  const [resume, setResume] = useState(null);
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All");
  const [expandedJob, setExpandedJob] = useState(null);

  const roleIcons = [Code2, BrainCircuit, ShieldCheck, Code2, Palette, Briefcase];
  const roles = jobs.map((role, index) => ({
    ...role,
    icon: roleIcons[index % roleIcons.length]
  }));
  const departments = ["All", ...new Set(roles.map((role) => role.department))];
  const filteredRoles = roles.filter((role) =>
    (department === "All" || role.department === department) &&
    role.title.toLowerCase().includes(query.toLowerCase())
  );

  const inputStyle =
    "w-full bg-[#080c16] border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-blue-500 text-white";

  useEffect(() => {
    let active = true;
    apiRequest("/jobs")
      .then((result) => {
        if (active) setJobs(result.jobs || []);
      })
      .catch((error) => {
        if (active) setJobsError(error.message || "Could not load opportunities.");
      })
      .finally(() => {
        if (active) setLoadingJobs(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function applyForRole(role) {
    setSelectedJob(role);
    document.getElementById("application").scrollIntoView({
      behavior: "smooth"
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!resume) {
      setStatus({ type: "error", message: "Please select your resume." });
      return;
    }

    if (resume.size > 5 * 1024 * 1024) {
      setStatus({ type: "error", message: "Resume must be smaller than 5 MB." });
      return;
    }

    const form = e.currentTarget;
    const data = new FormData(form);
    if (!selectedJob) {
      setStatus({ type: "error", message: "Please select an open role." });
      return;
    }

    const duplicateKey = `synovo-application:${String(data.get("email")).toLowerCase()}:${selectedJob.id}`;
    const existingReference = sessionStorage.getItem(duplicateKey);
    if (existingReference) {
      setStatus({
        type: "success",
        message: `This application was already submitted. Application reference: ${existingReference}`
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);
    data.set("job_id", String(selectedJob.id));
    data.set("job_title", selectedJob.title);
    data.append("resume", resume);
    try {
      const result = await apiRequest("/applications", {
        method: "POST",
        body: data
      });
      const applicationReference = result.applicationReference || result.applicationId;
      sessionStorage.setItem(duplicateKey, String(applicationReference));
      setStatus({
        type: "success",
        message: `Application submitted. Application reference: ${applicationReference}`
      });
      form.reset();
      setResume(null);
      setSelectedJob(null);
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Application could not be submitted."
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="pt-20">

      <section className="py-28 px-6 text-center bg-[radial-gradient(ellipse_at_top,#14245c_0%,#05070d_70%)]">

        <Briefcase
          size={50}
          className="mx-auto text-blue-400 mb-6"
        />

        <p className="text-blue-400 uppercase tracking-widest mb-5">
          Careers at Synovo
        </p>

        <h1 className="text-5xl md:text-7xl font-bold">
          Don't Just Find a Job.
          <br />
          <span className="text-blue-400">
            Build the Future.
          </span>
        </h1>

        <p className="text-gray-400 text-xl mt-8 max-w-3xl mx-auto">
          Join a community of ambitious thinkers,
          developers and innovators working towards
          the next generation of technology.
        </p>

        <a
          href="#opportunities"
          className="inline-flex items-center gap-3 bg-blue-600 px-8 py-4 rounded-xl mt-10"
        >
          Explore Opportunities
          <ArrowRight size={20} />
        </a>

      </section>

      <section
        id="opportunities"
        className="max-w-7xl mx-auto px-6 py-24 scroll-mt-20"
      >

        <h2 className="text-4xl font-bold text-center mb-5">
          Career Opportunities
        </h2>

        <p className="text-gray-400 text-center mb-16">
          Explore potential roles across our technology
          and business teams.
        </p>

        <div className="mb-10 flex flex-col gap-4 sm:flex-row">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search opportunities"
            aria-label="Search opportunities"
            className={inputStyle}
          />
          <select
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
            aria-label="Filter by department"
            className={inputStyle}
          >
            {departments.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredRoles.map((role) => {
            const Icon = role.icon;

            return (
              <motion.div
                key={role.title}
                whileHover={{ y: -6 }}
                className="bg-[#0c101b] border border-white/10 rounded-2xl p-7"
              >

                <Icon
                  size={38}
                  className="text-blue-400 mb-6"
                />

                <p className="text-blue-400 text-sm">
                  {role.department}
                </p>

                <h3 className="text-2xl font-bold mt-3 mb-5">
                  {role.title}
                </h3>

                <span className="text-gray-400 text-sm">
                  {role.type} · {role.mode}
                </span>

                <p className="mt-5 text-sm leading-relaxed text-gray-400">
                  {role.description}
                </p>

                {expandedJob === role.id && (
                  <div className="mt-5 rounded-xl bg-white/5 p-4">
                    <p className="text-sm font-semibold">Required skills</p>
                    <ul className="mt-3 space-y-2 text-sm text-gray-400">
                      {(role.requirements || []).map((requirement) => (
                        <li key={requirement}>• {requirement}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setExpandedJob(expandedJob === role.id ? null : role.id)}
                  className="mt-5 w-full rounded-xl border border-white/10 py-3 text-sm text-gray-300 hover:bg-white/5"
                  aria-expanded={expandedJob === role.id}
                >
                  {expandedJob === role.id ? "Hide Details" : "View Details"}
                </button>

                <button
                  onClick={() => applyForRole(role)}
                  className="block w-full mt-7 bg-blue-600 hover:bg-blue-500 py-3 rounded-xl"
                >
                  Apply Now
                </button>

              </motion.div>
            );
          })}

          {loadingJobs && (
            <p className="col-span-full rounded-2xl border border-white/10 p-8 text-center text-gray-400">
              Loading opportunities...
            </p>
          )}

          {!loadingJobs && !jobsError && jobs.length === 0 && (
            <p className="col-span-full rounded-2xl border border-white/10 p-8 text-center text-gray-400">
              No open opportunities are currently available.
            </p>
          )}

          {!loadingJobs && !jobsError && jobs.length > 0 && filteredRoles.length === 0 && (
            <p className="col-span-full rounded-2xl border border-white/10 p-8 text-center text-gray-400">
              No matching opportunities. Try another search or department.
            </p>
          )}

          {jobsError && (
            <p role="alert" className="col-span-full rounded-2xl border border-red-500/20 p-8 text-center text-red-400">
              {jobsError}
            </p>
          )}

        </div>

      </section>

      <section
        id="application"
        className="py-24 px-6 bg-[#080c16] scroll-mt-20"
      >

        <div className="max-w-4xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-5">
            Join Synovo
          </h2>

          <p className="text-gray-400 text-center mb-12">
            Tell us about yourself and your skills.
          </p>

          <form
            onSubmit={handleSubmit}
            className="bg-[#0c101b] border border-white/10 rounded-3xl p-6 md:p-10"
          >

            <div className="grid md:grid-cols-2 gap-6">

              <input
                className={inputStyle}
                name="full_name"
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
                name="phone"
                type="tel"
                placeholder="Phone Number"
                aria-label="Phone Number"
                required
              />

              <input
                className={inputStyle}
                name="organization"
                placeholder="University / Organization"
                aria-label="University or Organization"
                required
              />

              <input
                className={inputStyle}
                name="degree"
                placeholder="Degree"
                aria-label="Degree"
                required
              />

              <input
                className={inputStyle}
                name="graduation_year"
                type="number"
                min="1950"
                max="2100"
                placeholder="Graduation Year"
                aria-label="Graduation Year"
                required
              />

              <select
                className={inputStyle}
                name="job_id"
                value={selectedJob?.id || ""}
                onChange={(event) => {
                  const job = jobs.find((item) => String(item.id) === event.target.value);
                  setSelectedJob(job || null);
                }}
                aria-label="Select Role"
                required
              >

                <option value="">Select Role</option>

                {roles.map((role) => (
                  <option
                    key={role.id}
                    value={role.id}
                  >
                    {role.title}
                  </option>
                ))}

              </select>

              <select
                className={inputStyle}
                name="availability"
                aria-label="Availability"
                required
                defaultValue=""
              >
                <option value="">Availability</option>
                <option>Immediately</option>
                <option>Within 1 Month</option>
                <option>Within 3 Months</option>
                <option>Flexible</option>
              </select>

              <select
                className={inputStyle}
                name="experience"
                aria-label="Experience"
                required
                defaultValue=""
              >

                <option value="">Experience</option>
                <option>Student / Fresher</option>
                <option>Less than 1 Year</option>
                <option>1–3 Years</option>
                <option>3+ Years</option>

              </select>

              <input
                className={inputStyle}
                name="linkedin"
                type="url"
                placeholder="LinkedIn Profile URL"
                aria-label="LinkedIn Profile URL"
              />

              <input
                className={inputStyle}
                name="portfolio"
                type="url"
                placeholder="GitHub / Portfolio URL"
                aria-label="GitHub or Portfolio URL"
              />

            </div>

            <textarea
              className={`${inputStyle} mt-6`}
              name="skills"
              rows={4}
              placeholder="Technical Skills"
              aria-label="Technical Skills"
              required
            />

            <textarea
              className={`${inputStyle} mt-6`}
              name="cover_letter"
              rows={5}
              placeholder="Why do you want to join Synovo?"
              aria-label="Why do you want to join Synovo?"
              required
            />

            <div className="border-2 border-dashed border-blue-500/30 rounded-2xl p-8 mt-6 text-center">

              <Upload
                size={40}
                className="mx-auto text-blue-400 mb-4"
              />

              <p className="mb-2">
                Select Your Resume
              </p>

              <p className="text-gray-400 text-sm mb-5">
                PDF or DOCX — Maximum 5 MB
              </p>

              <input
                type="file"
                accept=".pdf,.docx"
                aria-label="Resume"
                onChange={(e) =>
                  setResume(e.target.files[0] || null)
                }
                required
              />

            </div>

            <label className="mt-6 flex gap-3 text-sm text-gray-400">
              <input
                type="checkbox"
                name="privacy_consent"
                value="true"
                required
              />
              I consent to Synovo processing my application details and resume for recruitment.
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-60 py-4 rounded-xl mt-6 font-semibold"
            >
              {submitting ? "Submitting..." : "Submit Application"}
            </button>

            {status && (
              <p
                role="status"
                className={`${status.type === "error" ? "text-red-400" : "text-emerald-400"} mt-5 text-center`}
              >
                {status.message}
              </p>
            )}

          </form>

        </div>

      </section>

    </main>
  );
}