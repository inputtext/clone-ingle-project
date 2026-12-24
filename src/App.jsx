import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock3,
  Construction,
  Droplets,
  FileCheck2,
  Lightbulb,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  Trees,
  X,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const issues = [
  { number: "01", title: "Roads & footpaths", copy: "Potholes, damaged pavements and unsafe crossings.", icon: Construction, tone: "blue" },
  { number: "02", title: "Waste & sanitation", copy: "Overflowing bins, litter and missed collections.", icon: Trash2, tone: "violet" },
  { number: "03", title: "Water & drainage", copy: "Leaks, waterlogging and blocked drains.", icon: Droplets, tone: "cyan" },
  { number: "04", title: "Street lighting", copy: "Dark streets and broken public lighting.", icon: Lightbulb, tone: "amber" },
  { number: "05", title: "Parks & public spaces", copy: "Shared spaces that need care and attention.", icon: Trees, tone: "green" },
  { number: "06", title: "Something else", copy: "Give any other local issue a place to be heard.", icon: MessageCircle, tone: "slate" },
];

const steps = [
  { number: "01", title: "Raise an issue", copy: "Add a photo, describe what happened, and pinpoint where it needs attention.", icon: FileCheck2 },
  { number: "02", title: "Get it reviewed", copy: "The report is organised with a category and priority context for the right team.", icon: Sparkles },
  { number: "03", title: "Follow the progress", copy: "Keep your reference ID and see each update through to resolution.", icon: Activity },
];

