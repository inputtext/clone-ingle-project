import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Construction,
  Droplets,
  FileImage,
  LayoutDashboard,
  Lightbulb,
  MapPin,
  Menu,
  MessageSquareText,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Trash2,
  Trees,
  Users,
  X,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import SentryInspiredLanding from "./components/SentryInspiredLanding.jsx";
import CivicPortal from "./components/CivicPortal.jsx";

gsap.registerPlugin(ScrollTrigger);

const reports = [
  { id: "CS-0248", title: "Streetlight not working", category: "Street lighting", ward: "Ward 12", age: "12 min ago", status: "In progress", tone: "progress" },
  { id: "CS-0247", title: "Waste collection missed", category: "Sanitation", ward: "Ward 06", age: "38 min ago", status: "Pending", tone: "pending" },
  { id: "CS-0246", title: "Road surface damage", category: "Roads", ward: "Ward 04", age: "1 hour ago", status: "Resolved", tone: "resolved" },
];

const categories = [
  { title: "Roads & footpaths", copy: "Potholes, damaged pavements and unsafe crossings.", icon: Construction, tone: "blue" },
  { title: "Waste & sanitation", copy: "Overflowing bins, litter and missed collections.", icon: Trash2, tone: "orange" },
  { title: "Water & drainage", copy: "Leaks, waterlogging and blocked drains.", icon: Droplets, tone: "cyan" },
  { title: "Street lighting", copy: "Dark streets and broken public lighting.", icon: Lightbulb, tone: "violet" },
  { title: "Parks & public spaces", copy: "Shared spaces that need care and attention.", icon: Trees, tone: "green" },
  { title: "Other civic issues", copy: "Give any other local issue a place to be heard.", icon: MessageSquareText, tone: "slate" },
];

const processSteps = [
  { number: "01", title: "Report what you see", copy: "Add a photo, describe the issue, and mark the place where it needs attention.", icon: FileImage },
  { number: "02", title: "It reaches the right team", copy: "A report can be categorised and prioritised for municipal review.", icon: Sparkles },
  { number: "03", title: "Stay in the loop", copy: "Keep your reference ID and follow each update through to resolution.", icon: Activity },
];

function Brand({ footer = false }) {
  return (
    <a className={footer ? "brand brand-footer" : "brand"} href="#top" aria-label="Civic Signal home">
      <span className="brand-icon"><Activity size={17} strokeWidth={2.5} /></span>
      <span className="brand-name">CIVIC<span> / </span>SIGNAL</span>
    </a>
  );
}

function Header({ navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Brand />
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? "nav-links nav-links-open" : "nav-links"} aria-label="Main navigation">
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#issues" onClick={closeMenu}>What to report</a>
          <a href="#transparency" onClick={closeMenu}>Transparency</a>
          <a href="/portal/admin/login" onClick={(event) => { event.preventDefault(); closeMenu(); navigate("/portal/admin/login"); }}>For city teams <ArrowUpRight size={13} /></a>
        </nav>
        <div className="nav-actions"><a className="button button-dark nav-button" href="/portal/report" onClick={(event) => { event.preventDefault(); navigate("/portal/report"); }}>Make a report <ArrowUpRight size={15} /></a></div>
      </div>
    </header>
  );
}

function DashboardMap() {
  return (
    <div className="dashboard-map">
      <div className="map-block map-block-a" />
      <div className="map-block map-block-b" />
      <div className="map-block map-block-c" />
      <div className="map-block map-block-d" />
      <div className="map-block map-block-e" />
      <div className="map-block map-block-f" />
      <div className="map-road map-road-h map-road-one" />
      <div className="map-road map-road-h map-road-two" />
      <div className="map-road map-road-v map-road-three" />
      <div className="map-road map-road-v map-road-four" />
      <svg className="dashboard-route" viewBox="0 0 300 190" preserveAspectRatio="none" aria-hidden="true">
        <path d="M37 32 C78 45 66 88 126 91 S182 65 204 106 S245 139 270 159" />
      </svg>
      <span className="dashboard-map-pin pin-a"><MapPin size={15} /></span>
      <span className="dashboard-map-pin pin-b"><MapPin size={15} /></span>
      <span className="dashboard-map-pin pin-c"><MapPin size={15} /></span>
      <span className="map-scale">WARD MAP · DEMO</span>
    </div>
  );
}

