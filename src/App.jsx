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
import AmbientShader from "./components/AmbientShader.jsx";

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

function Header() {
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
          <a href="#admin" onClick={closeMenu}>For city teams <ArrowUpRight size={13} /></a>
        </nav>
        <a className="button button-dark nav-button" href="#citizen">Make a report <ArrowUpRight size={15} /></a>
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

function LaptopDashboard() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="laptop-stage" data-laptop>
      <div className="laptop-screen-shell">
        <div className="laptop-camera"><i /></div>
        <div className="laptop-screen">
          <div className="dashboard-app">
            <aside className="dashboard-sidebar">
              <div className="dashboard-brand"><span><Activity size={13} /></span><b>CIVIC<span>/</span>SIGNAL</b></div>
              <span className="sidebar-label">WORKSPACE</span>
              <button type="button" className={activeTab === "Overview" ? "sidebar-link sidebar-link-active" : "sidebar-link"} onClick={() => setActiveTab("Overview")}><LayoutDashboard size={14} />Overview</button>
              <button type="button" className={activeTab === "Reports" ? "sidebar-link sidebar-link-active" : "sidebar-link"} onClick={() => setActiveTab("Reports")}><MessageSquareText size={14} />Reports <span className="sidebar-count">12</span></button>
              <button type="button" className={activeTab === "Analytics" ? "sidebar-link sidebar-link-active" : "sidebar-link"} onClick={() => setActiveTab("Analytics")}><Activity size={14} />Analytics</button>
              <div className="sidebar-bottom">
                <span className="sidebar-label">PREFERENCES</span>
                <span className="sidebar-utility"><Settings2 size={13} /> Settings</span>
                <div className="sidebar-user"><span className="user-avatar">MC</span><span><b>Municipal team</b><small>Demo workspace</small></span><ChevronDown size={12} /></div>
              </div>
            </aside>
            <section className="dashboard-main">
              <div className="dashboard-topbar">
                <div className="breadcrumbs">Workspace <span>/</span> {activeTab}</div>
                <div className="dashboard-top-actions"><span className="demo-indicator"><i /> DEMO DATA</span><button type="button" aria-label="Search"><Search size={14} /></button><button type="button" aria-label="Notifications"><Bell size={14} /></button><span className="admin-avatar">A</span></div>
              </div>
              <div className="dashboard-content">
                <div className="dashboard-welcome"><div><span className="screen-overline">THURSDAY, 24 DECEMBER 2026</span><h3>{activeTab === "Overview" ? "City overview" : activeTab === "Reports" ? "Complaint registry" : "City performance"}</h3><p>Here's what's happening across your city today.</p></div><button type="button" className="dashboard-filter">Last 30 days <ChevronDown size={12} /></button></div>
                {activeTab === "Overview" ? (
                  <>
                    <div className="dashboard-metrics">
                      <div className="metric-card"><span>Total reports <MessageSquareText size={13} /></span><strong>1,284</strong><small><b>+12.8%</b> from last month</small></div>
                      <div className="metric-card"><span>Resolved <Check size={13} /></span><strong>876</strong><small><b>68.2%</b> resolution rate</small></div>
                      <div className="metric-card"><span>In progress <Activity size={13} /></span><strong>264</strong><small>Across 08 wards</small></div>
                      <div className="metric-card"><span>Pending <Clock3 size={13} /></span><strong>144</strong><small>Awaiting review</small></div>
                    </div>
                    <div className="dashboard-lower">
                      <DashboardReports activeTab={activeTab} />
                      <div className="dashboard-map-card"><div className="map-card-head"><span>REPORT LOCATIONS</span><button type="button">View map <ArrowUpRight size={11} /></button></div><DashboardMap /><div className="map-card-foot"><span><i /> Active locations</span><b>08 WARDS</b></div></div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="dashboard-metrics dashboard-metrics-compact">
                      <div className="metric-card"><span>Total reports <MessageSquareText size={13} /></span><strong>1,284</strong><small>All submissions</small></div>
                      <div className="metric-card"><span>Needs review <Clock3 size={13} /></span><strong>144</strong><small>Awaiting action</small></div>
                      <div className="metric-card"><span>Resolved <Check size={13} /></span><strong>876</strong><small>Closed reports</small></div>
                    </div>
                    <DashboardReports activeTab={activeTab} />
                  </>
                )}
                <div className="dashboard-disclaimer">Illustrative interface · all figures and records are sample data.</div>
              </div>
            </section>
          </div>
        </div>
      </div>
      <div className="laptop-hinge" />
      <div className="laptop-base">
        <div className="laptop-keyboard" />
        <div className="laptop-trackpad" />
        <div className="laptop-notch" />
      </div>
      <div className="laptop-shadow" />
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-orbit hero-orbit-one" /><div className="hero-orbit hero-orbit-two" />
      <div className="container hero-container">
        <div className="hero-copy-block">
          <div className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> A BETTER CONNECTION TO YOUR CITY</div>
          <h1 className="hero-title">
            <span className="headline-line">Make your city</span>
            <span className="headline-line">a little <em>better.</em></span>
          </h1>
          <p className="hero-description">One place to report what needs attention, follow what happens next, and make everyday city life work better for everyone.</p>
          <div className="hero-actions">
            <a href="#citizen" className="button button-dark">Explore the platform <ArrowUpRight size={16} /></a>
            <a href="#how-it-works" className="hero-text-link">See how it works <ArrowRight size={15} /></a>
          </div>
          <div className="hero-trust"><ShieldCheck size={15} /><span>Designed for citizens. Connected to city teams.</span></div>
        </div>
        <div className="laptop-caption"><span>THE CIVIC / SIGNAL WORKSPACE</span><span>LIVE PRODUCT PREVIEW <i /></span></div>
        <LaptopDashboard />
        <div className="hero-bottomline"><span>REPORT LOCAL ISSUES. FOLLOW REAL PROGRESS.</span><span>SCROLL TO EXPLORE <ArrowDownRight size={13} /></span></div>
      </div>
    </section>
  );
}

