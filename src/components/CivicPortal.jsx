import { useEffect, useMemo, useState } from "react";
import {
  Activity, AlertCircle, ArrowLeft, ArrowRight, ArrowUpRight, Bell, Check, CheckCircle2,
  ChevronDown, ClipboardList, Clock3, FileImage, Filter, Gauge, Home, ImagePlus, Info,
  LayoutDashboard, LifeBuoy, LogOut, MapPin, MessageSquareText, Plus, Search, Send,
  ShieldCheck, Sparkles, Trash2, UploadCloud, Users, X,
} from "lucide-react";
import {
  ISSUE_CATEGORIES, STATUSES, SEVERITIES, hashDemoPassword, loadCivicData,
  makeStatusMessage, nextComplaintId, readPortalSession, saveCivicData,
  savePortalSession, suggestComplaintDetails, unreadNotificationCount,
} from "../lib/civic-store.js";
import "../portal.css";
import ThemeToggle from "./ThemeToggle.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

function formatDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(value));
}

function shortDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short" }).format(new Date(value));
}

function slug(value) {
  return String(value || "").toLowerCase().replace(/\s+/g, "-");
}

function StatusBadge({ status }) {
  return <span className={"cp-status cp-status-" + slug(status)}><i />{status}</span>;
}

function SeverityBadge({ severity }) {
  return <span className={"cp-severity cp-severity-" + slug(severity)}>{severity}</span>;
}

function BrandMark() {
  return <span className="cp-brand-mark"><Activity size={17} /></span>;
}

function Field({ label, children, hint }) {
  return <label className="cp-field"><span>{label}</span>{children}{hint ? <small>{hint}</small> : null}</label>;
}

function EmptyState({ icon: Icon = ClipboardList, title, copy, action }) {
  return <div className="cp-empty"><span><Icon size={24} /></span><h3>{title}</h3><p>{copy}</p>{action}</div>;
}

function Metric({ label, value, detail, icon: Icon, accent = "violet" }) {
  return (
    <div className="cp-metric">
      <div className="cp-metric-top"><span>{label}</span><i className={"cp-metric-icon cp-accent-" + accent}><Icon size={15} /></i></div>
      <strong>{value}</strong><small>{detail}</small>
    </div>
  );
}