function DashboardReports({ activeTab }) {
  if (activeTab === "Analytics") {
    return (
      <div className="dashboard-analytics-view">
        <div className="analytics-title-row"><div><span className="screen-overline">PERFORMANCE</span><h4>Response overview</h4></div><span className="screen-chip">LAST 30 DAYS</span></div>
        <div className="analytics-big-stat"><strong>86.4%</strong><span>Sample resolution rate <b>+8.2%</b></span></div>
        <div className="analytics-chart">
          {[38, 52, 44, 69, 58, 76, 62, 88, 72, 94, 78, 100].map((height, index) => <i key={index} style={{ "--bar-height": height + "%" }} />)}
        </div>
        <div className="chart-labels"><span>WEEK 01</span><span>WEEK 02</span><span>WEEK 03</span><span>WEEK 04</span></div>
        <div className="analytics-foot"><span><i className="legend-blue" /> Resolved reports</span><span><i className="legend-pale" /> Open reports</span></div>
      </div>
    );
  }

  return (
    <div className="dashboard-report-table">
      <div className="table-heading"><div><span className="screen-overline">LATEST ACTIVITY</span><h4>Recent reports</h4></div><button type="button" className="view-all-button">View all <ArrowUpRight size={12} /></button></div>
      <div className="report-table-head"><span>REPORT</span><span>LOCATION</span><span>STATUS</span></div>
      {reports.map((report) => (
        <div className="report-row" key={report.id}>
          <div className="report-name"><span className="report-row-id">{report.id}</span><strong>{report.title}</strong><small>{report.category} · {report.age}</small></div>
          <span className="report-ward">{report.ward}</span>
          <span className={"report-badge badge-" + report.tone}><i />{report.status}</span>
        </div>
      ))}
      <div className="table-foot"><span>Showing sample entries</span><span>03 OF 128</span></div>
    </div>
  );
}

const demoReports = [
  { id: "CS-0248", title: "Streetlight outage", location: "Ward 12", time: "12 min ago", status: "In progress", tone: "progress" },
  { id: "CS-0247", title: "Missed waste collection", location: "Ward 06", time: "38 min ago", status: "Pending", tone: "pending" },
  { id: "CS-0246", title: "Pothole on Ring Road", location: "Ward 04", time: "1 hr ago", status: "Resolved", tone: "resolved" },
];

function ComplaintTrendChart() {
  return (
    <svg className="civic-line-chart" viewBox="0 0 520 150" role="img" aria-label="Illustrative monthly civic complaint trends">
      {[25, 55, 85, 115].map((y) => <line key={y} x1="34" y1={y} x2="510" y2={y} className="chart-gridline" />)}
      <text x="3" y="28" className="chart-axis-label">400</text>
      <text x="3" y="58" className="chart-axis-label">300</text>
      <text x="3" y="88" className="chart-axis-label">200</text>
      <text x="3" y="118" className="chart-axis-label">100</text>
      <path d="M36 88 C70 80 76 45 113 58 S164 102 201 78 S250 43 284 53 S334 94 370 70 S425 37 470 44 S493 32 509 28" className="trend-path trend-blue" />
      <path d="M36 111 C76 101 85 93 119 102 S171 123 207 97 S250 81 286 91 S333 119 370 101 S428 83 467 93 S492 79 509 74" className="trend-path trend-orange" />
      <path d="M36 55 C70 62 84 84 119 72 S170 35 207 48 S250 74 286 62 S337 43 370 54 S429 82 467 61 S492 50 509 48" className="trend-path trend-purple" />
      <path d="M36 122 C80 118 87 109 119 116 S170 101 207 112 S250 127 286 116 S335 102 370 111 S428 123 467 109 S492 101 509 105" className="trend-path trend-green" />
      {["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP"].map((m, i) => <text key={m} x={39 + i * 58} y="143" className="chart-month-label">{m}</text>)}
    </svg>
  );
}