function FeatureBand() {
  return (
    <section className="feature-band">
      <div className="container feature-band-inner">
        <div className="feature-band-title"><span>THE BETTER CITY LOOP</span><strong>See it. Share it. Follow it.</strong></div>
        <div className="feature-band-item"><span>01</span><b>Easy reporting</b></div>
        <div className="feature-band-item"><span>02</span><b>Clear ownership</b></div>
        <div className="feature-band-item"><span>03</span><b>Visible progress</b></div>
      </div>
    </section>
  );
}

function IssuesSection() {
  return (
    <section className="issues-section section-pad" id="issues">
      <div className="container">
        <div className="section-heading-row">
          <div><div className="eyebrow"><span className="eyebrow-dot" /> WHAT NEEDS ATTENTION</div><h2 className="section-title">City problems don't<br />fit into <span>one category.</span></h2></div>
          <p className="section-intro">From the road outside your home to the park around the corner, give everyday issues a clear place to go.</p>
        </div>
        <div className="issue-grid">
          {categories.map(({ title, copy, icon: Icon, tone }, index) => (
            <article className="issue-card" data-reveal key={title}>
              <div className="issue-card-top"><span>0{index + 1} / 06</span><ArrowUpRight size={15} /></div>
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
          <div><div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> SIMPLE BY DESIGN</div><h2 className="section-title section-title-light">From your street<br />to <span>the right team.</span></h2></div>
          <p>A good civic process should feel clear at every step — from the first photo to the final update.</p>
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
          <div className="eyebrow"><span className="eyebrow-dot" /> TRANSPARENCY, BUILT IN</div>
          <h2 className="section-title">Your report deserves a <span>clear answer.</span></h2>
          <p>Every submission gets a reference point. Citizens can follow status changes, see why a report was rejected, and understand what happens next.</p>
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

function PortalsSection() {
  return (
    <section className="portals-section section-pad" id="citizen">
      <div className="container">
        <div className="eyebrow"><span className="eyebrow-dot" /> ONE PLATFORM. TWO CONNECTED ROLES.</div>
        <div className="portals-heading"><h2 className="section-title">Better together.<br /><span>Clearer at every step.</span></h2><p>A shared civic process for the people who report local issues and the teams responsible for responding.</p></div>
        <div className="portal-grid">
          <article className="portal-card" data-reveal>
            <div className="portal-card-top"><span>01 / FOR RESIDENTS</span><span className="portal-symbol"><Users size={19} /></span></div>
            <div className="portal-art citizen-art"><div className="citizen-art-orbit orbit-a" /><div className="citizen-art-orbit orbit-b" /><div className="citizen-art-window"><span>YOUR CIVIC SPACE</span><b>Make your voice count.</b><small>Report · Track · Stay informed</small><ArrowUpRight size={18} /></div></div>
            <h3>Citizen experience</h3><p>Submit reports, revisit your complaint history, and get clear updates as the city responds.</p><span className="phase-label">PLANNED FOR NEXT PHASE</span>
          </article>
          <article className="portal-card" id="admin" data-reveal>
            <div className="portal-card-top"><span>02 / FOR CITY TEAMS</span><span className="portal-symbol"><ShieldCheck size={19} /></span></div>
            <div className="portal-art admin-art"><div className="admin-mini-screen"><div className="mini-sidebar"><i /><i /><i /><i /></div><div className="mini-content"><span>OPERATIONS OVERVIEW</span><div className="mini-stats"><i /><i /><i /></div><div className="mini-lines"><i /><i /><i /></div></div></div></div>
            <h3>Admin workspace</h3><p>Review reports, update statuses, record rejection reasons, and monitor issue trends.</p><span className="phase-label">PLANNED FOR NEXT PHASE</span>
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
        <div><Brand footer /><p>A clearer connection between citizens and city services.</p></div>
        <div className="footer-statement">A CITY THAT<br /><span>WORKS BETTER.</span></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 CIVIC / SIGNAL · SMART CITY COMPLAINT PLATFORM</span><a href="#top">BACK TO TOP ↑</a></div>
    </footer>
  );
}

export default function App() {
  const appRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const lenis = new Lenis({ duration: 1.08, smoothWheel: true, wheelMultiplier: 0.88, touchMultiplier: 1.25 });
    const raf = (time) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      const hero = gsap.timeline({ defaults: { ease: "power3.out" } });
      hero
        .from(".hero-eyebrow", { y: 15, autoAlpha: 0, duration: 0.55 })
        .from(".hero-title .headline-line", { yPercent: 110, rotate: 1.5, duration: 0.8, stagger: 0.12 }, "-=0.2")
        .from(".hero-description, .hero-actions, .hero-trust", { y: 16, autoAlpha: 0, duration: 0.6, stagger: 0.11 }, "-=0.4")
        .from(".laptop-caption", { y: 12, autoAlpha: 0, duration: 0.5 }, "-=0.25")
        .from(".laptop-stage", { y: 55, rotateX: 5, scale: 0.965, autoAlpha: 0, transformOrigin: "50% 90%", duration: 1.15 }, "-=0.18")
        .from(".metric-card", { y: 13, autoAlpha: 0, stagger: 0.08, duration: 0.42 }, "-=0.55")
        .from(".report-row", { x: -10, autoAlpha: 0, stagger: 0.08, duration: 0.35 }, "-=0.45");

      gsap.utils.toArray("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 30,
          autoAlpha: 0,
          duration: 0.72,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });

      gsap.to(".laptop-stage", { y: -7, duration: 3.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.fromTo(".dashboard-route path", { strokeDashoffset: 280 }, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut", delay: 1.1 });
      gsap.to(".dashboard-map-pin", { y: -4, duration: 1.5, stagger: 0.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, appRef);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      context.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="app-shell" ref={appRef}>
      <AmbientShader />
      <Header />
      <main>
        <Hero />
        <FeatureBand />
        <IssuesSection />
        <StepsSection />
        <TrackingSection />
        <PortalsSection />
      </main>
      <Footer />
    </div>
  );
}