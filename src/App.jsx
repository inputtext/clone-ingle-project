import { useEffect, useState } from "react";
import {
  Activity,
  ArrowDown,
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
  ShieldCheck,
  Sparkles,
  Trash2,
  Trees,
  Waves,
  X,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const reportTypes = [
  {
    number: "01",
    title: "Roads & footpaths",
    description: "Potholes, damaged pavements and unsafe crossings.",
    icon: Construction,
    className: "issue-road",
  },
  {
    number: "02",
    title: "Waste & sanitation",
    description: "Overflowing bins, litter and uncollected waste.",
    icon: Trash2,
    className: "issue-waste",
  },
  {
    number: "03",
    title: "Water & drainage",
    description: "Leaks, waterlogging and blocked drains.",
    icon: Droplets,
    className: "issue-water",
  },
  {
    number: "04",
    title: "Street lighting",
    description: "Dark streets, damaged lights and unsafe public areas.",
    icon: Lightbulb,
    className: "issue-light",
  },
  {
    number: "05",
    title: "Public spaces",
    description: "Parks, footpaths and shared neighbourhood spaces.",
    icon: Trees,
    className: "issue-parks",
  },
  {
    number: "06",
    title: "Other civic issues",
    description: "Something else that needs the city's attention.",
    icon: Waves,
    className: "issue-other",
  },
];

const steps = [
  {
    number: "01",
    title: "Make it visible.",
    body: "Share what is happening, add a photo, and tell us where the issue is.",
    icon: FileCheck2,
  },
  {
    number: "02",
    title: "Get it to the right desk.",
    body: "Reports can be categorised, given a severity context, and routed for municipal review. A built-in civic assistant can also answer common reporting questions.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Follow every step.",
    body: "Use your complaint ID to see updates, from review to action and resolution.",
    icon: Activity,
  },
];

function CityMapArtwork() {
  return (
    <div className="city-map-art" aria-label="Illustrated city map with highlighted civic locations" role="img">
      <div className="map-grid" />
      <svg className="map-drawing" viewBox="0 0 720 570" fill="none" aria-hidden="true">
        <rect x="22" y="20" width="676" height="530" rx="26" fill="#E9EDE4" />
        <path d="M-8 160L728 160M-8 328L728 328M-8 470L728 470M170 -10L170 580M365 -10L365 580M548 -10L548 580" stroke="#FCFCF8" strokeWidth="38" />
        <path d="M-8 160L728 160M-8 328L728 328M-8 470L728 470M170 -10L170 580M365 -10L365 580M548 -10L548 580" stroke="#D7DDD3" strokeWidth="1.5" strokeDasharray="5 9" />
        <path d="M35 40H140V122H35V40ZM201 42H330V126H201V42ZM397 40H515V126H397V40ZM574 42H675V126H574V42Z" fill="#DBE4D7" />
        <path d="M42 202H140V294H42V202ZM203 202H330V294H203V202ZM395 204H514V294H395V204ZM575 202H674V294H575V202Z" fill="#E0E7DB" />
        <path d="M42 356H139V435H42V356ZM204 354H331V435H204V354ZM397 355H511V434H397V355ZM578 355H673V435H578V355Z" fill="#DFE6DC" />
        <path d="M42 493H140V535H42V493ZM203 492H331V535H203V492ZM399 493H514V535H399V493ZM576 492H674V535H576V492Z" fill="#DEE7DB" />
        <path d="M402 366C427 344 469 344 494 365C519 387 517 416 494 438C472 459 431 457 409 436C386 415 381 386 402 366Z" fill="#C9D9BE" />
        <path d="M411 383C428 365 462 365 481 383C499 401 492 424 474 437C455 450 428 443 414 427C400 412 398 397 411 383Z" fill="#B7CBAA" />
        <path d="M67 390L110 390M67 405L110 405M67 420L110 420" stroke="#B8C9B2" strokeWidth="4" strokeLinecap="round" />
        <path d="M230 230H303M230 248H286M230 266H302" stroke="#C4D0C0" strokeWidth="5" strokeLinecap="round" />
        <path d="M422 72H488M422 91H480M422 110H470" stroke="#C3D0BF" strokeWidth="5" strokeLinecap="round" />
        <path d="M598 225H649M598 243H635" stroke="#C3D0BF" strokeWidth="5" strokeLinecap="round" />
        <path d="M88 89C128 125 150 152 190 190C243 240 299 265 365 267C431 269 463 304 479 360C494 414 531 441 604 460" stroke="#F5F7EF" strokeWidth="12" strokeLinecap="round" />
        <path className="map-route" d="M88 89C128 125 150 152 190 190C243 240 299 265 365 267C431 269 463 304 479 360C494 414 531 441 604 460" stroke="#3E735F" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 9" />
        <circle cx="88" cy="89" r="9" fill="#3E735F" stroke="#F5F7EF" strokeWidth="5" />
        <circle cx="604" cy="460" r="9" fill="#3E735F" stroke="#F5F7EF" strokeWidth="5" />
      </svg>
      <div className="map-label label-north">NORTH WARD</div>
      <div className="map-label label-park">RIVERFRONT PARK</div>
      <div className="map-pin map-pin-one"><span /><MapPin size={19} /></div>
      <div className="map-pin map-pin-two"><span /><MapPin size={19} /></div>
      <div className="map-pin map-pin-three"><span /><MapPin size={19} /></div>
      <div className="map-status-card">
        <div className="status-card-top">
          <span className="status-dot" />
          <span>REPORT PREVIEW</span>
          <span className="status-card-date">TODAY · 10:42</span>
        </div>
        <div className="status-card-body">
          <div className="status-icon"><Lightbulb size={18} /></div>
          <div>
            <strong>Streetlight outage</strong>
            <span>Ward 12 · Example report</span>
          </div>
          <span className="status-pill">RECEIVED</span>
        </div>
        <div className="status-card-footer"><span>REPORT ID</span><b>CS–0248</b></div>
      </div>
      <div className="map-floating-note">
        <div className="note-icon"><ShieldCheck size={16} /></div>
        <div><b>Visible by design.</b><span>Every report has a trail.</span></div>
      </div>
      <div className="map-compass"><span>N</span><ArrowUpRight size={15} /></div>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#top" aria-label="Civic Signal home" onClick={closeMenu}>
          <span className="brand-mark"><Activity size={17} strokeWidth={2.5} /></span>
          <span>CIVIC<span className="brand-slash">/</span>SIGNAL</span>
        </a>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#issues" onClick={closeMenu}>What to report</a>
          <a href="#transparency" onClick={closeMenu}>Transparency</a>
          <a className="nav-admin" href="#access" onClick={closeMenu}>Admin access <ArrowUpRight size={14} /></a>
        </nav>
        <a className="button button-dark nav-cta" href="#access">Make a report <ArrowUpRight size={15} /></a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> CITIZEN-LED. CITY-READY.</div>
          <h1 className="hero-title">
            <span className="title-line">A better city</span>
            <span className="title-line title-line-italic">starts with</span>
            <span className="title-line title-line-accent">being heard<span className="title-period">.</span></span>
          </h1>
          <p className="hero-description">
            The small things that affect your everyday life deserve to be seen.
            Report local issues, follow what happens next, and help your
            neighbourhood move forward.
          </p>
          <div className="hero-actions">
            <a href="#access" className="button button-green">Raise your voice <ArrowUpRight size={17} /></a>
            <a href="#how-it-works" className="text-link">See how it works <ArrowRight size={16} /></a>
          </div>
          <div className="hero-footnote">
            <span className="footnote-avatars" aria-hidden="true"><i>c</i><i>+</i><i>n</i></span>
            <span>A clearer line between citizens and city services.</span>
          </div>
        </div>
        <div className="hero-visual-wrap">
          <div className="visual-index"><span>01</span><i /> A CITY, IN VIEW</div>
          <CityMapArtwork />
          <div className="visual-caption"><span>FIG. 01</span><span>ISSUES ARE LOCAL. ACTION SHOULD BE TOO.</span></div>
        </div>
      </div>
      <a className="scroll-cue" href="#intro"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
    </section>
  );
}

function IntroSection() {
  return (
    <section className="intro-section section-pad" id="intro">
      <div className="container intro-grid">
        <div className="eyebrow reveal"><span className="eyebrow-line" /> THE CIVIC CONNECTION</div>
        <div className="intro-content">
          <h2 className="section-heading reveal">
            Your street is part of <span className="serif-accent">the bigger picture.</span>
          </h2>
          <div className="intro-bottom reveal">
            <p>
              A broken streetlight. A blocked drain. Waste that never gets picked up.
              When everyday problems are easy to report and easier to follow, the
              whole city gets a better chance to respond.
            </p>
            <div className="intro-stamp"><span>BUILT AROUND</span><b>PEOPLE<br />FIRST.</b><span>NOT PAPERWORK.</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function IssueSection() {
  return (
    <section className="issues-section section-pad" id="issues">
      <div className="container">
        <div className="section-topline">
          <div>
            <div className="eyebrow reveal"><span className="eyebrow-line" /> WHAT NEEDS ATTENTION</div>
            <h2 className="section-heading reveal">A better city starts<br />with <span className="serif-accent">the everyday.</span></h2>
          </div>
          <p className="section-aside reveal">From the road you take to work to the park outside your home — give local issues a clear place to go.</p>
        </div>
        <div className="issues-grid">
          {reportTypes.map((item) => {
            const Icon = item.icon;
            return (
              <article className={"issue-card " + item.className} key={item.number} data-reveal>
                <div className="issue-card-top"><span>{item.number} / 06</span><ArrowUpRight size={17} /></div>
                <div className="issue-icon"><Icon size={23} strokeWidth={1.7} /></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
        <div className="issues-footnote reveal"><span className="footnote-star">✳</span> Not sure where it belongs? Start with what you see. The right category can be suggested during reporting.</div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="process-section section-pad" id="how-it-works">
      <div className="container">
        <div className="process-heading">
          <div>
            <div className="eyebrow eyebrow-light reveal"><span className="eyebrow-line" /> A SIMPLE WAY FORWARD</div>
            <h2 className="section-heading section-heading-light reveal">From a street corner<br />to <span className="serif-accent">a city response.</span></h2>
          </div>
          <div className="process-note reveal">
            <span className="process-note-mark"><MessageCircle size={18} /></span>
            <p>Good civic communication shouldn't feel like a maze. It should feel like a conversation with a clear next step.</p>
          </div>
        </div>
        <div className="steps-grid">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article className="step-card" key={step.number} data-reveal>
                <div className="step-top"><span>{step.number}</span><Icon size={22} strokeWidth={1.5} /></div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <div className="step-rule" />
              </article>
            );
          })}
        </div>
        <div className="process-bottomline"><span>LESS GUESSWORK.</span><span>MORE FOLLOW-THROUGH.</span><span>BETTER NEIGHBOURHOODS.</span></div>
      </div>
    </section>
  );
}

function TransparencySection() {
  return (
    <section className="transparency-section section-pad" id="transparency">
      <div className="container transparency-grid">
        <div className="transparency-copy">
          <div className="eyebrow reveal"><span className="eyebrow-line" /> NOTHING LOST IN THE LOOP</div>
          <h2 className="section-heading reveal">A report should never <span className="serif-accent">disappear</span> into a queue.</h2>
          <p className="transparency-description reveal">
            A unique complaint ID gives every issue a reference point. Citizens can
            follow status changes, while municipal teams get a clearer view of what
            needs attention.
          </p>
          <div className="transparency-points">
            <div className="transparency-point reveal"><span><Check size={14} /></span><p>One reference ID for every report</p></div>
            <div className="transparency-point reveal"><span><Check size={14} /></span><p>Clear updates at every stage</p></div>
            <div className="transparency-point reveal"><span><Check size={14} /></span><p>Resolution history that stays visible</p></div>
          </div>
        </div>
        <div className="tracking-preview reveal">
          <div className="tracking-preview-head">
            <div><span className="preview-label">CITIZEN VIEW · SAMPLE</span><h3>Complaint timeline</h3></div>
            <span className="preview-id">#CS–0248</span>
          </div>
          <div className="tracking-issue">
            <div className="tracking-thumb"><Lightbulb size={25} /></div>
            <div><b>Streetlight not working</b><span><MapPin size={12} /> Ward 12 · Sample location</span></div>
          </div>
          <div className="tracking-timeline">
            <div className="timeline-item is-done">
              <div className="timeline-marker"><Check size={12} /></div>
              <div><b>Report submitted</b><span>Complaint received for review</span></div>
              <time>10:42 AM</time>
            </div>
            <div className="timeline-item is-current">
              <div className="timeline-marker"><span /></div>
              <div><b>Under review</b><span>Awaiting municipal assessment</span></div>
              <span className="timeline-now">CURRENT</span>
            </div>
            <div className="timeline-item is-future">
              <div className="timeline-marker" />
              <div><b>In progress</b><span>Work assigned to a field team</span></div>
            </div>
            <div className="timeline-item is-future">
              <div className="timeline-marker" />
              <div><b>Resolved</b><span>Confirmation and closure</span></div>
            </div>
          </div>
          <div className="tracking-preview-foot"><ShieldCheck size={15} /><span>Status updates can notify citizens · rejection reasons stay visible</span></div>
        </div>
      </div>
    </section>
  );
}

function IntelligenceSection() {
  return (
    <section className="intelligence-section">
      <div className="container intelligence-card">
        <div className="intelligence-copy">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> BETTER INFORMATION. BETTER ACTION.</div>
          <h2>Make the first<br />report <span className="serif-accent">count.</span></h2>
          <p>Photo-assisted reporting can help identify an issue, suggest a category, and highlight its urgency — giving people a simpler starting point and teams more useful context.</p>
          <div className="intelligence-tags"><span><Sparkles size={13} /> SMART TRIAGE</span><span><Activity size={13} /> SEVERITY CONTEXT</span></div>
        </div>
        <div className="intelligence-visual">
          <div className="scan-frame">
            <div className="scan-corner corner-tl" /><div className="scan-corner corner-tr" /><div className="scan-corner corner-bl" /><div className="scan-corner corner-br" />
            <div className="scan-crosshair"><span /><i /></div>
            <div className="scan-overlay-label"><span className="status-dot" /> IMAGE ANALYSIS PREVIEW</div>
            <div className="scan-object"><Construction size={76} strokeWidth={0.8} /></div>
            <div className="scan-result">
              <div className="scan-result-top"><span>DETECTED ISSUE</span><span>01 / 03</span></div>
              <b>Road surface damage</b>
              <div className="scan-result-bottom"><span>Suggested priority</span><strong>REVIEW</strong></div>
            </div>
          </div>
          <span className="intelligence-caption">CONCEPTUAL AI-ASSISTED REPORTING</span>
        </div>
      </div>
    </section>
  );
}

function AccessSection() {
  return (
    <section className="access-section section-pad" id="access">
      <div className="container">
        <div className="access-heading">
          <div className="eyebrow reveal"><span className="eyebrow-line" /> ONE CITY. TWO SIDES OF ACTION.</div>
          <h2 className="section-heading reveal">A shared goal.<br /><span className="serif-accent">A clearer connection.</span></h2>
        </div>
        <div className="access-grid">
          <article className="access-card access-citizen reveal">
            <div className="access-card-head"><span>01 / FOR RESIDENTS</span><span className="access-icon"><MessageCircle size={19} /></span></div>
            <h3>Make your<br /><span className="serif-accent">voice count.</span></h3>
            <p>Report issues, keep your complaint ID close, revisit your history, and receive clear updates as the city responds.</p>
            <div className="access-card-foot"><span>THE CITIZEN EXPERIENCE</span><span className="coming-soon">COMING IN NEXT PHASE</span></div>
          </article>
          <article className="access-card access-admin reveal">
            <div className="access-card-head"><span>02 / FOR CITY TEAMS</span><span className="access-icon"><ShieldCheck size={19} /></span></div>
            <h3>Turn reports<br /><span className="serif-accent">into action.</span></h3>
            <p>Review incoming reports, search and filter by category or severity, use operational analytics, assign next steps, and keep every resolution accountable.</p>
            <div className="access-card-foot"><span>THE ADMIN WORKSPACE</span><span className="coming-soon">COMING IN NEXT PHASE</span></div>
          </article>
        </div>
        <div className="access-note reveal"><span className="access-note-dot" /> The public landing page is the first step. Citizen and admin workflows are planned next.</div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-block">
          <a className="brand brand-footer" href="#top"><span className="brand-mark"><Activity size={17} strokeWidth={2.5} /></span><span>CIVIC<span className="brand-slash">/</span>SIGNAL</span></a>
          <p>A more human way to make your city better.</p>
        </div>
        <div className="footer-links">
          <a href="#how-it-works">How it works <ArrowUpRight size={14} /></a>
          <a href="#issues">Reportable issues <ArrowUpRight size={14} /></a>
          <a href="#transparency">Transparency <ArrowUpRight size={14} /></a>
        </div>
        <div className="footer-mark">CITY<br />LIFE,<br /><span>BETTER.</span></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 CIVIC / SIGNAL · CONCEPT LANDING PAGE</span><span>DESIGNED FOR PEOPLE, BUILT FOR CITIES.</span><a href="#top">BACK TO TOP ↑</a></div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReducedMotion) {
      const lenis = new Lenis({
        duration: 1.12,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.4,
      });

      lenis.on("scroll", ScrollTrigger.update);
      const syncScroll = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(syncScroll);
      gsap.ticker.lagSmoothing(0);

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .fromTo(".hero-eyebrow", { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6 })
        .fromTo(".hero-title .title-line", { yPercent: 115, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 0.9, stagger: 0.12 }, "-=0.25")
        .fromTo(".hero-description, .hero-actions, .hero-footnote", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.12 }, "-=0.45")
        .fromTo(".hero-visual-wrap", { y: 30, autoAlpha: 0, scale: 0.985 }, { y: 0, autoAlpha: 1, scale: 1, duration: 1 }, "-=0.8");

      gsap.utils.toArray("[data-reveal]").forEach((element) => {
        gsap.fromTo(element, { y: 28, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });

      gsap.fromTo(".map-route", { strokeDashoffset: 360 }, {
        strokeDashoffset: 0,
        duration: 2.1,
        ease: "power2.inOut",
        delay: 0.6,
      });

      gsap.to(".map-pin-one", { y: -8, duration: 1.7, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".map-pin-two", { y: -6, duration: 2.1, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.3 });
      gsap.to(".map-pin-three", { y: -7, duration: 1.9, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.6 });

      return () => {
        gsap.ticker.remove(syncScroll);
        lenis.destroy();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    }

    return undefined;
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <IntroSection />
        <IssueSection />
        <ProcessSection />
        <TransparencySection />
        <IntelligenceSection />
        <AccessSection />
      </main>
      <Footer />
    </>
  );
}