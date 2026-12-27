import { useEffect, useState } from "react";
import { useParams, Link, Navigate, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Calendar,
  Mail,
  Settings,
  LogOut,
  Inbox
} from "lucide-react";
import { apiDownload, apiRequest } from "../api";

const pages = {
  login: "Admin Login",
  dashboard: "Dashboard",
  applications: "Applications",
  jobs: "Job Management",
  interviews: "Interview Scheduling",
  enquiries: "Client Enquiries",
  earlyAccess: "Early Access",
  settings: "Settings"
};

const applicationStatusOptions = {
  new: ["screening", "rejected", "withdrawn"],
  screening: ["interview", "offer", "rejected", "withdrawn"],
  interview: ["offer", "rejected", "withdrawn"],
  offer: ["rejected", "withdrawn"],
  rejected: [],
  withdrawn: []
};
const applicationStatusLabels = {
  new: "New",
  screening: "Shortlisted",
  interview: "Interview",
  offer: "Selected",
  rejected: "Rejected",
  withdrawn: "Withdrawn"
};
const interviewStatuses = ["scheduled", "completed", "cancelled", "no_show"];
const requestStatuses = ["new", "in_progress", "closed"];

export default function AdminPreview() {
  const { section = "dashboard" } = useParams();
  const navigate = useNavigate();
  const [authenticated, setAuthenticated] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dashboard, setDashboard] = useState(null);
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [editingJob, setEditingJob] = useState(null);
  const [jobSaving, setJobSaving] = useState(false);
  const [jobMessage, setJobMessage] = useState("");
  const [interviews, setInterviews] = useState([]);
  const [interviewSaving, setInterviewSaving] = useState(false);
  const [interviewMessage, setInterviewMessage] = useState("");
  const [enquiries, setEnquiries] = useState({ contacts: [], partnerships: [] });
  const [earlyAccess, setEarlyAccess] = useState([]);
  const [settingsData, setSettingsData] = useState(null);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsMessage, setSettingsMessage] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest("/admin/auth/me")
      .then((result) => {
        if (active) {
          setAdmin(result.admin);
          setAuthenticated(true);
        }
      })
      .catch(() => {
        if (active) setAuthenticated(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!authenticated || section === "login") return;
    let active = true;

    const load = async () => {
      setLoading(true);
      setError("");
      try {
        if (section === "dashboard") {
          setDashboard(await apiRequest("/admin/dashboard"));
        } else if (section === "applications") {
          const result = await apiRequest("/admin/applications");
          if (active) setApplications(result.items || []);
        } else if (section === "jobs") {
          const result = await apiRequest("/admin/jobs");
          if (active) setJobs(result.jobs || []);
        } else if (section === "interviews") {
          const result = await apiRequest("/admin/interviews");
          if (active) setInterviews(result.interviews || []);
        } else if (section === "enquiries") {
          const [contacts, partnerships] = await Promise.all([
            apiRequest("/admin/contacts"),
            apiRequest("/admin/partnerships")
          ]);
          if (active) {
            setEnquiries({
              contacts: contacts.items || [],
              partnerships: partnerships.items || []
            });
          }
        } else if (section === "early-access") {
          const result = await apiRequest("/admin/early-access");
          if (active) setEarlyAccess(result.items || []);
        } else if (section === "settings") {
          setSettingsData(await apiRequest("/admin/settings"));
        }
      } catch (requestError) {
        if (active) setError(requestError.message || "Could not load live data.");
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [authenticated, section]);

  async function login(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setLoggingIn(true);
    setLoginError("");
    try {
      const result = await apiRequest("/admin/auth/login", {
        method: "POST",
        body: { email: data.get("email"), password: data.get("password") }
      });
      setAdmin(result.admin);
      setAuthenticated(true);
      navigate("/admin/dashboard", { replace: true });
    } catch (requestError) {
      setLoginError(requestError.message || "Login failed.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function logout() {
    try {
      await apiRequest("/admin/auth/logout", { method: "POST", body: {} });
      setAuthenticated(false);
      setAdmin(null);
    } catch (requestError) {
      setError(requestError.message || "Logout failed.");
    }

  }

  async function saveSettings(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      full_name: data.get("full_name")
    };
    if (data.get("new_password")) {
      payload.current_password = data.get("current_password");
      payload.new_password = data.get("new_password");
    }
    setSettingsSaving(true);
    setSettingsMessage("");
    try {
      await apiRequest("/admin/settings", {
        method: "PATCH",
        body: payload
      });
      setSettingsMessage("Admin settings updated.");
      form.reset();
      setSettingsData(await apiRequest("/admin/settings"));
    } catch (requestError) {
      setSettingsMessage(requestError.message || "Could not update settings.");
    } finally {
      setSettingsSaving(false);
    }
  }

  async function updateApplication(id, status) {
    try {
      await apiRequest(`/admin/applications/${id}/status`, {
        method: "PATCH",
        body: { status }
      });
      setApplications((items) => items.map((item) =>
        item.id === id ? { ...item, status } : item
      ));
    } catch (requestError) {
      setError(requestError.message || "Could not update the application.");
    }

  }

  async function downloadResume(id, fullName) {
    try {
      await apiDownload(`/admin/applications/${id}/resume`, `${fullName}-resume`);
    } catch (requestError) {
      setError(requestError.message || "Could not download the resume.");
    }
  }

  async function toggleJob(id, patch) {
    try {
      await apiRequest(`/admin/jobs/${id}`, {
        method: "PATCH",
        body: patch
      });
      setJobs((items) => items.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ));
    } catch (requestError) {
      setError(requestError.message || "Could not update the job.");
    }
  }

  async function saveJob(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const requirements = String(data.get("requirements") || "")
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean);
    const payload = {
      title: data.get("title"),
      slug: data.get("slug"),
      department: data.get("department"),
      type: data.get("type"),
      mode: data.get("mode"),
      description: data.get("description"),
      requirements,
      status: data.get("status"),
      accepting_applications: data.get("accepting_applications") === "true"
    };
    setJobSaving(true);
    setJobMessage("");
    try {
      if (editingJob) {
        await apiRequest(`/admin/jobs/${editingJob.id}`, {
          method: "PATCH",
          body: payload
        });
        setJobs((items) => items.map((item) =>
          item.id === editingJob.id ? { ...item, ...payload } : item
        ));
        setJobMessage("Job updated.");
      } else {
        const result = await apiRequest("/admin/jobs", {
          method: "POST",
          body: payload
        });
        setJobs((items) => [{ ...payload, id: result.id }, ...items]);
        setJobMessage("Job created.");
      }
      form.reset();
      setEditingJob(null);
    } catch (requestError) {
      setJobMessage(requestError.message || "Could not save the job.");
    } finally {
      setJobSaving(false);
    }
  }

  async function updateInterview(id, status) {
    try {
      await apiRequest(`/admin/interviews/${id}`, {
        method: "PATCH",
        body: { status }
      });
      setInterviews((items) => items.map((item) =>
        item.id === id ? { ...item, status } : item
      ));
    } catch (requestError) {
      setError(requestError.message || "Could not update the interview.");
    }
  }

  async function createInterview(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const localDate = data.get("scheduled_at");
    setInterviewSaving(true);
    setInterviewMessage("");
    try {
      const result = await apiRequest("/admin/interviews", {
        method: "POST",
        body: {
          application_id: Number(data.get("application_id")),
          scheduled_at: new Date(localDate).toISOString(),
          timezone: data.get("timezone") || "Asia/Kolkata",
          duration_minutes: Number(data.get("duration_minutes")) || 45,
          mode: data.get("mode"),
          location_or_link: data.get("location_or_link"),
          interviewer: data.get("interviewer"),
          notes: data.get("notes")
        }
      });
      setInterviewMessage(`Interview scheduled (ID ${result.id}).`);
      form.reset();
      const refreshed = await apiRequest("/admin/interviews");
      setInterviews(refreshed.interviews || []);
    } catch (requestError) {
      setInterviewMessage(requestError.message || "Could not schedule the interview.");
    } finally {
      setInterviewSaving(false);
    }
  }

  async function updateRequest(endpoint, id, status, kind) {
    await apiRequest(`${endpoint}/${id}/status`, {
      method: "PATCH",
      body: { status }
    });
    setEnquiries((current) => ({
      ...current,
      [kind]: current[kind].map((item) =>
        item.id === id ? { ...item, status } : item
      )
    }));
  }

  async function updateEarlyAccess(id, status) {
    try {
      await apiRequest(`/admin/early-access/${id}/status`, {
        method: "PATCH",
        body: { status }
      });
      setEarlyAccess((items) => items.map((item) =>
        item.id === id ? { ...item, status } : item
      ));
    } catch (requestError) {
      setError(requestError.message || "Could not update the early access request.");
    }
  }

  if (authenticated === null) {
    return <main className="min-h-screen pt-20 grid place-items-center text-gray-400">Checking admin session...</main>;
  }

  if (authenticated && section === "login") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  if (!authenticated) {
    return (
      <main className="min-h-screen pt-20 grid place-items-center px-6">
        <form onSubmit={login} className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0c101b] p-8">
          <h1 className="text-3xl font-bold">Synovo Admin</h1>
          <p className="mt-3 text-sm text-gray-400">Sign in with configured backend credentials.</p>
          <input name="email" type="email" required placeholder="Admin email" className="mt-8 w-full rounded-xl border border-white/10 bg-[#080c16] px-4 py-4" />
          <input name="password" type="password" required minLength={8} placeholder="Password" className="mt-4 w-full rounded-xl border border-white/10 bg-[#080c16] px-4 py-4" />
          <button disabled={loggingIn} className="mt-6 w-full rounded-xl bg-blue-600 py-4 disabled:opacity-60">
            {loggingIn ? "Signing in..." : "Sign In"}
          </button>
          {loginError && <p role="alert" className="mt-4 text-center text-red-400">{loginError}</p>}
        </form>
      </main>
    );
  }

  const nav = [
    ["dashboard", LayoutDashboard],
    ["applications", Users],
    ["jobs", Briefcase],
    ["interviews", Calendar],
    ["enquiries", Mail],
    ["early-access", Inbox],
    ["settings", Settings]
  ];

  return (
    <main className="min-h-screen pt-20">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex items-center justify-between rounded-2xl border border-white/10 bg-[#0c101b] p-4">
          <span className="text-sm text-gray-400">Signed in as {admin?.email}</span>
          <button onClick={logout} className="flex items-center gap-2 text-sm text-gray-300 hover:text-white">
            <LogOut size={16} /> Logout
          </button>
        </div>
        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          <aside className="rounded-2xl border border-white/10 bg-[#0c101b] p-4">
            {nav.map(([key, Icon]) => (
              <Link key={key} to={`/admin/${key}`} className={`flex items-center gap-3 rounded-xl px-4 py-3 ${section === key ? "bg-blue-600" : "text-gray-400 hover:bg-white/5"}`}>
                <Icon size={18} /> {pages[key]}
              </Link>
            ))}
          </aside>
          <section>
            <h1 className="text-4xl font-bold">{pages[section] || "Admin Preview"}</h1>
            {error && <p role="alert" className="mt-5 text-red-400">{error}</p>}
            {loading && <p className="mt-8 text-gray-400">Loading live data...</p>}

            {!loading && section === "dashboard" && dashboard && (
              <>
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    ["Total applications", dashboard.totals?.applications],
                    ["Active jobs", dashboard.totals?.activeJobs],
                    ["Client enquiries", dashboard.totals?.enquiries],
                    ["Scheduled interviews", dashboard.totals?.interviews],
                    ["Early access requests", dashboard.totals?.earlyAccess]
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-[#0c101b] p-6">
                      <p className="text-sm text-gray-400">{label}</p>
                      <p className="mt-3 text-3xl font-bold">{value ?? 0}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 rounded-2xl border border-white/10 bg-[#0c101b] p-6">
                  <h2 className="text-xl font-bold">Application statuses</h2>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {(dashboard.applicationStatuses || []).map((item) => (
                      <span key={item.status} className="rounded-lg bg-white/5 px-4 py-2 text-sm">
                        {item.status}: {item.count}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}

            {!loading && section === "applications" && (
              <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-[#0c101b]">
                <table className="w-full text-left text-sm">
                  <thead><tr className="border-b border-white/10 text-gray-400"><th className="p-4">Applicant</th><th>Role</th><th>Status</th><th>Resume</th><th>Submitted</th></tr></thead>
                  <tbody>{applications.map((item) => (
                    <tr key={item.id} className="border-b border-white/5">
                      <td className="p-4"><p>{item.full_name}</p><p className="text-xs text-gray-500">{item.email}</p></td>
                      <td>{item.job_title}</td>
                      <td><select value={item.status} onChange={(event) => updateApplication(item.id, event.target.value)} className="rounded-lg border border-white/10 bg-[#080c16] p-2">
                        <option value={item.status}>{applicationStatusLabels[item.status] || item.status}</option>
                        {(applicationStatusOptions[item.status] || []).map((status) =>
                          <option key={status} value={status}>{applicationStatusLabels[status] || status}</option>
                        )}
                      </select></td>
                      <td><button onClick={() => downloadResume(item.id, item.full_name)} className="rounded-lg border border-white/10 px-3 py-2 text-sm hover:bg-white/5">Download</button></td>
                      <td className="text-gray-400">{new Date(item.created_at).toLocaleString()}</td>
                    </tr>
                  ))}</tbody>
                </table>
                {!applications.length && <p className="p-8 text-center text-gray-500">No applications.</p>}
              </div>
            )}

            {!loading && section === "jobs" && (
              <div className="mt-8 space-y-6">
                <form key={editingJob?.id || "new"} onSubmit={saveJob} className="grid gap-4 rounded-2xl border border-white/10 bg-[#0c101b] p-6 md:grid-cols-2">
                  <h2 className="text-xl font-bold md:col-span-2">{editingJob ? "Edit job listing" : "Add job listing"}</h2>
                  <input name="title" defaultValue={editingJob?.title || ""} required placeholder="Job title" className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3" />
                  <input name="slug" defaultValue={editingJob?.slug || ""} required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" placeholder="job-slug" className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3" />
                  <input name="department" defaultValue={editingJob?.department || ""} required placeholder="Department" className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3" />
                  <input name="type" defaultValue={editingJob?.type || "Full-time"} required placeholder="Employment type" className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3" />
                  <input name="mode" defaultValue={editingJob?.mode || "Remote"} required placeholder="Work mode" className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3" />
                  <select name="status" defaultValue={editingJob?.status || "inactive"} className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3">
                    <option value="inactive">Closed</option><option value="active">Active</option>
                  </select>
                  <textarea name="description" defaultValue={editingJob?.description || ""} required rows={4} placeholder="Description" className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3 md:col-span-2" />
                  <textarea name="requirements" defaultValue={(editingJob?.requirements || []).join("\n")} required rows={4} placeholder="Requirements, one per line" className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3 md:col-span-2" />
                  <label className="flex items-center gap-3 text-sm text-gray-300">
                    <input type="checkbox" name="accepting_applications" value="true" defaultChecked={editingJob ? Boolean(editingJob.accepting_applications) : false} />
                    Accept applications
                  </label>
                  <div className="flex gap-3">
                    <button disabled={jobSaving} className="rounded-xl bg-blue-600 px-5 py-3 disabled:opacity-60">{jobSaving ? "Saving..." : editingJob ? "Save changes" : "Create job"}</button>
                    {editingJob && <button type="button" onClick={() => setEditingJob(null)} className="rounded-xl border border-white/10 px-5 py-3">Cancel</button>}
                  </div>
                  {jobMessage && <p role="status" className="text-sm text-blue-300 md:col-span-2">{jobMessage}</p>}
                </form>
                <div className="grid gap-4">
                  {jobs.map((job) => (
                    <div key={job.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0c101b] p-5">
                      <div><h2 className="font-bold">{job.title}</h2><p className="text-sm text-gray-400">{job.department} · {job.type} · {job.mode}</p></div>
                      <div className="flex flex-wrap items-center gap-3">
                        <select value={job.status} onChange={(event) => toggleJob(job.id, { status: event.target.value })} className="rounded-lg border border-white/10 bg-[#080c16] p-2">
                          <option value="active">active</option><option value="inactive">inactive</option>
                        </select>
                        <label className="flex items-center gap-2 text-sm text-gray-300">
                          <input type="checkbox" checked={Boolean(job.accepting_applications)} onChange={(event) => toggleJob(job.id, { accepting_applications: event.target.checked })} />
                          Accepting
                        </label>
                        <button onClick={() => setEditingJob(job)} className="rounded-lg border border-white/10 px-3 py-2 text-sm">Edit</button>
                      </div>
                    </div>
                  ))}
                  {!jobs.length && <p className="rounded-2xl border border-white/10 p-8 text-center text-gray-500">No jobs.</p>}
                </div>
              </div>
            )}

            {!loading && section === "interviews" && (
              <div className="mt-8 space-y-6">
                <form onSubmit={createInterview} className="grid gap-4 rounded-2xl border border-white/10 bg-[#0c101b] p-6 md:grid-cols-2">
                  <h2 className="text-xl font-bold md:col-span-2">Schedule interview</h2>
                  <input name="application_id" required type="number" min="1" placeholder="Application ID" className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3" />
                  <input name="scheduled_at" required type="datetime-local" className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3" />
                  <input name="timezone" defaultValue="Asia/Kolkata" required placeholder="Time zone" className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3" />
                  <input name="duration_minutes" type="number" min="15" max="480" defaultValue="45" required className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3" />
                  <select name="mode" required defaultValue="video" className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3">
                    <option value="video">Video</option><option value="phone">Phone</option><option value="in_person">In person</option>
                  </select>
                  <input name="location_or_link" placeholder="Meeting link or location" className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3" />
                  <input name="interviewer" placeholder="Interviewer" className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3" />
                  <textarea name="notes" rows={3} placeholder="Instructions" className="rounded-xl border border-white/10 bg-[#080c16] px-4 py-3 md:col-span-2" />
                  <button disabled={interviewSaving} className="rounded-xl bg-blue-600 px-5 py-3 disabled:opacity-60">{interviewSaving ? "Scheduling..." : "Schedule interview"}</button>
                  {interviewMessage && <p role="status" className="text-sm text-blue-300">{interviewMessage}</p>}
                </form>
                <div className="grid gap-4">
                  {interviews.map((item) => (
                    <div key={item.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0c101b] p-5">
                      <div><h2 className="font-bold">{item.full_name}</h2><p className="text-sm text-gray-400">{item.job_title} · {new Date(item.scheduled_at).toLocaleString()}</p></div>
                      <select value={item.status} onChange={(event) => updateInterview(item.id, event.target.value)} className="rounded-lg border border-white/10 bg-[#080c16] p-2">
                        {interviewStatuses.map((status) => <option key={status}>{status}</option>)}
                      </select>
                    </div>
                  ))}
                  {!interviews.length && <p className="rounded-2xl border border-white/10 p-8 text-center text-gray-500">No interviews.</p>}
                </div>
              </div>
            )}

            {!loading && section === "enquiries" && (
              <div className="mt-8 space-y-8">
                {[
                  ["contacts", "Contact enquiries", "/admin/contacts"],
                  ["partnerships", "Partnership requests", "/admin/partnerships"]
                ].map(([kind, label, endpoint]) => (
                  <div key={kind}>
                    <h2 className="mb-4 text-xl font-bold">{label}</h2>
                    <div className="grid gap-4">
                      {enquiries[kind].map((item) => (
                        <div key={item.id} className="rounded-2xl border border-white/10 bg-[#0c101b] p-5">
                          <div className="flex justify-between gap-4">
                            <div><p className="font-bold">{item.name}</p><p className="text-sm text-gray-400">{item.email} · {item.organization || "No organization"}</p></div>
                            <select value={item.status} onChange={(event) => updateRequest(endpoint, item.id, event.target.value, kind)} className="rounded-lg border border-white/10 bg-[#080c16] p-2">
                              {requestStatuses.map((status) => <option key={status}>{status}</option>)}
                            </select>
                          </div>
                          <p className="mt-4 text-sm text-gray-300">{item.message || item.use_case}</p>
                        </div>
                      ))}
                      {!enquiries[kind].length && <p className="rounded-2xl border border-white/10 p-6 text-gray-500">No {label.toLowerCase()}.</p>}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && section === "early-access" && (
              <div className="mt-8 grid gap-4">
                {earlyAccess.map((item) => (
                  <article key={item.id} className="rounded-2xl border border-white/10 bg-[#0c101b] p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h2 className="font-bold">{item.full_name}</h2>
                        <p className="text-sm text-gray-400">{item.work_email} · {item.company_name} · {item.job_role}</p>
                        <p className="mt-2 text-xs uppercase tracking-wider text-blue-300">{item.company_size}</p>
                      </div>
                      <select value={item.status} onChange={(event) => updateEarlyAccess(item.id, event.target.value)} className="rounded-lg border border-white/10 bg-[#080c16] p-2">
                        {requestStatuses.map((status) => <option key={status}>{status}</option>)}
                      </select>
                    </div>
                    <p className="mt-5 text-sm text-gray-300"><span className="font-semibold text-white">Requirements:</span> {item.ai_security_requirements}</p>
                    {item.message && <p className="mt-3 text-sm text-gray-400">{item.message}</p>}
                    <p className="mt-4 text-xs text-gray-500">{new Date(item.created_at).toLocaleString()}</p>
                  </article>
                ))}
                {!earlyAccess.length && <p className="rounded-2xl border border-white/10 p-8 text-center text-gray-500">No early access requests.</p>}
              </div>
            )}

            {!loading && section === "settings" && (
              settingsData && (
                <div className="mt-8 grid gap-6">
                  <form onSubmit={saveSettings} className="grid gap-4 rounded-2xl border border-white/10 bg-[#0c101b] p-6 md:grid-cols-2">
                    <h2 className="text-xl font-bold md:col-span-2">Administrator account</h2>
                    <label className="text-sm text-gray-400">
                      Email
                      <input value={settingsData.admin.email} readOnly className="mt-2 w-full rounded-xl border border-white/10 bg-[#080c16] px-4 py-3 text-gray-400" />
                    </label>
                    <label className="text-sm text-gray-400">
                      Full name
                      <input name="full_name" defaultValue={settingsData.admin.full_name || ""} required minLength={2} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080c16] px-4 py-3 text-white" />
                    </label>
                    <label className="text-sm text-gray-400">
                      Current password
                      <input name="current_password" type="password" minLength={8} autoComplete="current-password" className="mt-2 w-full rounded-xl border border-white/10 bg-[#080c16] px-4 py-3 text-white" />
                    </label>
                    <label className="text-sm text-gray-400">
                      New password
                      <input name="new_password" type="password" minLength={8} autoComplete="new-password" className="mt-2 w-full rounded-xl border border-white/10 bg-[#080c16] px-4 py-3 text-white" />
                    </label>
                    <button disabled={settingsSaving} className="rounded-xl bg-blue-600 px-5 py-3 disabled:opacity-60 md:col-span-2">
                      {settingsSaving ? "Saving..." : "Save settings"}
                    </button>
                    {settingsMessage && <p role="status" className="text-sm text-blue-300 md:col-span-2">{settingsMessage}</p>}
                  </form>
                  <div className="rounded-2xl border border-white/10 bg-[#0c101b] p-6">
                    <h2 className="text-xl font-bold">Integration status</h2>
                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      <p className="rounded-xl bg-white/5 p-4 text-sm text-gray-300">Email: {settingsData.integrations.emailEnabled ? "Enabled" : "Disabled"}</p>
                      <p className="rounded-xl bg-white/5 p-4 text-sm text-gray-300">AI: {settingsData.integrations.aiEnabled ? "Enabled" : "Disabled"}</p>
                      <p className="rounded-xl bg-white/5 p-4 text-sm text-gray-300">AI provider: {settingsData.integrations.aiProvider || "none"}</p>
                    </div>
                    <p className="mt-4 text-xs text-gray-500">Credentials remain server-side and are never returned to this page.</p>
                  </div>
                </div>
              )
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