function CategoryBarChart() {
  const bars = [
    { label: "Roads", value: 88, color: "bar-orange" },
    { label: "Waste", value: 70, color: "bar-yellow" },
    { label: "Water", value: 56, color: "bar-green" },
    { label: "Lights", value: 92, color: "bar-purple" },
    { label: "Parks", value: 44, color: "bar-cyan" },
    { label: "Other", value: 31, color: "bar-blue" },
  ];
  return (
    <div className="category-bars" role="img" aria-label="Illustrative complaints by category">
      <div className="category-bar-grid"><span>400</span><span>300</span><span>200</span><span>100</span></div>
      <div className="category-bar-list">
        {bars.map((bar) => (
          <div className="category-bar-item" key={bar.label}>
            <div className="category-bar-track"><i className={bar.color} style={{ height: bar.value + "%" }} /></div>
            <span>{bar.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecentReportsCard() {
  return (
    <section className="demo-card recent-card">
      <div className="demo-card-heading"><div><span className="demo-kicker">LIVE QUEUE</span><h4>Recent reports</h4></div><span className="demo-icon-button"><ArrowUpRight size={12} /></span></div>
      <div className="recent-report-list">
        {demoReports.map((report) => (
          <div className="recent-report-row" key={report.id}>
            <span className={"recent-report-icon recent-" + report.tone}><MapPin size={14} /></span>
            <span className="recent-report-copy"><b>{report.title}</b><small>{report.id} · {report.location}</small><small>{report.time}</small></span>
            <span className={"mini-status mini-" + report.tone}>{report.status}</span>
          </div>
        ))}
      </div>
      <div className="recent-card-foot"><span>128 reports received today</span><ArrowRight size={11} /></div>
    </section>
  );
}

function SeverityCard() {
  return (
    <section className="demo-card severity-card">
      <div className="demo-card-heading"><div><span className="demo-kicker">CITY-WIDE MONITOR</span><h4>Severity mix</h4></div><span className="demo-icon-button"><ArrowUpRight size={12} /></span></div>
      <div className="severity-gauge-wrap">
        <div className="severity-gauge"><div className="severity-gauge-inner"><strong>82</strong><span>HEALTH INDEX</span></div></div>
      </div>
      <div className="severity-legend">
        <span><i className="severity-low" /> Low <b>44%</b></span>
        <span><i className="severity-medium" /> Medium <b>38%</b></span>
        <span><i className="severity-high" /> High <b>14%</b></span>
        <span><i className="severity-critical" /> Critical <b>4%</b></span>
      </div>
    </section>
  );
}

function ActivityFeedCard() {
  return (
    <section className="demo-card activity-card">
      <div className="demo-card-heading"><div><span className="demo-kicker">ACROSS THE CITY</span><h4>Latest activity</h4></div><span className="demo-icon-button"><ArrowUpRight size={12} /></span></div>
      <div className="activity-feed">
        <div className="activity-feed-row"><span className="feed-avatar avatar-blue"><Check size={12} /></span><span><b>Road repair marked resolved</b><small>Ward 04 field team · CS-0246</small></span><time>09:42</time></div>
        <div className="activity-feed-row"><span className="feed-avatar avatar-orange"><MessageSquareText size={12} /></span><span><b>New sanitation report submitted</b><small>Citizen report · Ward 06</small></span><time>09:18</time></div>
        <div className="activity-feed-row"><span className="feed-avatar avatar-purple"><Activity size={12} /></span><span><b>Lighting crew assigned</b><small>Municipal operations · Ward 12</small></span><time>08:56</time></div>
      </div>
    </section>
  );
}

function DashboardOverview() {
  return (
    <div className="civic-dashboard-grid">
      <section className="demo-card total-card">
        <div className="total-copy"><span className="demo-kicker">CITY-WIDE REPORTS · DEMO DATA</span><h4>Total civic reports</h4><strong>3,482</strong><span className="total-change"><i>↗</i> 12.8% <small>compared with last month</small></span></div>
        <div className="total-art" aria-hidden="true"><div className="total-art-ring ring-one" /><div className="total-art-ring ring-two" /><div className="total-art-core"><Activity size={42} /></div><span className="total-art-orb orb-one" /><span className="total-art-orb orb-two" /></div>
        <div className="total-foot"><span>REPORTS ACROSS 08 WARDS</span><span>UPDATED JUST NOW <i /></span></div>
      </section>
      <RecentReportsCard />
      <section className="demo-card trend-card">
        <div className="demo-card-heading"><div><span className="demo-kicker">JAN — SEP 2026</span><h4>Complaint activity</h4></div><span className="chart-legend"><i className="legend-submitted" /> Submitted <i className="legend-resolved" /> Resolved</span></div>
        <ComplaintTrendChart />
        <div className="trend-summary"><span><b>+18.6%</b> reports received</span><span><b>75.8%</b> resolution rate</span><span><b>−11.2%</b> open backlog</span></div>
      </section>
      <section className="demo-card category-card">
        <div className="demo-card-heading"><div><span className="demo-kicker">REPORT BREAKDOWN</span><h4>Issues by category</h4></div><span className="demo-icon-button"><ArrowUpRight size={12} /></span></div>
        <CategoryBarChart />
      </section>
      <ActivityFeedCard />
      <SeverityCard />
    </div>
  );
}

function DashboardReportsView() {
  return (
    <div className="demo-card reports-view">
      <div className="demo-card-heading"><div><span className="demo-kicker">CITIZEN SUBMISSIONS</span><h4>Complaint registry</h4></div><span className="reports-count">1,284 THIS MONTH</span></div>
      <div className="reports-view-table">
        <div className="reports-view-head"><span>REFERENCE</span><span>ISSUE</span><span>WARD</span><span>STATUS</span></div>
        {demoReports.concat([
          { id: "CS-0245", title: "Blocked storm drain", location: "Ward 02", status: "In progress", tone: "progress" },
          { id: "CS-0244", title: "Park maintenance", location: "Ward 09", status: "Pending", tone: "pending" },
          { id: "CS-0243", title: "Water supply disruption", location: "Ward 03", status: "Resolved", tone: "resolved" },
        ]).map((report) => (
          <div className="reports-view-row" key={report.id}><b>{report.id}</b><span>{report.title}</span><span>{report.location}</span><span className={"mini-status mini-" + report.tone}>{report.status}</span></div>
        ))}
      </div>
      <div className="reports-view-foot">Sample registry · Records are illustrative and not connected to a backend.</div>
    </div>
  );
}

function DashboardInsightsView() {
  return (
    <div className="insights-view">
      <section className="demo-card insights-wide"><div className="demo-card-heading"><div><span className="demo-kicker">SERVICE PERFORMANCE</span><h4>Monthly complaint activity</h4></div><span className="reports-count">2026 SAMPLE</span></div><ComplaintTrendChart /><div className="trend-summary"><span><b>3,482</b> submitted</span><span><b>2,641</b> resolved</span><span><b>841</b> open / active</span></div></section>
      <section className="demo-card insights-side"><div className="demo-card-heading"><div><span className="demo-kicker">CATEGORY MIX</span><h4>Issue distribution</h4></div></div><CategoryBarChart /></section>
      <section className="demo-card insights-bottom"><div className="demo-card-heading"><div><span className="demo-kicker">PRIORITY OVERVIEW</span><h4>Severity mix</h4></div></div><SeverityCard /></section>
    </div>
  );
}

function DashboardActivityView() {
  return (
    <div className="activity-view">
      <ActivityFeedCard />
      <RecentReportsCard />
      <section className="demo-card activity-note"><span className="demo-kicker">DEMO ACTIVITY STREAM</span><strong>Every update has a trail.</strong><p>In the live platform, citizens will see status changes and municipal notes against their own complaint reference.</p><span className="activity-note-tag"><Bell size={11} /> Notifications planned for next phase</span></section>
    </div>
  );
}

function LaptopDashboard() {
  const [activeTab, setActiveTab] = useState("Overview");
  const tabs = ["Overview", "Reports", "Insights", "Activity"];

  return (
    <div className="laptop-stage" data-laptop>
      <div className="laptop-screen-shell">
        <div className="laptop-camera"><i /></div>
        <div className="laptop-screen">
          <div className="dashboard-app">
            <div className="dashboard-topbar">
              <div className="dashboard-brand"><span><Activity size={14} /></span><b>CIVIC<span>/</span>SIGNAL</b></div>
              <nav className="dashboard-tabs" aria-label="Dashboard preview tabs">
                {tabs.map((tab) => <button key={tab} type="button" className={activeTab === tab ? "dashboard-tab dashboard-tab-active" : "dashboard-tab"} onClick={() => setActiveTab(tab)}>{tab}</button>)}
              </nav>
              <div className="dashboard-top-actions"><span className="demo-indicator"><i /> DEMO DATA</span><button type="button" aria-label="Settings"><Settings2 size={13} /></button><button type="button" aria-label="Notifications"><Bell size={13} /></button><span className="admin-avatar">MC</span></div>
            </div>
            <div className="dashboard-content">
              <div className="dashboard-welcome"><div><span className="screen-overline">THURSDAY, 24 DECEMBER 2026 · NAGPUR</span><h3>{activeTab === "Overview" ? "City overview" : activeTab === "Reports" ? "Complaint registry" : activeTab === "Insights" ? "Service insights" : "Activity stream"}</h3></div><span className="dashboard-period"><span /> LIVE PREVIEW</span></div>
              {activeTab === "Overview" ? <DashboardOverview /> : activeTab === "Reports" ? <DashboardReportsView /> : activeTab === "Insights" ? <DashboardInsightsView /> : <DashboardActivityView />}
              <div className="dashboard-disclaimer">Illustrative civic data · sample records only · not connected to a live municipal system.</div>
            </div>
          </div>
        </div>
      </div>
      <div className="laptop-hinge" />
      <div className="laptop-base"><div className="laptop-keyboard" /><div className="laptop-trackpad" /><div className="laptop-notch" /></div>
      <div className="laptop-shadow" />
    </div>
  );
}

function Hero({ navigate }) {
  return (
    <section className="hero-section" id="top">
      <div className="hero-orbit hero-orbit-one" /><div className="hero-orbit hero-orbit-two" />
      <div className="container hero-container">
        <div className="hero-copy-block">
          <h1 className="hero-title">
            <span className="headline-line">Make your city</span>
            <span className="headline-line">a little <em>better.</em></span>
          </h1>
          <p className="hero-description">Report local issues. Track every update. Help your neighbourhood move forward.</p>
          <div className="hero-actions">
            <a href="/portal/login" className="button button-dark" onClick={(event) => { event.preventDefault(); navigate("/portal/login"); }}>Explore the platform <ArrowUpRight size={16} /></a>
            <a href="#how-it-works" className="hero-text-link">See how it works <ArrowRight size={15} /></a>
          </div>
        </div>
        <LaptopDashboard />
      </div>
    </section>
  );
}

function IssuesSection() {
  return (
    <section className="issues-section section-pad" id="issues">
      <div className="container">
        <div className="section-heading-row">
          <div><h2 className="section-title">Everyday issues.<br /><span>Real attention.</span></h2></div>
          <p className="section-intro">Roads, waste, water, lighting and public spaces — all in one place.</p>
        </div>
        <div className="issue-grid">
          {categories.map(({ title, copy, icon: Icon, tone }) => (
            <article className="issue-card" data-reveal key={title}>
              <div className="issue-card-top"><ArrowUpRight size={15} /></div>
              <div className={"issue-icon issue-" + tone}><Icon size={21} strokeWidth={1.8} /></div>
              <h3>{title}</h3><p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StepsSection() {
  return (
    <section className="steps-section section-pad" id="how-it-works">
      <div className="container">
        <div className="steps-heading">
          <div><h2 className="section-title section-title-light">From your street<br />to <span>the right team.</span></h2></div>
          <p>One clear path from report to resolution.</p>
        </div>
        <div className="steps-grid">
          {processSteps.map(({ number, title, copy, icon: Icon }) => (
            <article className="step-card" data-reveal key={number}>
              <div className="step-number"><span>{number}</span><Icon size={22} /></div>
              <h3>{title}</h3><p>{copy}</p><div className="step-card-foot"><span>STEP {number}</span><ArrowUpRight size={14} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrackingSection() {
  return (
    <section className="tracking-section section-pad" id="transparency">
      <div className="container tracking-layout">
        <div className="tracking-copy">
          <h2 className="section-title">Every report.<br /><span>A clear outcome.</span></h2>
          <p>Track each complaint from submission to resolution, including status changes and rejection reasons.</p>
          <div className="tracking-points">
            <div><span><Check size={13} /></span> A unique reference ID for every complaint</div>
            <div><span><Check size={13} /></span> Status updates and citizen notifications</div>
            <div><span><Check size={13} /></span> A visible trail from report to resolution</div>
          </div>
        </div>
        <div className="tracking-panel" data-reveal>
          <div className="tracking-panel-head"><div><span>ILLUSTRATIVE CITIZEN VIEW</span><h3>Complaint activity</h3></div><b>CS–0248</b></div>
          <div className="tracking-report"><span className="tracking-report-icon"><Lightbulb size={19} /></span><span><b>Streetlight not working</b><small><MapPin size={11} /> Ward 12 · Sample location</small></span><i>MEDIUM</i></div>
          <div className="tracking-timeline">
            <div className="tracking-event event-done"><span className="event-marker"><Check size={10} /></span><span><b>Report submitted</b><small>We've received your complaint.</small></span><time>10:42 AM</time></div>
            <div className="tracking-event event-active"><span className="event-marker"><i /></span><span><b>Pending review</b><small>Awaiting municipal assessment.</small></span><em>CURRENT</em></div>
            <div className="tracking-event event-next"><span className="event-marker" /><span><b>In progress</b><small>The assigned team begins work.</small></span></div>
            <div className="tracking-event event-next"><span className="event-marker" /><span><b>Resolved</b><small>You'll be notified when complete.</small></span></div>
          </div>
          <div className="tracking-panel-foot"><ShieldCheck size={14} /> Updates remain connected to the original report.</div>
        </div>
      </div>
    </section>
  );
}

function PortalsSection({ navigate }) {
  return (
    <section className="portals-section section-pad" id="citizen">
      <div className="container">
        <div className="portals-heading"><h2 className="section-title">One city.<br /><span>Two workspaces.</span></h2><p>Built for residents and municipal teams.</p></div>
        <div className="portal-grid">
          <article className="portal-card" data-reveal>
            <div className="portal-card-top"><span>FOR RESIDENTS</span><span className="portal-symbol"><Users size={19} /></span></div>
            <div className="portal-art citizen-art"><div className="citizen-art-orbit orbit-a" /><div className="citizen-art-orbit orbit-b" /><div className="citizen-art-window"><b>Make your voice count.</b><ArrowUpRight size={18} /></div></div>
            <h3>Citizen portal</h3><p>Submit reports, track progress and manage your complaint history.</p><button className="cp-portal-launch" onClick={() => navigate("/portal/login")}>Open citizen workspace <ArrowUpRight size={14} /></button>
          </article>
          <article className="portal-card" id="admin" data-reveal>
            <div className="portal-card-top"><span>FOR CITY TEAMS</span><span className="portal-symbol"><ShieldCheck size={19} /></span></div>
            <div className="portal-art admin-art"><div className="admin-mini-screen"><div className="mini-sidebar"><i /><i /><i /><i /></div><div className="mini-content"><span>OPERATIONS OVERVIEW</span><div className="mini-stats"><i /><i /><i /></div><div className="mini-lines"><i /><i /><i /></div></div></div></div>
            <h3>Admin workspace</h3><p>Review reports, update statuses and monitor city-wide trends.</p><button className="cp-portal-launch" onClick={() => navigate("/portal/admin/login")}>Open admin workspace <ArrowUpRight size={14} /></button>
          </article>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div><Brand footer /></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 CIVIC / SIGNAL · SMART CITY COMPLAINT PLATFORM</span><a href="#top">BACK TO TOP ↑</a></div>
    </footer>
  );
}

export default function App() {
  const appRef = useRef(null);
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname || "/");
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem("civic-signal:theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  const previousThemeRef = useRef(theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      window.localStorage.setItem("civic-signal:theme", theme);
    } catch {
      // Theme preference remains available for the current session.
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => current === "dark" ? "light" : "dark");
  }

  useEffect(() => {
    if (previousThemeRef.current === theme) return undefined;
    previousThemeRef.current = theme;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const surface = document.querySelector(".app-shell, .cp-app, .cp-auth-wrap");
    const icons = document.querySelectorAll(".theme-toggle-icon");
    const timeline = gsap.timeline({ defaults: { overwrite: "auto" } });

    if (icons.length) {
      timeline.fromTo(icons, 
        { rotation: -85, scale: 0.62, opacity: 0 },
        { rotation: 0, scale: 1, opacity: 1, duration: 0.48, ease: "back.out(1.8)", stagger: 0.025, clearProps: "transform,opacity" }
      );
    }
    if (surface) {
      timeline.fromTo(surface,
        { opacity: 0.94, y: 3 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", clearProps: "opacity,transform" },
        0
      );
    }

    return () => timeline.kill();
  }, [theme, currentPath]);

  function navigate(to) {
    if (window.location.pathname !== to) window.history.pushState({}, "", to);
    setCurrentPath(to);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  useEffect(() => {
    const onPopState = () => setCurrentPath(window.location.pathname || "/");
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const isPortal = currentPath.startsWith("/portal");

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduceMotion ? null : new Lenis({
      duration: 1.08,
      smoothWheel: true,
      wheelMultiplier: 0.88,
      touchMultiplier: 1.2,
      syncTouch: false,
    });
    const onLenisScroll = () => ScrollTrigger.update();
    const onGsapTick = (time) => lenis?.raf(time * 1000);
    lenis?.on("scroll", onLenisScroll);
    if (lenis) {
      gsap.ticker.add(onGsapTick);
      gsap.ticker.lagSmoothing(0);
    }

    let context;
    if (!isPortal) {
      context = gsap.context(() => {
        if (reduceMotion) return;

        const hero = gsap.timeline({ defaults: { ease: "power3.out" } });
        hero
          .from(".sentry-header", { y: -16, autoAlpha: 0, duration: 0.6 })
          .from(".sentry-kicker", { y: 12, autoAlpha: 0, duration: 0.48 }, "-=0.25")
          .from(".sentry-title-line", { yPercent: 105, autoAlpha: 0, duration: 0.82, stagger: 0.12 }, "-=0.18")
          .from(".sentry-hero-lead", { y: 15, autoAlpha: 0, duration: 0.56 }, "-=0.35")
          .from(".sentry-hero-actions > *", { y: 13, autoAlpha: 0, duration: 0.46, stagger: 0.12 }, "-=0.25")
          .from(".sentry-art-svg", { autoAlpha: 0, duration: 0.32 }, "-=0.25")
          .from(".sentry-hero-bottom > *", { y: 12, autoAlpha: 0, stagger: 0.1, duration: 0.45 }, "-=0.42");

        gsap.utils.toArray("[data-sentry-reveal]").forEach((element) => {
          gsap.from(element, {
            y: 28,
            autoAlpha: 0,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 86%", once: true },
          });
        });

        gsap.utils.toArray(".sentry-feature-art svg").forEach((svg, index) => {
          gsap.from(svg, {
            y: 16,
            autoAlpha: 0,
            duration: 0.7,
            delay: index * 0.06,
            ease: "power2.out",
            scrollTrigger: { trigger: svg, start: "top 90%", once: true },
          });
        });

        gsap.utils.toArray(".sentry-chart-line").forEach((path, index) => {
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 1.6,
            delay: 0.2 + index * 0.18,
            ease: "power2.out",
            scrollTrigger: { trigger: path, start: "top 88%", once: true },
          });
        });

        gsap.from(".sentry-dashboard-main, .sentry-digest-card", {
          y: 22,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: { trigger: ".sentry-dashboard-composition", start: "top 82%", once: true },
        });

        // Opening assembly: each physical plane begins apart, then locks into the stack.
        hero
          .from(".sentry-layer-base", {
            y: 62,
            scale: 0.88,
            autoAlpha: 0,
            transformOrigin: "50% 50%",
            duration: 0.92,
            ease: "power3.out",
          }, "-=0.02")
          .from(".sentry-layer-lower", {
            y: 88,
            scale: 0.9,
            autoAlpha: 0,
            transformOrigin: "50% 50%",
            duration: 1.02,
            ease: "power3.out",
          }, "-=0.58")
          .from(".sentry-layer-upper", {
            y: -82,
            scale: 0.92,
            autoAlpha: 0,
            transformOrigin: "50% 50%",
            duration: 1.08,
            ease: "power3.out",
          }, "-=0.62")
          .from(".sentry-layer-core", {
            y: -105,
            scale: 0.72,
            autoAlpha: 0,
            transformOrigin: "50% 50%",
            duration: 0.92,
            ease: "back.out(1.25)",
          }, "-=0.64")
          .from(".sentry-connection-lines path", {
            strokeDashoffset: 32,
            autoAlpha: 0,
            duration: 0.72,
            stagger: 0.1,
            ease: "power2.out",
          }, "-=0.38")
          .from(".sentry-beacon-points > circle", {
            scale: 0.2,
            autoAlpha: 0,
            transformOrigin: "50% 50%",
            stagger: 0.08,
            duration: 0.48,
            ease: "back.out(2.2)",
          }, "-=0.52");

        // Keep only a restrained signal pulse after the one-time layer assembly.
        gsap.to(".sentry-core-ring", {
          scale: 1.42,
          opacity: 0.16,
          duration: 2.35,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "50% 50%",
          transformBox: "fill-box",
        });

        gsap.to(".sentry-core-light", {
          scale: 1.17,
          opacity: 0.76,
          duration: 1.75,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "50% 50%",
          transformBox: "fill-box",
        });

        gsap.to(".sentry-core-node", {
          scale: 1.3,
          duration: 1.35,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "50% 50%",
          transformBox: "fill-box",
        });

        gsap.to(".sentry-core-glow", {
          scale: 1.16,
          opacity: 0.78,
          duration: 2.3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "50% 50%",
          transformBox: "fill-box",
        });

        gsap.to(".sentry-beacon-glow", {
          scale: 1.42,
          opacity: 0.92,
          duration: 1.7,
          repeat: -1,
          yoyo: true,
          stagger: { each: 0.32, from: "random" },
          ease: "sine.inOut",
          transformOrigin: "50% 50%",
          transformBox: "fill-box",
        });

        gsap.to(".sentry-signal-beam", {
          opacity: 0.3,
          duration: 1.45,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }, appRef);
    }

    const refreshFrame = window.requestAnimationFrame(() => {
      if (!isPortal) ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      context?.revert();
      lenis?.off("scroll", onLenisScroll);
      if (lenis) gsap.ticker.remove(onGsapTick);
      lenis?.destroy();
    };
  }, [isPortal, currentPath]);

  if (isPortal) return <CivicPortal path={currentPath} navigate={navigate} theme={theme} onToggleTheme={toggleTheme} />;

  return <SentryInspiredLanding navigate={navigate} appRef={appRef} />;
}