function PortalAuth({ mode, navigate, onLogin, onSignup, onDemoAdmin, onDemoCitizen, theme, onToggleTheme }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const isSignup = mode === "signup";
  const isAdmin = mode === "admin";

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (isSignup && password !== confirm) return setError("Passwords do not match.");
    if (password.length < 6) return setError("Use a password with at least 6 characters.");
    setBusy(true);
    try {
      const result = isSignup
        ? await onSignup({ name: name.trim(), email: email.trim().toLowerCase(), password })
        : await onLogin({ email: email.trim().toLowerCase(), password, role: isAdmin ? "admin" : "citizen" });
      if (!result.ok) setError(result.error || "Unable to continue.");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="cp-auth-wrap">
      <ThemeToggle className="cp-auth-theme-toggle" theme={theme} onToggle={onToggleTheme} />
      <div className="cp-auth-glow" />
      <button className="cp-back-home" onClick={() => navigate("/")}><ArrowLeft size={15} /> Back to Civic / Signal</button>
      <div className="cp-auth-card">
        <div className="cp-auth-brand"><BrandMark /><span>CIVIC<span>/</span>SIGNAL</span></div>
        <div className="cp-auth-eyebrow">{isAdmin ? "MUNICIPAL ACCESS" : "CITIZEN WORKSPACE"}</div>
        <h1>{isSignup ? "Create your account." : isAdmin ? "Admin sign in." : "Welcome back."}</h1>
        <p>{isSignup ? "One account to report issues and follow every update." : isAdmin ? "Access the civic operations workspace." : "Sign in to manage your reports and notifications."}</p>
        <form onSubmit={submit} className="cp-form">
          {isSignup ? <Field label="Full name"><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" required /></Field> : null}
          <Field label="Email address"><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" required /></Field>
          <Field label="Password"><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={isSignup ? "new-password" : "current-password"} placeholder="At least 6 characters" required minLength={6} /></Field>
          {isSignup ? <Field label="Confirm password"><input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" placeholder="Enter password again" required minLength={6} /></Field> : null}
          {error ? <div className="cp-form-error"><AlertCircle size={14} />{error}</div> : null}
          <button className="cp-primary-button cp-full-button" type="submit" disabled={busy}>{busy ? "Please wait…" : isSignup ? "Create account" : "Sign in"} <ArrowUpRight size={15} /></button>
        </form>
        {!isAdmin ? (
          <div className="cp-auth-switch">{isSignup ? "Already have an account?" : "New to Civic / Signal?"} <button onClick={() => navigate(isSignup ? "/portal/login" : "/portal/signup")}>{isSignup ? "Sign in" : "Create account"}</button></div>
        ) : null}
        <div className="cp-demo-divider"><span />TRY THE DEMO<span /></div>
        <div className="cp-demo-options">
          <button className="cp-demo-option" type="button" onClick={onDemoCitizen}>
            <span className="cp-demo-option-icon cp-demo-citizen-icon"><Users size={16} /></span>
            <span><b>Citizen demo</b><small>Submit and track reports</small></span>
            <ArrowUpRight size={14} />
          </button>
          <button className="cp-demo-option" type="button" onClick={onDemoAdmin}>
            <span className="cp-demo-option-icon cp-demo-admin-icon"><ShieldCheck size={16} /></span>
            <span><b>Admin demo</b><small>Review and update complaints</small></span>
            <ArrowUpRight size={14} />
          </button>
        </div>
        <div className="cp-auth-foot"><Info size={13} /> Local prototype access only. Authentication is not production-secure.</div>
      </div>
    </div>
  );
}

function PortalSidebar({ session, page, navigate, onLogout, unread }) {
  const adminItems = [
    { key: "admin", label: "Overview", icon: LayoutDashboard, path: "/portal/admin" },
    { key: "queue", label: "Complaint queue", icon: ClipboardList, path: "/portal/admin/queue" },
    { key: "analytics", label: "Analytics", icon: Activity, path: "/portal/admin/analytics" },
  ];
  const citizenItems = [
    { key: "citizen", label: "Overview", icon: Home, path: "/portal/citizen" },
    { key: "report", label: "New complaint", icon: Plus, path: "/portal/report" },
    { key: "my-reports", label: "My complaints", icon: ClipboardList, path: "/portal/my-complaints" },
    { key: "track", label: "Track a report", icon: Search, path: "/portal/track" },
    { key: "notifications", label: "Notifications", icon: Bell, path: "/portal/notifications", count: unread },
  ];
  const items = session.role === "admin" ? adminItems : citizenItems;
  const active = page === "admin-detail" ? "queue" : page;

  return (
    <aside className="cp-sidebar">
      <button className="cp-sidebar-brand" onClick={() => navigate(session.role === "admin" ? "/portal/admin" : "/portal/citizen")}><BrandMark /><span>CIVIC<span>/</span>SIGNAL</span></button>
      <div className="cp-sidebar-label">{session.role === "admin" ? "OPERATIONS" : "YOUR CITY SPACE"}</div>
      <nav className="cp-side-nav">
        {items.map(({ key, label, icon: Icon, path, count }) => (
          <button key={key} className={active === key ? "cp-side-link active" : "cp-side-link"} onClick={() => navigate(path)}>
            <Icon size={16} /><span>{label}</span>{count > 0 ? <b>{count}</b> : null}
          </button>
        ))}
      </nav>
      <div className="cp-sidebar-bottom">
        <div className="cp-demo-label"><span /> LOCAL DEMO</div>
        <div className="cp-user-mini"><span className="cp-avatar">{(session.name || "C").slice(0, 1).toUpperCase()}</span><button className="cp-icon-button cp-signout" onClick={onLogout} aria-label="Sign out"><LogOut size={15} /></button><span><b>{session.name}</b><small>{session.role === "admin" ? "Municipal officer" : "Citizen account"}</small></span></div>
        <button className="cp-logout" onClick={onLogout}><LogOut size={15} /> Sign out</button>
      </div>
    </aside>
  );
}

function PortalTopbar({ session, title, unread, navigate, onLogout, theme, onToggleTheme }) {
  return (
    <div className="cp-topbar">
      <div><span className="cp-topbar-overline">{session.role === "admin" ? "MUNICIPAL WORKSPACE" : "CITIZEN WORKSPACE"}</span><strong>{title}</strong></div>
      <div className="cp-topbar-actions">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        {session.role === "citizen" ? <button className="cp-icon-button cp-notification-trigger" onClick={() => navigate("/portal/notifications")} aria-label="Notifications"><Bell size={16} />{unread > 0 ? <i>{unread}</i> : null}</button> : null}
        <span className="cp-topbar-role">{session.role === "admin" ? "ADMIN" : "CITIZEN"}</span>
        <span className="cp-avatar">{(session.name || "C").slice(0, 1).toUpperCase()}</span>
      </div>
    </div>
  );
}

function ReportCard({ report, onOpen }) {
  return (
    <button className="cp-report-card" onClick={() => onOpen(report.id)}>
      <span className={"cp-report-icon tone-" + slug(report.category)}><MapPin size={17} /></span>
      <span className="cp-report-main">
        <b>{report.category}</b>
        <small>{report.id} · {report.location}</small>
        <small>{shortDate(report.createdAt)}</small>
      </span>
      <span className="cp-report-meta"><SeverityBadge severity={report.severity} /><StatusBadge status={report.status} /></span>
      <ArrowUpRight className="cp-report-arrow" size={15} />
    </button>
  );
}

function StatusDonut({ reports }) {
  const counts = STATUSES.map((status) => reports.filter((report) => report.status === status).length);
  const total = counts.reduce((sum, value) => sum + value, 0) || 1;
  let offset = 0;
  const colors = ["#efb94f", "#8e78ff", "#22c99b", "#f16b62"];
  const stops = counts.map((count, index) => {
    const start = offset;
    offset += (count / total) * 100;
    return colors[index] + " " + start + "% " + offset + "%";
  }).join(", ");
  return <div className="cp-donut" style={{ background: "conic-gradient(" + stops + ")" }}><div><b>{reports.length}</b><span>REPORTS</span></div></div>;
}

function CategoryChart({ reports }) {
  const data = ISSUE_CATEGORIES.map((category) => ({ category, count: reports.filter((report) => report.category === category).length }))
    .sort((a, b) => b.count - a.count);
  const max = Math.max(1, ...data.map((item) => item.count));
  return (
    <div className="cp-category-chart">
      {data.slice(0, 6).map((item, index) => (
        <div className="cp-category-row" key={item.category}>
          <span>{item.category.replace(" / ", " · ")}</span>
          <div><i style={{ width: ((item.count / max) * 100) + "%", "--bar-hue": [16, 44, 160, 260, 190, 220][index] + "deg" }} /></div>
          <b>{item.count}</b>
        </div>
      ))}
    </div>
  );
}

function CitizenOverview({ reports, notifications, session, navigate, openReport }) {
  const mine = reports.filter((report) => report.userEmail === session.email).sort((a,b) => new Date(b.createdAt)-new Date(a.createdAt));
  const pending = mine.filter((r) => r.status === "Pending").length;
  const active = mine.filter((r) => r.status === "In Progress").length;
  const resolved = mine.filter((r) => r.status === "Resolved").length;
  return (
    <div className="cp-page-stack">
      <div className="cp-welcome-row"><div><div className="cp-eyebrow">YOUR NEIGHBOURHOOD, CLOSER</div><h1>Good to see you, {session.name.split(" ")[0]}.</h1><p>Keep your reports moving and your neighbourhood heard.</p></div><button className="cp-primary-button" onClick={() => navigate("/portal/report")}><Plus size={16} /> Report an issue</button></div>
      <div className="cp-metrics-grid">
        <Metric label="My reports" value={mine.length} detail="All submissions" icon={ClipboardList} />
        <Metric label="Pending" value={pending} detail="Awaiting review" icon={Clock3} accent="amber" />
        <Metric label="In progress" value={active} detail="Being worked on" icon={Activity} accent="blue" />
        <Metric label="Resolved" value={resolved} detail="Closed reports" icon={CheckCircle2} accent="green" />
      </div>
      <div className="cp-content-grid">
        <section className="cp-panel cp-reports-panel"><div className="cp-panel-heading"><div><span className="cp-eyebrow">YOUR ACTIVITY</span><h2>Recent complaints</h2></div><button className="cp-text-button" onClick={() => navigate("/portal/my-complaints")}>View all <ArrowRight size={14} /></button></div>
          {mine.length ? <div className="cp-report-list">{mine.slice(0,4).map((report) => <ReportCard key={report.id} report={report} onOpen={openReport} />)}</div> : <EmptyState title="Nothing reported yet" copy="Start with a photo and a nearby landmark. You can follow every update here." action={<button className="cp-primary-button" onClick={() => navigate("/portal/report")}>Create your first report <ArrowUpRight size={14} /></button>} />}
        </section>
        <section className="cp-panel cp-side-panel"><div className="cp-panel-heading"><div><span className="cp-eyebrow">STAY INFORMED</span><h2>Latest updates</h2></div><Bell size={17} /></div>
          {notifications.length ? notifications.slice(0,3).map((item) => <div className="cp-mini-notice" key={item.id}><StatusBadge status={item.status} /><p>{item.message}</p><small>{formatDate(item.createdAt)}</small></div>) : <div className="cp-notice-empty"><Bell size={21} /><p>Updates from the city teams will appear here.</p></div>}
          <div className="cp-side-tip"><ShieldCheck size={17} /><span><b>Keep your reference ID.</b><small>It helps you quickly find a report whenever you need it.</small></span></div>
        </section>
      </div>
    </div>
  );
}

function imageToCompactDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) return reject(new Error("Choose an image file."));
    if (file.size > 5 * 1024 * 1024) return reject(new Error("Image must be smaller than 5 MB."));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read this image."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("This image could not be opened."));
      image.onload = () => {
        const scale = Math.min(1, 1200 / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        if (!context) return reject(new Error("Image processing is not available in this browser."));
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function ReportForm({ session, reports, setData, navigate }) {
  const [category, setCategory] = useState("");
  const [severity, setSeverity] = useState("Medium");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [imageData, setImageData] = useState("");
  const [imageName, setImageName] = useState("");
  const [suggested, setSuggested] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [createdId, setCreatedId] = useState("");

  async function handleImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    try {
      const data = await imageToCompactDataUrl(file);
      setImageData(data);
      setImageName(file.name);
    } catch (issue) {
      setError(issue.message);
    }
  }

  function applySuggestion() {
    const result = suggestComplaintDetails(description, location);
    setCategory(result.category);
    setSeverity(result.severity);
    setSuggested(true);
  }

  function submit(event) {
    event.preventDefault();
    setError("");
    if (!location.trim()) return setError("Add the nearest road, area or landmark.");
    if (!imageData) return setError("Attach a photo of the civic issue.");
    if (!category) return setError("Choose a category or use the suggestion.");
    if (description.trim().length < 12) return setError("Add a little more detail (at least 12 characters).");
    setBusy(true);
    const now = new Date().toISOString();
    const id = nextComplaintId(reports);
    const report = {
      id, userEmail: session.email, citizenName: session.name, category, severity,
      location: location.trim(), description: description.trim(), imageData, status: "Pending",
      rejectionReason: "", createdAt: now, updatedAt: now,
      history: [{ status: "Pending", note: "Your report was received and added to the municipal review queue.", at: now }],
    };
    setData((previous) => ({ ...previous, complaints: [report, ...previous.complaints] }));
    setCreatedId(id);
    setBusy(false);
  }

  if (createdId) return (
    <div className="cp-success-wrap"><div className="cp-success-card"><span className="cp-success-icon"><CheckCircle2 size={29} /></span><div className="cp-eyebrow">REPORT RECEIVED</div><h1>Your voice is on record.</h1><p>Your complaint has been added to the review queue. Keep this reference ID to follow its progress.</p><div className="cp-reference-number">{createdId}</div><div className="cp-success-actions"><button className="cp-primary-button" onClick={() => navigate("/portal/complaint/" + createdId)}>View report <ArrowUpRight size={14} /></button><button className="cp-secondary-button" onClick={() => navigate("/portal/my-complaints")}>My complaints</button></div></div></div>
  );

  return (
    <div className="cp-page-stack cp-form-page">
      <div className="cp-page-heading"><div><div className="cp-eyebrow">CITIZEN REPORTING</div><h1>Report a city issue.</h1><p>Share a photo, tell us where it is, and describe what needs attention.</p></div></div>
      <form className="cp-panel cp-report-form" onSubmit={submit}>
        <div className="cp-form-grid">
          <div className="cp-upload-column">
            <Field label="Issue photo">
              <label className="cp-upload-zone">
                {imageData ? <img src={imageData} alt="Selected issue" /> : <span className="cp-upload-placeholder"><UploadCloud size={27} /><b>Drop a photo here</b><small>JPG, PNG or WEBP · up to 5 MB</small></span>}
                <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImage} />
              </label>
              {imageName ? <div className="cp-upload-file"><FileImage size={14} />{imageName}<button type="button" onClick={() => { setImageData(""); setImageName(""); }}>Remove</button></div> : null}
            </Field>
            <div className="cp-ai-note"><Sparkles size={16} /><span><b>Quick category suggestion</b><small>Uses the text you provide. It does not call an external AI service.</small></span></div>
          </div>
          <div className="cp-form-fields">
            <Field label="Nearest location"><input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Street, area or landmark" required /></Field>
            <Field label="What is the issue?"><textarea value={description} onChange={(e) => { setDescription(e.target.value); setSuggested(false); }} placeholder="Describe what happened and how it affects the area…" rows={5} required minLength={12} /></Field>
            <button className="cp-suggest-button" type="button" onClick={applySuggestion}><Sparkles size={14} /> Suggest category & severity</button>
            <div className="cp-two-fields">
              <Field label="Category"><select value={category} onChange={(e) => { setCategory(e.target.value); setSuggested(false); }} required><option value="">Select category</option>{ISSUE_CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select></Field>
              <Field label="Severity"><select value={severity} onChange={(e) => setSeverity(e.target.value)}>{SEVERITIES.map((item) => <option key={item}>{item}</option>)}</select></Field>
            </div>
            {suggested ? <div className="cp-suggestion-result"><Check size={13} /> Suggested values applied. Please review them before submitting.</div> : null}
          </div>
        </div>
        {error ? <div className="cp-form-error"><AlertCircle size={14} />{error}</div> : null}
        <div className="cp-form-footer"><span><ShieldCheck size={14} /> Your report is visible to the municipal demo workspace.</span><button className="cp-primary-button" type="submit" disabled={busy}>{busy ? "Submitting…" : "Submit complaint"} <ArrowUpRight size={15} /></button></div>
      </form>
    </div>
  );
}

function ComplaintTable({ reports, onOpen, admin = false, onQuickStatus }) {
  if (!reports.length) return <EmptyState title="No complaints found" copy="Try changing the filters or create a new report." />;
  return (
    <div className="cp-table-wrap">
      <table className="cp-table">
        <thead><tr><th>Reference</th><th>Issue</th>{admin ? <th>Citizen</th> : null}<th>Location</th><th>Severity</th><th>Status</th><th>Reported</th><th /></tr></thead>
        <tbody>{reports.map((report) => (
          <tr key={report.id}>
            <td><button className="cp-table-id" onClick={() => onOpen(report.id)}>{report.id}</button></td>
            <td><b>{report.category}</b><small>{report.description.slice(0, 68)}{report.description.length > 68 ? "…" : ""}</small></td>
            {admin ? <td><b>{report.citizenName}</b><small>{report.userEmail}</small></td> : null}
            <td>{report.location}</td><td><SeverityBadge severity={report.severity} /></td>
            <td>{admin && onQuickStatus ? <select className="cp-inline-status" value={report.status} onChange={(e) => onQuickStatus(report, e.target.value)}>{STATUSES.map((status) => <option key={status}>{status}</option>)}</select> : <StatusBadge status={report.status} />}</td>
            <td>{shortDate(report.createdAt)}</td><td><button className="cp-icon-button" onClick={() => onOpen(report.id)} aria-label="Open complaint"><ArrowUpRight size={14} /></button></td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

function FilterBar({ query, setQuery, status, setStatus, category, setCategory, severity, setSeverity, admin = false }) {
  return (
    <div className="cp-filterbar">
      <label className="cp-search-field"><Search size={15} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by ID, category or location…" /></label>
      <select value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      <select value={category} onChange={(e) => setCategory(e.target.value)}><option value="">All categories</option>{ISSUE_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
      <select value={severity} onChange={(e) => setSeverity(e.target.value)}><option value="">All severity</option>{SEVERITIES.map((s) => <option key={s}>{s}</option>)}</select>
    </div>
  );
}

function ComplaintListPage({ reports, session, navigate, admin = false, onQuickStatus }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [severity, setSeverity] = useState("");
  const filtered = reports.filter((report) => (
    (admin || report.userEmail === session.email) &&
    (!status || report.status === status) &&
    (!category || report.category === category) &&
    (!severity || report.severity === severity) &&
    (!query || [report.id, report.category, report.location, report.description, report.citizenName].join(" ").toLowerCase().includes(query.toLowerCase()))
  )).sort((a,b) => new Date(b.createdAt)-new Date(a.createdAt));

  return (
    <div className="cp-page-stack">
      <div className="cp-welcome-row"><div><div className="cp-eyebrow">{admin ? "MUNICIPAL OPERATIONS" : "YOUR SUBMISSIONS"}</div><h1>{admin ? "Complaint queue." : "My complaints."}</h1><p>{filtered.length} matching report{filtered.length === 1 ? "" : "s"}.</p></div>{!admin ? <button className="cp-primary-button" onClick={() => navigate("/portal/report")}><Plus size={15} /> New report</button> : null}</div>
      <section className="cp-panel"><FilterBar {...{ query, setQuery, status, setStatus, category, setCategory, severity, setSeverity }} admin={admin} /><ComplaintTable reports={filtered} admin={admin} onOpen={(id) => navigate((admin ? "/portal/admin/report/" : "/portal/complaint/") + id)} onQuickStatus={onQuickStatus} /></section>
    </div>
  );
}

function TrackPage({ reports, session, navigate, openReport }) {
  const [id, setId] = useState("");
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");
  const result = reports.find((item) => item.id.toLowerCase() === id.trim().toLowerCase());
  const owned = result && (result.userEmail === session.email || session.role === "admin");
  function submit(event) {
    event.preventDefault();
    setSearched(true);
    setError(!id.trim() ? "Enter a complaint reference ID." : !result ? "No report found with that reference ID." : !owned ? "This report belongs to another citizen. You can track only your own submissions." : "");
  }
  return (
    <div className="cp-page-stack cp-narrow-page">
      <div className="cp-page-heading"><div className="cp-eyebrow">COMPLAINT TRACKING</div><h1>Find your report.</h1><p>Enter the reference ID from your submission confirmation.</p></div>
      <section className="cp-panel cp-track-panel"><form className="cp-track-form" onSubmit={submit}><label className="cp-search-field"><Search size={16} /><input value={id} onChange={(e) => { setId(e.target.value); setError(""); setSearched(false); }} placeholder="e.g. CS-2026-0248" /></label><button className="cp-primary-button">Track report <ArrowUpRight size={14} /></button></form>
        {error ? <div className="cp-form-error"><AlertCircle size={14} />{error}</div> : null}
        {searched && result && owned && <div className="cp-track-result"><div className="cp-detail-top"><span>{result.id}</span><StatusBadge status={result.status} /></div><h2>{result.category}</h2><p>{result.location}</p><div className="cp-track-meta"><SeverityBadge severity={result.severity} /><small>Submitted {formatDate(result.createdAt)}</small></div><StatusTimeline report={result} /><button className="cp-secondary-button" onClick={() => openReport(result.id)}>Open full report <ArrowRight size={14} /></button></div>}
        {!searched ? <div className="cp-track-help"><Info size={16} /><span>Find the ID on the confirmation screen or in My complaints.</span></div> : null}
      </section>
    </div>
  );
}

function StatusTimeline({ report }) {
  return (
    <div className="cp-timeline">
      {report.history.map((item, index) => <div className="cp-timeline-row" key={item.at + item.status}><span className="cp-timeline-dot"><Check size={11} /></span><div><b>{item.status}</b><p>{item.note}</p><small>{formatDate(item.at)}</small></div></div>)}
      {report.status !== "Resolved" && report.status !== "Rejected" ? <div className="cp-timeline-row cp-timeline-upcoming"><span className="cp-timeline-dot" /><div><b>{report.status === "Pending" ? "In Progress" : "Resolved"}</b><p>You'll see the next update here when the team changes the status.</p></div></div> : null}
    </div>
  );
}

function ComplaintDetail({ report, back, admin = false, onUpdate }) {
  const [status, setStatus] = useState(report.status);
  const [reason, setReason] = useState(report.rejectionReason || "");
  const [error, setError] = useState("");
  useEffect(() => { setStatus(report.status); setReason(report.rejectionReason || ""); }, [report.id, report.status, report.rejectionReason]);

  function save(event) {
    event.preventDefault();
    if (status === "Rejected" && reason.trim().length < 8) return setError("Add a clear rejection reason (at least 8 characters).");
    onUpdate(report, status, reason.trim());
  }

  return (
    <div className="cp-page-stack">
      <button className="cp-back-link" onClick={back}><ArrowLeft size={14} /> Back to {admin ? "queue" : "my complaints"}</button>
      <div className="cp-detail-heading"><div><div className="cp-eyebrow">COMPLAINT RECORD</div><h1>{report.id}</h1><p>{report.category} · {report.location}</p></div><div className="cp-detail-badges"><SeverityBadge severity={report.severity} /><StatusBadge status={report.status} /></div></div>
      <div className="cp-detail-grid">
        <section className="cp-panel cp-detail-main">
          {report.imageData ? <img className="cp-detail-image" src={report.imageData} alt="Reported civic issue" /> : <div className="cp-detail-no-image"><ImagePlus size={25} /><span>No photo attached to this sample report.</span></div>}
          <div className="cp-detail-description"><span className="cp-eyebrow">DESCRIPTION</span><p>{report.description}</p></div>
          {report.status === "Rejected" && report.rejectionReason ? <div className="cp-rejection-box"><AlertCircle size={17} /><span><b>Reason from municipal team</b><p>{report.rejectionReason}</p></span></div> : null}
          <StatusTimeline report={report} />
        </section>
        <aside className="cp-panel cp-detail-aside"><span className="cp-eyebrow">REPORT DETAILS</span><dl className="cp-detail-list"><div><dt>Category</dt><dd>{report.category}</dd></div><div><dt>Severity</dt><dd><SeverityBadge severity={report.severity} /></dd></div><div><dt>Location</dt><dd>{report.location}</dd></div><div><dt>Citizen</dt><dd>{report.citizenName}</dd></div><div><dt>Reported</dt><dd>{formatDate(report.createdAt)}</dd></div><div><dt>Last updated</dt><dd>{formatDate(report.updatedAt)}</dd></div></dl>
          {admin ? <form className="cp-admin-update" onSubmit={save}><span className="cp-eyebrow">UPDATE STATUS</span><Field label="New status"><select value={status} onChange={(e) => setStatus(e.target.value)}>{STATUSES.map((item) => <option key={item}>{item}</option>)}</select></Field>{status === "Rejected" ? <Field label="Rejection reason"><textarea rows={4} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Explain why this complaint cannot be processed…" required /></Field> : null}{error ? <div className="cp-form-error">{error}</div> : null}<button className="cp-primary-button cp-full-button">Save update <Check size={14} /></button></form> : null}
        </aside>
      </div>
    </div>
  );
}

function NotificationsPage({ notifications, markRead, navigate }) {
  return (
    <div className="cp-page-stack cp-narrow-page"><div className="cp-welcome-row"><div><div className="cp-eyebrow">STATUS UPDATES</div><h1>Notifications.</h1><p>Messages about the complaints you've submitted.</p></div><button className="cp-secondary-button" onClick={markRead}>Mark all as read <Check size={14} /></button></div>
      <section className="cp-panel cp-notifications-list">{notifications.length ? notifications.map((item) => <article className={item.read ? "cp-notification" : "cp-notification unread"} key={item.id}><span className={"cp-notification-icon cp-n-" + slug(item.status)}><Bell size={16} /></span><div><div className="cp-notification-top"><StatusBadge status={item.status} /><time>{formatDate(item.createdAt)}</time></div><p>{item.message}</p><button className="cp-text-button" onClick={() => navigate("/portal/complaint/" + item.complaintId)}>View complaint <ArrowUpRight size={13} /></button></div></article>) : <EmptyState icon={Bell} title="You're all caught up" copy="Municipal status updates will appear here." action={<button className="cp-primary-button" onClick={() => navigate("/portal/my-complaints")}>View my complaints</button>} />}</section>
    </div>
  );
}

function AdminOverview({ reports, navigate }) {
  const total = reports.length;
  const pending = reports.filter((r) => r.status === "Pending").length;
  const active = reports.filter((r) => r.status === "In Progress").length;
  const resolved = reports.filter((r) => r.status === "Resolved").length;
  const rejected = reports.filter((r) => r.status === "Rejected").length;
  const completion = total ? Math.round(resolved / total * 100) : 0;
  const high = reports.filter((r) => r.severity === "High" && r.status !== "Resolved" && r.status !== "Rejected").length;
  const recent = [...reports].sort((a,b) => new Date(b.createdAt)-new Date(a.createdAt)).slice(0,5);
  const reviewQueue = [...reports]
    .filter((report) => report.status === "Pending" || report.status === "In Progress")
    .sort((a,b) => {
      const severityRank = { High: 0, Medium: 1, Low: 2 };
      return severityRank[a.severity] - severityRank[b.severity] || new Date(a.createdAt) - new Date(b.createdAt);
    })
    .slice(0,5);
  return (
    <div className="cp-page-stack">
      <div className="cp-welcome-row"><div><div className="cp-eyebrow">CITY OPERATIONS · NAGPUR</div><h1>Operations overview.</h1><p>Review incoming issues and keep every response accountable.</p></div><button className="cp-primary-button" onClick={() => navigate("/portal/admin/queue")}><ClipboardList size={15} /> Open complaint queue</button></div>
      <div className="cp-metrics-grid">
        <Metric label="Total reports" value={total.toLocaleString("en-IN")} detail="All citizen submissions" icon={ClipboardList} />
        <Metric label="Pending review" value={pending} detail="Awaiting action" icon={Clock3} accent="amber" />
        <Metric label="In progress" value={active} detail="Assigned to city teams" icon={Activity} accent="blue" />
        <Metric label="Resolved" value={resolved} detail={completion + "% resolution rate"} icon={CheckCircle2} accent="green" />
      </div>
      <div className="cp-admin-overview-grid">
        <section className="cp-panel"><div className="cp-panel-heading"><div><span className="cp-eyebrow">REPORT MIX</span><h2>Status overview</h2></div><StatusDonut reports={reports} /></div><div className="cp-status-legend"><span><i className="legend-pending" />Pending <b>{pending}</b></span><span><i className="legend-progress" />In progress <b>{active}</b></span><span><i className="legend-resolved" />Resolved <b>{resolved}</b></span><span><i className="legend-rejected" />Rejected <b>{rejected}</b></span></div><div className="cp-high-priority"><AlertCircle size={16} /><span><b>{high} high-priority open reports</b><small>Review urgent reports first.</small></span></div></section>
        <section className="cp-panel"><div className="cp-panel-heading"><div><span className="cp-eyebrow">CATEGORY DISTRIBUTION</span><h2>What residents report</h2></div><Gauge size={17} /></div><CategoryChart reports={reports} /></section>
      </div>
      <section className="cp-panel cp-admin-review-panel">
        <div className="cp-panel-heading">
          <div><span className="cp-eyebrow">ACTION REQUIRED</span><h2>Complaints to review</h2><p className="cp-review-subtitle">{pending} pending · {active} in progress</p></div>
          <button className="cp-text-button" onClick={() => navigate("/portal/admin/queue")}>Full complaint queue <ArrowRight size={14} /></button>
        </div>
        {reviewQueue.length ? (
          <div className="cp-admin-review-list">
            {reviewQueue.map((report) => (
              <div className="cp-admin-review-row" key={report.id}>
                <span className={"cp-review-priority cp-review-" + slug(report.severity)} />
                <div className="cp-review-main">
                  <b>{report.category}</b>
                  <small>{report.id} · {report.citizenName} · {report.location}</small>
                </div>
                <div className="cp-review-meta"><SeverityBadge severity={report.severity} /><StatusBadge status={report.status} /></div>
                <button className="cp-review-open" onClick={() => navigate("/portal/admin/report/" + report.id)}>Review <ArrowUpRight size={13} /></button>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState title="All caught up" copy="There are no pending or in-progress complaints to review." />
        )}
      </section>
      <section className="cp-panel"><div className="cp-panel-heading"><div><span className="cp-eyebrow">NEWEST SUBMISSIONS</span><h2>Recent reports</h2></div><button className="cp-text-button" onClick={() => navigate("/portal/admin/queue")}>View queue <ArrowRight size={14} /></button></div><ComplaintTable reports={recent} admin onOpen={(id) => navigate("/portal/admin/report/" + id)} /></section>
    </div>
  );
}

function AdminAnalytics({ reports }) {
  const days = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(); day.setDate(day.getDate() - (6 - index));
    const key = day.toDateString();
    return { label: day.toLocaleDateString("en-IN", { weekday: "short" }), count: reports.filter((r) => new Date(r.createdAt).toDateString() === key).length };
  });
  const max = Math.max(1, ...days.map((d) => d.count));
  const avgResolution = reports.length ? Math.round(reports.filter((r) => r.status === "Resolved").length / reports.length * 100) : 0;
  return <div className="cp-page-stack"><div className="cp-page-heading"><div className="cp-eyebrow">CITY PERFORMANCE</div><h1>Analytics.</h1><p>Complaint patterns and response outcomes from the current local dataset.</p></div><div className="cp-metrics-grid"><Metric label="Total reports" value={reports.length} detail="Current dataset" icon={ClipboardList} /><Metric label="Resolution rate" value={avgResolution + "%"} detail="Resolved / total" icon={CheckCircle2} accent="green" /><Metric label="High severity" value={reports.filter((r) => r.severity === "High").length} detail="Across all statuses" icon={AlertCircle} accent="amber" /><Metric label="Open reports" value={reports.filter((r) => !["Resolved","Rejected"].includes(r.status)).length} detail="Pending or in progress" icon={Activity} accent="blue" /></div><div className="cp-content-grid"><section className="cp-panel"><div className="cp-panel-heading"><div><span className="cp-eyebrow">LAST 7 DAYS</span><h2>New submissions</h2></div></div><div className="cp-week-chart">{days.map((day) => <div key={day.label}><span>{day.count}</span><i style={{ height: (day.count / max * 100) + "%" }} /><small>{day.label}</small></div>)}</div></section><section className="cp-panel"><div className="cp-panel-heading"><div><span className="cp-eyebrow">CATEGORY DISTRIBUTION</span><h2>Issue categories</h2></div></div><CategoryChart reports={reports} /></section></div></div>;
}

function HelperWidget({ reports }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [answer, setAnswer] = useState("");
  function ask(event) {
    event.preventDefault();
    const q = message.toLowerCase();
    const pending = reports.filter((r) => r.status === "Pending").length;
    const resolved = reports.filter((r) => r.status === "Resolved").length;
    if (q.includes("track") || q.includes("status")) setAnswer("Open Track a report and enter the reference ID shown after submission. Signed-in citizens can also find every report in My complaints.");
    else if (q.includes("photo") || q.includes("image")) setAnswer("Attach a clear JPG, PNG or WEBP photo under 5 MB. Include a nearby landmark in the location field so the city team can find the issue.");
    else if (q.includes("reject")) setAnswer("When a report is rejected, the municipal team must provide a reason. You can see that reason in the report timeline and notification.");
    else if (q.includes("pending")) setAnswer("There are " + pending + " pending reports in this local demo dataset.");
    else if (q.includes("resolved")) setAnswer("There are " + resolved + " resolved reports in this local demo dataset.");
    else setAnswer("You can submit a photo report, track it by reference ID, and receive in-app status notifications. Ask about reporting, photos, tracking or rejection reasons.");
    setMessage("");
  }
  return <div className="cp-helper"><button className="cp-helper-trigger" onClick={() => setOpen(!open)}><LifeBuoy size={16} /> Civic help</button>{open ? <div className="cp-helper-panel"><div className="cp-helper-head"><span><LifeBuoy size={15} /> Civic helper</span><button onClick={() => setOpen(false)}><X size={15} /></button></div><div className="cp-helper-copy">Ask about submitting, tracking or understanding a report. Answers use the platform's built-in help guide.</div>{answer ? <div className="cp-helper-answer">{answer}</div> : null}<form onSubmit={ask}><input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="How do I track a report?" required /><button aria-label="Send question"><Send size={14} /></button></form></div> : null}</div>;
}

export default function CivicPortal({ path, navigate, theme, onToggleTheme }) {
  const [data, setData] = useState(() => loadCivicData());
  const [session, setSession] = useState(() => readPortalSession());
  const [storageError, setStorageError] = useState(false);
  const [toast, setToast] = useState("");
  const segments = path.split("/").filter(Boolean);
  const route = segments.slice(1).join("/");
  const isAdminRoute = route.startsWith("admin");
  const unread = session?.role === "citizen" ? unreadNotificationCount(data, session.email) : 0;

  useEffect(() => { setStorageError(!saveCivicData(data)); }, [data]);
  useEffect(() => { savePortalSession(session); }, [session]);
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function signIn(user) {
    setSession(user);
    navigate(user.role === "admin" ? "/portal/admin" : "/portal/citizen");
  }

  async function signup({ name, email, password }) {
    if (!name || !email) return { ok: false, error: "Enter your name and email." };
    if (data.users.some((user) => user.email === email)) return { ok: false, error: "An account with this email already exists." };
    const passwordHash = await hashDemoPassword(password);
    const user = { id: "USR-" + Date.now(), name, email, passwordHash, createdAt: new Date().toISOString() };
    setData((previous) => ({ ...previous, users: [...previous.users, user] }));
    signIn({ id: user.id, name: user.name, email: user.email, role: "citizen" });
    return { ok: true };
  }

  async function login({ email, password, role }) {
    if (role === "admin") return { ok: false, error: "Use the demo admin access button for this frontend prototype." };
    const user = data.users.find((item) => item.email === email);
    if (!user || user.passwordHash !== await hashDemoPassword(password)) return { ok: false, error: "Email or password is incorrect." };
    signIn({ id: user.id, name: user.name, email: user.email, role: "citizen" });
    return { ok: true };
  }

  function demoAdmin() {
    signIn({ id: "demo-admin", name: "Municipal Team", email: "admin@civicsignal.demo", role: "admin", demo: true });
  }

  function demoCitizen() {
    signIn({ id: "demo-citizen", name: "Demo Citizen", email: "citizen@demo.local", role: "citizen", demo: true });
  }

  function logout() {
    setSession(null);
    savePortalSession(null);
    navigate("/portal/login");
  }

  function updateComplaint(report, status, rejectionReason = "") {
    const now = new Date().toISOString();
    const note = status === "Rejected"
      ? rejectionReason
      : status === "Resolved"
        ? "The municipal team marked this issue as resolved."
        : status === "In Progress"
          ? "A municipal team has been assigned and work is in progress."
          : "The report has been returned to the pending review queue.";
    const updated = { ...report, status, rejectionReason: status === "Rejected" ? rejectionReason : "", updatedAt: now, history: [...(report.history || []), { status, note, at: now }] };
    setData((previous) => ({
      ...previous,
      complaints: previous.complaints.map((item) => item.id === report.id ? updated : item),
      notifications: status === report.status ? previous.notifications : [{
        id: "NTF-" + Date.now(), userEmail: report.userEmail, complaintId: report.id,
        status, message: makeStatusMessage(report, status, rejectionReason), read: false, createdAt: now,
      }, ...previous.notifications],
    }));
    setToast("Report " + report.id + " updated to " + status + ".");
    if (session?.role === "admin") navigate("/portal/admin/report/" + report.id);
    else navigate("/portal/complaint/" + report.id);
  }

  function openComplaint(id, admin = session?.role === "admin") {
    navigate((admin ? "/portal/admin/report/" : "/portal/complaint/") + id);
  }

  function markAllRead() {
    setData((previous) => ({ ...previous, notifications: previous.notifications.map((item) => item.userEmail === session.email ? { ...item, read: true } : item) }));
  }

  if (!session) {
    const mode = route === "signup" ? "signup" : (isAdminRoute || route === "admin/login") ? "admin" : "login";
    return <PortalAuth mode={mode} navigate={navigate} onLogin={login} onSignup={signup} onDemoAdmin={demoAdmin} onDemoCitizen={demoCitizen} theme={theme} onToggleTheme={onToggleTheme} />;
  }

  if (isAdminRoute && session.role !== "admin") {
    return <div className="cp-auth-wrap"><ThemeToggle className="cp-auth-theme-toggle" theme={theme} onToggle={onToggleTheme} /><div className="cp-auth-card"><h1>Admin access only.</h1><p>This workspace is restricted to municipal operators.</p><button className="cp-primary-button" onClick={() => navigate("/portal/citizen")}>Return to citizen workspace</button></div></div>;
  }

  const isAdmin = session.role === "admin";
  const myReports = data.complaints.filter((report) => report.userEmail === session.email);
  const myNotifications = data.notifications.filter((item) => item.userEmail === session.email).sort((a,b) => new Date(b.createdAt)-new Date(a.createdAt));
  const adminReports = [...data.complaints].sort((a,b) => {
    const rank = { High: 0, Medium: 1, Low: 2 };
    return rank[a.severity] - rank[b.severity] || new Date(b.createdAt) - new Date(a.createdAt);
  });
  const complaintId = segments[segments.length - 1];
  const detailReport = (isAdmin ? adminReports : myReports).find((report) => report.id === complaintId);

  let title = "Overview";
  let page = "citizen";
  let content;
  if (isAdmin) {
    if (route === "admin/queue") { title = "Complaint queue"; page = "queue"; content = <ComplaintListPage reports={adminReports} session={session} navigate={navigate} admin onQuickStatus={(report, status) => {
        let reason = "";
        if (status === "Rejected") {
          reason = window.prompt("Enter the reason this complaint is being rejected:") || "";
          if (reason.trim().length < 8) {
            setToast("A rejection reason of at least 8 characters is required.");
            return;
          }
        }
        updateComplaint(report, status, reason.trim());
      }} />; }
    else if (route === "admin/analytics") { title = "Analytics"; page = "analytics"; content = <AdminAnalytics reports={adminReports} />; }
    else if (route.startsWith("admin/report/")) { title = "Complaint details"; page = "admin-detail"; content = detailReport ? <ComplaintDetail report={detailReport} admin onUpdate={updateComplaint} back={() => navigate("/portal/admin/queue")} /> : <EmptyState title="Report not found" copy="This reference is not in the local complaint store." />; }
    else { title = "Operations overview"; page = "admin"; content = <AdminOverview reports={adminReports} navigate={navigate} />; }
  } else {
    if (route === "report") { title = "New complaint"; page = "report"; content = <ReportForm session={session} reports={data.complaints} setData={setData} navigate={navigate} />; }
    else if (route === "my-complaints") { title = "My complaints"; page = "my-reports"; content = <ComplaintListPage reports={myReports} session={session} navigate={navigate} />; }
    else if (route === "track") { title = "Track a report"; page = "track"; content = <TrackPage reports={data.complaints} session={session} navigate={navigate} openReport={(id) => openComplaint(id, false)} />; }
    else if (route === "notifications") { title = "Notifications"; page = "notifications"; content = <NotificationsPage notifications={myNotifications} markRead={markAllRead} navigate={navigate} />; }
    else if (route.startsWith("complaint/")) { title = "Complaint details"; page = "detail"; content = detailReport ? <ComplaintDetail report={detailReport} back={() => navigate("/portal/my-complaints")} /> : <EmptyState title="Report not found" copy="This report may not belong to your account." />; }
    else { title = "Your overview"; page = "citizen"; content = <CitizenOverview reports={data.complaints} notifications={myNotifications} session={session} navigate={navigate} openReport={(id) => openComplaint(id, false)} />; }
  }

  return (
    <div className="cp-app">
      <PortalSidebar session={session} page={page} navigate={navigate} onLogout={logout} unread={unread} />
      <div className="cp-main-shell">
        <PortalTopbar session={session} title={title} unread={unread} navigate={navigate} onLogout={logout} theme={theme} onToggleTheme={onToggleTheme} />
        <main className="cp-main-content">
          {storageError ? <div className="cp-storage-warning"><AlertCircle size={14} /> Browser storage is full. New changes may not persist; remove a large photo and try again.</div> : null}
          {content}
          {isAdmin || page === "notifications" ? null : <HelperWidget reports={data.complaints} />}
        </main>
      </div>
      {toast ? <div className="cp-toast"><CheckCircle2 size={16} />{toast}</div> : null}
    </div>
  );
}