function Brand({ footer = false }) {
  return (
    <a className={footer ? "brand brand-footer" : "brand"} href="#top" aria-label="Civic Signal home">
      <span className="brand-symbol"><Activity size={17} strokeWidth={2.4} /></span>
      <span className="brand-wordmark">CIVIC<span>/</span>SIGNAL</span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Brand />
        <button className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={open ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          <a href="#how-it-works" onClick={close}>How it works</a>
          <a href="#issues" onClick={close}>What to report</a>
          <a href="#transparency" onClick={close}>Transparency</a>
          <a href="#admin" onClick={close}>Admin access <ArrowUpRight size={14} /></a>
        </nav>
        <a className="button button-primary nav-action" href="#citizen">Make a report <ArrowUpRight size={15} /></a>
      </div>
    </header>
  );
}

function CityMap() {
  return (
    <div className="map-panel" role="img" aria-label="Illustrated city map with sample civic report locations">
      <div className="map-topline">
        <span className="map-live"><i /> CITY MAP PREVIEW</span>
        <span className="map-location">NAGPUR · SAMPLE VIEW</span>
      </div>
      <svg className="map-svg" viewBox="0 0 620 400" fill="none" aria-hidden="true">
        <rect width="620" height="400" fill="#EAF0F8" />
        <path d="M0 93H620M0 205H620M0 320H620M116 0V400M286 0V400M461 0V400" stroke="#FFFFFF" strokeWidth="25" />
        <path d="M0 93H620M0 205H620M0 320H620M116 0V400M286 0V400M461 0V400" stroke="#C9D5E7" strokeWidth="1.4" strokeDasharray="5 8" />
        <path d="M22 18H96V72H22V18ZM145 20H263V73H145V20ZM312 19H437V72H312V19ZM487 20H598V73H487V20Z" fill="#D9E4F2" />
        <path d="M21 118H94V180H21V118ZM145 119H263V181H145V119ZM312 118H437V181H312V118ZM488 119H599V181H488V119Z" fill="#DDE7F3" />
        <path d="M22 231H96V294H22V231ZM145 232H263V294H145V232ZM312 231H437V294H312V231ZM487 232H599V294H487V232Z" fill="#D9E4F2" />
        <path d="M21 345H95V382H21V345ZM145 345H263V382H145V345ZM312 345H437V382H312V345ZM488 345H598V382H488V345Z" fill="#DDE7F3" />
        <path d="M337 239C357 218 396 218 416 240C437 263 425 294 404 307C382 321 350 311 337 289C325 270 322 254 337 239Z" fill="#C9DDF2" />
        <path d="M36 38H78M36 52H78M167 139H236M167 153H222M333 37H414M333 52H400M507 254H570M507 268H555" stroke="#B8C9E0" strokeWidth="5" strokeLinecap="round" />
        <path className="map-route" d="M62 46C103 73 116 121 162 151C208 181 247 173 287 199C327 224 342 257 378 268C416 279 463 300 545 361" stroke="#3268E9" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 9" />
        <circle cx="62" cy="46" r="8" fill="#3268E9" stroke="#FFFFFF" strokeWidth="5" />
        <circle cx="545" cy="361" r="8" fill="#3268E9" stroke="#FFFFFF" strokeWidth="5" />
      </svg>
      <div className="map-ward-label ward-one">WARD 04</div>
      <div className="map-ward-label ward-two">CIVIC ZONE</div>
      <div className="map-marker marker-one"><MapPin size={17} /></div>
      <div className="map-marker marker-two"><MapPin size={17} /></div>
      <div className="map-marker marker-three"><MapPin size={17} /></div>
      <div className="map-key"><span><i className="key-blue" /> Report location</span><span><i className="key-line" /> Route preview</span></div>
      <div className="map-zoom"><span>+</span><span>−</span></div>
    </div>
  );
}

function HeroDashboard() {
  return (
    <div className="hero-visual">
      <div className="visual-heading">
        <div><span className="visual-kicker">THE CITY, IN CONTEXT</span><strong>Neighbourhood overview</strong></div>
        <span className="preview-tag">PRODUCT PREVIEW</span>
      </div>
      <CityMap />
      <div className="floating-report-card">
        <div className="report-card-head"><span className="report-card-label"><i /> NEW REPORT</span><span className="report-date">JUST NOW</span></div>
        <div className="report-card-main">
          <div className="report-card-icon"><Lightbulb size={19} /></div>
          <div className="report-card-title"><strong>Streetlight outage</strong><span><MapPin size={12} /> Ward 12 · Sample location</span></div>
          <span className="report-status">RECEIVED</span>
        </div>
        <div className="report-card-foot"><span>REFERENCE ID</span><b>CS–0248</b></div>
      </div>
      <div className="floating-note"><span className="floating-note-icon"><ShieldCheck size={17} /></span><span><b>Every report matters.</b><small>Every update has a place.</small></span></div>
      <div className="visual-side-note">01 <span /> LOCAL ISSUES. CLEARER ACTION.</div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="container hero-layout">
        <div className="hero-content">
          <div className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> A CITIZEN-FIRST CIVIC PLATFORM</div>
          <h1 className="hero-title">
            <span className="hero-line">Your city.</span>
            <span className="hero-line">Your <em>voice.</em></span>
            <span className="hero-line hero-line-blue">Real progress.</span>
          </h1>
          <p className="hero-copy">The issues closest to home deserve a clear path forward. Report local problems, stay in the loop, and help your neighbourhood move ahead.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#citizen">Make a report <ArrowUpRight size={16} /></a>
            <a className="button button-quiet" href="#how-it-works">Explore how it works <ArrowRight size={16} /></a>
          </div>
          <div className="hero-assurance"><span className="assurance-icon"><ShieldCheck size={16} /></span><span>One clear connection between citizens and city services.</span></div>
        </div>
        <HeroDashboard />
      </div>
      <div className="hero-bottom container"><span>BUILT FOR EVERYDAY CITY LIFE</span><span>SCROLL TO EXPLORE <ArrowDownRight size={14} /></span></div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section className="trust-strip">
      <div className="container trust-inner">
        <div className="trust-intro"><span className="trust-overline">A BETTER WAY TO</span><strong>BE HEARD.</strong></div>
        <div className="trust-item"><span className="trust-number">01</span><span><b>Report simply</b><small>Share what needs attention.</small></span></div>
        <div className="trust-item"><span className="trust-number">02</span><span><b>Follow clearly</b><small>Keep your reference ID close.</small></span></div>
        <div className="trust-item"><span className="trust-number">03</span><span><b>See what changes</b><small>Stay informed at every stage.</small></span></div>
      </div>
    </section>
  );
}

function IssuesSection() {
  return (
    <section className="issues-section section-pad" id="issues">
      <div className="container">
        <div className="section-heading-row">
          <div><div className="eyebrow"><span className="eyebrow-dot" /> WHAT NEEDS ATTENTION</div><h2 className="section-title">Everyday issues.<br /><span>One place to start.</span></h2></div>
          <p className="section-intro">From the road outside your home to the park around the corner, give local issues a clear place to go.</p>
        </div>
        <div className="issues-grid">
          {issues.map(({ number, title, copy, icon: Icon, tone }) => (
            <article className="issue-card" data-reveal key={number}>
              <div className="issue-top"><span>{number} / 06</span><ArrowUpRight size={16} /></div>
              <div className={"issue-icon tone-" + tone}><Icon size={22} strokeWidth={1.8} /></div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
        <div className="issues-note"><Sparkles size={15} /><span>Not sure how to categorise it? Assisted reporting can help guide the first step.</span></div>
      </div>
    </section>
  );
}

function StepsSection() {
  return (
    <section className="steps-section section-pad" id="how-it-works">
      <div className="container">
        <div className="steps-heading">
          <div><div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> A CLEARER CIVIC JOURNEY</div><h2 className="section-title section-title-light">From report<br />to <span>real response.</span></h2></div>
          <p>Good civic communication shouldn't feel like a maze. It should feel like a clear next step.</p>
        </div>
        <div className="steps-grid">
          {steps.map(({ number, title, copy, icon: Icon }) => (
            <article className="step-card" data-reveal key={number}>
              <div className="step-top"><span>{number}</span><Icon size={23} strokeWidth={1.7} /></div>
              <h3>{title}</h3><p>{copy}</p>
              <div className="step-bottom"><span>STEP {number}</span><ChevronRight size={16} /></div>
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
          <h2 className="section-title">A report should never get <span>lost in the loop.</span></h2>
          <p>Every submission gets a reference point. Citizens can follow status changes, understand what happens next, and see when an issue is resolved.</p>
          <div className="tracking-benefits">
            <div><span><Check size={14} /></span> A unique reference ID for every report</div>
            <div><span><Check size={14} /></span> Clear status updates and notifications</div>
            <div><span><Check size={14} /></span> A visible trail from report to resolution</div>
          </div>
          <a className="inline-link" href="#citizen">See the citizen experience <ArrowUpRight size={15} /></a>
        </div>
        <div className="tracking-window" data-reveal>
          <div className="tracking-window-top"><div><span className="window-label">CITIZEN WORKSPACE / SAMPLE</span><h3>Complaint activity</h3></div><span className="window-ref">#CS–0248</span></div>
          <div className="tracking-subject">
            <div className="subject-icon"><Lightbulb size={21} /></div>
            <div><strong>Streetlight not working</strong><span><MapPin size={12} /> Ward 12 · Sample location</span></div>
            <span className="subject-priority">MEDIUM</span>
          </div>
          <div className="timeline">
            <div className="timeline-row is-complete"><div className="timeline-node"><Check size={11} /></div><div><b>Report submitted</b><small>We've received your complaint.</small></div><time>10:42 AM</time></div>
            <div className="timeline-row is-active"><div className="timeline-node"><i /></div><div><b>Pending review</b><small>Awaiting municipal assessment.</small></div><span className="current-label">CURRENT</span></div>
            <div className="timeline-row is-next"><div className="timeline-node" /><div><b>In progress</b><small>The assigned team begins the work.</small></div></div>
            <div className="timeline-row is-next"><div className="timeline-node" /><div><b>Resolved</b><small>You'll be notified when it's complete.</small></div></div>
          </div>
          <div className="tracking-window-foot"><ShieldCheck size={15} /><span>Illustrative preview · updates stay connected to your report.</span></div>
        </div>
      </div>
    </section>
  );
}

function SmartReportingSection() {
  return (
    <section className="smart-section">
      <div className="container smart-card">
        <div className="smart-copy">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> SMARTER REPORTING</div>
          <h2>Make the first<br />report <span>count.</span></h2>
          <p>Photo-assisted reporting can help suggest an issue category, surface severity context, and turn an observation into a clearer report for review.</p>
          <div className="smart-pills"><span><Sparkles size={14} /> CATEGORY SUGGESTIONS</span><span><Activity size={14} /> PRIORITY CONTEXT</span></div>
        </div>
        <div className="analysis-card" data-reveal>
          <div className="analysis-header"><span><i /> REPORT ASSISTANT</span><span>CONCEPT PREVIEW</span></div>
          <div className="upload-zone"><div className="upload-illustration"><Construction size={48} strokeWidth={1.3} /></div><div><strong>Issue photo attached</strong><small>road-condition-sample.jpg · 2.4 MB</small></div><span className="upload-check"><Check size={13} /></span></div>
          <div className="analysis-result">
            <div className="analysis-label">SUGGESTED CATEGORY</div><strong>Road surface damage</strong>
            <div className="analysis-meta"><span>SEVERITY CONTEXT</span><b>REVIEW REQUIRED</b></div>
          </div>
          <div className="analysis-foot"><ShieldCheck size={14} /> Citizen confirms all suggested details before submission.</div>
        </div>
      </div>
    </section>
  );
}

function PortalsSection() {
  return (
    <section className="portals-section section-pad" id="citizen">
      <div className="container">
        <div className="eyebrow"><span className="eyebrow-dot" /> ONE CITY. TWO CONNECTED EXPERIENCES.</div>
        <div className="portals-heading"><h2 className="section-title">Better together.<br /><span>Clearer at every step.</span></h2><p>A shared civic process designed around the people who report issues and the teams who respond.</p></div>
        <div className="portal-grid">
          <article className="portal-card citizen-card" data-reveal>
            <div className="portal-top"><span>01 / FOR RESIDENTS</span><span className="portal-icon"><MessageCircle size={20} /></span></div>
            <div className="portal-art citizen-art"><div className="art-circle art-circle-one" /><div className="art-circle art-circle-two" /><div className="art-ui"><span>YOUR REPORT</span><b>Make your voice count.</b><small>Report · Track · Stay informed</small><ArrowUpRight size={18} /></div></div>
            <h3>The citizen portal</h3><p>Report issues, revisit your complaint history, and receive clear updates as the city responds.</p>
            <span className="portal-status">CITIZEN WORKSPACE · NEXT PHASE</span>
          </article>
          <article className="portal-card admin-card" id="admin" data-reveal>
            <div className="portal-top"><span>02 / FOR CITY TEAMS</span><span className="portal-icon"><ShieldCheck size={20} /></span></div>
            <div className="portal-art admin-art"><div className="admin-dashboard-art"><div className="admin-art-sidebar"><i /><i /><i /><i /></div><div className="admin-art-main"><span>OPERATIONS OVERVIEW</span><div className="admin-art-metrics"><i /><i /><i /></div><div className="admin-art-list"><i /><i /><i /></div></div></div></div>
            <h3>The admin workspace</h3><p>Review reports, manage status changes, record rejection reasons, and monitor issue trends.</p>
            <span className="portal-status">ADMIN WORKSPACE · NEXT PHASE</span>
          </article>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div><Brand footer /><p>A clearer connection between citizens and city services.</p></div>
        <div className="footer-message">CITIES MOVE<br /><span>WHEN PEOPLE DO.</span></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 CIVIC / SIGNAL · SMART CITY COMPLAINT PLATFORM</span><a href="#top">BACK TO TOP ↑</a></div>
    </footer>
  );
}

export default function App() {
  const rootRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1.3 });
    const raf = (time) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(".hero-eyebrow", { y: 16, autoAlpha: 0, duration: 0.55 })
        .from(".hero-title .hero-line", { yPercent: 115, rotate: 1.5, duration: 0.82, stagger: 0.12 }, "-=0.22")
        .from(".hero-copy, .hero-actions, .hero-assurance", { y: 18, autoAlpha: 0, duration: 0.62, stagger: 0.1 }, "-=0.45")
        .from(".hero-visual", { y: 25, autoAlpha: 0, scale: 0.985, duration: 0.9 }, "-=0.7");

      gsap.utils.toArray("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 28,
          autoAlpha: 0,
          duration: 0.72,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });

      gsap.from(".trust-item", {
        y: 16,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.12,
        scrollTrigger: { trigger: ".trust-strip", start: "top 85%", once: true },
      });

      gsap.fromTo(".map-route", { strokeDashoffset: 520 }, { strokeDashoffset: 0, duration: 2, ease: "power2.inOut", delay: 0.6 });
      gsap.to(".map-marker", { y: -7, duration: 1.6, repeat: -1, yoyo: true, stagger: 0.24, ease: "sine.inOut" });
      gsap.to(".floating-report-card", { y: -8, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, rootRef);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      context.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div ref={rootRef} className="app-shell">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <IssuesSection />
        <StepsSection />
        <TrackingSection />
        <SmartReportingSection />
        <PortalsSection />
      </main>
      <Footer />
    </div>
  );
}