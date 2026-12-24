import {
  Activity, ArrowRight, ArrowUpRight, ClipboardCheck, MapPin, RadioTower,
} from "lucide-react";
import "./sentry-inspired.css";

function Brand() {
  return (
    <a className="sentry-brand" href="/" aria-label="Civic Signal home">
      <span className="sentry-brand-mark"><Activity size={19} strokeWidth={2.1} /></span>
      <span>CIVIC <i>/</i> SIGNAL</span>
    </a>
  );
}

function SignalArtwork() {
  return (
    <div className="sentry-artwork" aria-label="Illustration of a connected city operations signal">
      <div className="sentry-art-glow" />
      <div className="sentry-art-grid" />
      <svg className="sentry-art-svg" viewBox="0 0 760 560" role="img" aria-labelledby="signal-art-title">
        <title id="signal-art-title">An isometric civic signal platform connecting city reports to municipal teams</title>
        <defs>
          <linearGradient id="slabTop" x1="15%" y1="0%" x2="90%" y2="100%">
            <stop offset="0" stopColor="#9fcaff" stopOpacity=".82" />
            <stop offset=".42" stopColor="#326dff" stopOpacity=".52" />
            <stop offset="1" stopColor="#1536c9" stopOpacity=".78" />
          </linearGradient>
          <linearGradient id="slabSide" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2f7cff" stopOpacity=".72" />
            <stop offset="1" stopColor="#071c8d" stopOpacity=".9" />
          </linearGradient>
          <linearGradient id="slabFront" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1748e9" stopOpacity=".7" />
            <stop offset="1" stopColor="#07124e" stopOpacity=".96" />
          </linearGradient>
          <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#d7eaff" stopOpacity="0" />
            <stop offset=".5" stopColor="#d7eaff" stopOpacity=".9" />
            <stop offset="1" stopColor="#74a9ff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="core" cx="50%" cy="45%" r="60%">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".24" stopColor="#b9d8ff" />
            <stop offset="1" stopColor="#438aff" stopOpacity=".12" />
          </radialGradient>
          <filter id="blueGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
          <filter id="softGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <pattern id="microGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="#d4e7ff" strokeOpacity=".19" strokeWidth=".7" />
          </pattern>
        </defs>

        {/* Base plane and its luminous edge */}
        <g className="sentry-layer-base">
        <polygon points="88,337 378,184 678,343 385,507" fill="#1244ef" opacity=".2" filter="url(#blueGlow)" />
        <polygon points="92,337 378,184 676,342 385,503" fill="#071e73" fillOpacity=".35" stroke="#74aaff" strokeOpacity=".32" strokeWidth="1.2" />
        <path d="M92 337L385 503L676 342" fill="none" stroke="#9bc7ff" strokeOpacity=".55" strokeWidth="1.4" />
        <path d="M92 337L385 503L676 342" fill="none" stroke="#60a0ff" strokeWidth="7" opacity=".25" filter="url(#softGlow)" />
        <path d="M238 259L526 412M380 184L385 503M524 260L235 420" stroke="#a4cbff" strokeOpacity=".14" strokeDasharray="3 8" />

                </g>

        {/* Lower floating layer */}
        <g className="sentry-layer-lower">
        <polygon points="173,313 379,204 592,316 385,431" fill="#0a237d" fillOpacity=".88" stroke="#76aaff" strokeOpacity=".6" strokeWidth="1.2" />
        <polygon points="173,313 385,431 385,452 173,335" fill="url(#slabFront)" stroke="#7bb0ff" strokeOpacity=".5" />
        <polygon points="385,431 592,316 592,338 385,452" fill="url(#slabSide)" stroke="#8dbdff" strokeOpacity=".55" />
        <path d="M174 334L385 452L592 338" stroke="#b5d6ff" strokeOpacity=".45" strokeWidth="1.1" />

                </g>

        {/* Main upper slab */}
        <g className="sentry-layer-upper">
        <polygon points="160,258 382,140 610,260 385,382" fill="#367cff" opacity=".2" filter="url(#blueGlow)" />
        <polygon points="160,258 382,140 610,260 385,382" fill="url(#slabTop)" stroke="#c1e0ff" strokeWidth="1.35" strokeOpacity=".9" />
        <polygon points="160,258 385,382 385,411 160,284" fill="url(#slabFront)" stroke="#75aaff" strokeOpacity=".72" strokeWidth="1.2" />
        <polygon points="385,382 610,260 610,289 385,411" fill="url(#slabSide)" stroke="#8fc0ff" strokeOpacity=".8" strokeWidth="1.2" />
        <polygon points="160,258 382,140 610,260 385,382" fill="url(#microGrid)" opacity=".86" />
        <path d="M160 258L385 382L610 260" fill="none" stroke="#e2f1ff" strokeOpacity=".7" strokeWidth="1.7" />
        <path d="M160 284L385 411L610 289" fill="none" stroke="#72aaff" strokeOpacity=".5" />

        {/* City grid etched into the surface */}
        <g stroke="#d3e7ff" strokeOpacity=".26" strokeWidth="1">
          <path d="M218 228L440 346M272 199L496 316M326 170L550 287" />
          <path d="M238 299L458 180M292 328L514 210M347 356L567 238" />
        </g>
        <g fill="#b8d8ff" fillOpacity=".9">
          <circle cx="273" cy="228" r="3" /><circle cx="382" cy="284" r="3" /><circle cx="488" cy="250" r="3" />
          <circle cx="329" cy="316" r="2.5" /><circle cx="438" cy="225" r="2.5" />
        </g>

                </g>

        {/* Signal core */}
        <g className="sentry-layer-core">
        <ellipse className="sentry-core-glow" cx="385" cy="258" rx="66" ry="35" fill="#79b5ff" opacity=".55" filter="url(#blueGlow)" />
        <path d="M385 191L430 215V273L385 298L340 273V215Z" fill="#0d3fc4" fillOpacity=".55" stroke="#c8e3ff" strokeOpacity=".82" />
        <path d="M385 191L430 215L385 239L340 215Z" fill="#a8d1ff" fillOpacity=".45" stroke="#e4f1ff" strokeOpacity=".8" />
        <path d="M340 215V273L385 298V239Z" fill="#1748cc" fillOpacity=".55" stroke="#90c2ff" strokeOpacity=".72" />
        <path d="M430 215V273L385 298V239Z" fill="#0a2b9d" fillOpacity=".8" stroke="#9bcaff" strokeOpacity=".68" />
        <circle className="sentry-core-light" cx="385" cy="239" r="18" fill="url(#core)" />
        <circle className="sentry-core-node" cx="385" cy="239" r="6" fill="#fff" />
        <circle className="sentry-core-ring" cx="385" cy="239" r="29" fill="none" stroke="#d9ecff" strokeOpacity=".58" />
        <path className="sentry-signal-beam" d="M385 198V161" stroke="url(#beam)" strokeWidth="1.5" />
        <circle cx="385" cy="157" r="4" fill="#fff" filter="url(#softGlow)" />
        <circle cx="385" cy="157" r="2" fill="#fff" />

                </g>

        {/* Report connections and beacons */}
        <g className="sentry-connection-lines" fill="none" stroke="#bbdcff" strokeWidth="1.15" strokeOpacity=".85">
          <path d="M189 235L119 197L74 197" strokeDasharray="3 5" />
          <path d="M580 228L645 192L696 192" strokeDasharray="3 5" />
          <path d="M526 342L628 396L691 396" strokeDasharray="3 5" />
          <path d="M244 354L160 405L101 405" strokeDasharray="3 5" />
        </g>
        <g className="sentry-beacon-points">
          <circle className="sentry-beacon-glow" cx="189" cy="235" r="10" fill="#4c91ff" opacity=".4" filter="url(#softGlow)" />
          <circle cx="189" cy="235" r="4" fill="#d8ebff" />
          <circle className="sentry-beacon-glow" cx="580" cy="228" r="10" fill="#4c91ff" opacity=".4" filter="url(#softGlow)" />
          <circle cx="580" cy="228" r="4" fill="#fff" />
          <circle className="sentry-beacon-glow" cx="526" cy="342" r="8" fill="#4c91ff" opacity=".4" filter="url(#softGlow)" />
          <circle cx="526" cy="342" r="3" fill="#d8ebff" />
          <circle className="sentry-beacon-glow" cx="244" cy="354" r="8" fill="#4c91ff" opacity=".4" filter="url(#softGlow)" />
          <circle cx="244" cy="354" r="3" fill="#d8ebff" />
        </g>

        {/* Floating label plates */}
        <g fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="1.2" fill="#e3f0ff">
          <text x="20" y="186">WARD 12</text>
          <text x="638" y="178">LIVE REPORT</text>
          <text x="637" y="414">CITY RESPONSE</text>
          <text x="35" y="426">CIVIC SIGNAL</text>
        </g>
        <g stroke="#cae3ff" strokeOpacity=".5" strokeWidth=".8">
          <path d="M20 192H74M638 184H700M637 420H696M35 432H100" />
        </g>
        <g fill="#c5e0ff">
          <circle cx="73" cy="197" r="2.5" /><circle cx="696" cy="192" r="2.5" /><circle cx="691" cy="396" r="2.5" /><circle cx="101" cy="405" r="2.5" />
        </g>
      </svg>
      <div className="sentry-art-caption"><span><i /> CITY SIGNAL NETWORK</span><span>21.1458° N&nbsp; 79.0882° E</span></div>
    </div>
  );
}

const featureCards = [
  { id: "01", title: "See it clearly.", copy: "Capture the issue with a photo, a precise location and the context your city team needs.", icon: MapPin, tone: "blue" },
  { id: "02", title: "Send it to the right team.", copy: "Every report is organised by issue type and severity, ready for the people responsible.", icon: RadioTower, tone: "violet" },
  { id: "03", title: "Know what happens next.", copy: "Follow every status change from received to in progress, resolved or rejected.", icon: ClipboardCheck, tone: "cyan" },
  { id: "04", title: "Make patterns visible.", copy: "City teams can see recurring issues, urgent wards and where attention is needed.", icon: Activity, tone: "orange" },
];

function FeatureIllustration({ index }) {
  if (index === 0) {
    return <svg viewBox="0 0 220 150" aria-hidden="true"><path d="M33 112L111 68L190 112L111 148Z" /><path d="M33 91L111 47L190 91L111 127Z" /><path d="M33 70L111 26L190 70L111 106Z" /><path d="M88 42L111 29L134 42L111 55Z" /><circle cx="111" cy="67" r="10" /><path d="M111 77V96" /></svg>;
  }
  if (index === 1) {
    return <svg viewBox="0 0 220 150" aria-hidden="true"><path d="M30 43L91 76L91 110L30 77Z" /><path d="M91 76L150 42L150 76L91 110Z" /><path d="M91 76L91 110" /><path d="M150 42L184 61L184 95L150 76Z" /><path d="M30 43L91 10L150 42" /><path d="M60 60L60 93M121 59L121 93" /><path d="M150 59L184 42" /><path d="M184 95L201 105" /></svg>;
  }
  if (index === 2) {
    return <svg viewBox="0 0 220 150" aria-hidden="true"><path d="M40 52L110 12L181 52L110 92Z" /><path d="M40 52V99L110 139L181 99V52" /><path d="M110 92V139" /><path d="M62 65L110 92L158 65" /><path d="M62 82L110 109L158 82" /><path d="M85 31L110 17L135 31" /><circle cx="110" cy="56" r="13" /><path d="M104 56L109 61L118 49" /></svg>;
  }
  return <svg viewBox="0 0 220 150" aria-hidden="true"><path d="M23 104C48 50 80 50 110 76S171 122 198 53" /><path d="M23 120C52 75 81 80 110 99S168 135 198 80" /><circle cx="23" cy="104" r="5" /><circle cx="110" cy="76" r="7" /><circle cx="198" cy="53" r="5" /><path d="M110 20V58M91 39L110 20L129 39" /><path d="M110 92V137" /><path d="M90 119L110 137L130 119" /></svg>;
}

function OperationsMockup({ navigate }) {
  return (
    <div className="sentry-dashboard-composition">
      <div className="sentry-dashboard-main">
        <div className="sentry-window-top"><span><i /><i /><i /></span><b>WARD PERFORMANCE / 2026</b><span className="sentry-window-chip">ILLUSTRATIVE DATA</span></div>
        <div className="sentry-dashboard-head">
          <div><span className="sentry-small-label">CITY OPERATIONS / NAGPUR</span><h3>Every report tells a story.</h3></div>
          <div className="sentry-live"><i /> LIVE OVERVIEW</div>
        </div>
        <div className="sentry-dashboard-metrics">
          <div><small>TOTAL REPORTS</small><strong>3,482</strong><em>+12.8% this month</em></div>
          <div><small>RESOLUTION RATE</small><strong>75.8%</strong><em>+8.4% this quarter</em></div>
          <div><small>ACTIVE WARDS</small><strong>08</strong><em>City-wide coverage</em></div>
        </div>
        <div className="sentry-analytics-grid">
          <div className="sentry-chart-panel">
            <div className="sentry-panel-head"><span>REPORT ACTIVITY</span><small>JAN — SEP 2026</small></div>
            <svg viewBox="0 0 600 200" preserveAspectRatio="none" role="img" aria-label="Illustrative monthly civic report trend chart">
              <defs><linearGradient id="areaBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f8cff" stopOpacity=".26"/><stop offset="1" stopColor="#5f8cff" stopOpacity="0"/></linearGradient></defs>
              {[40,85,130,175].map((y) => <line key={y} x1="20" y1={y} x2="590" y2={y} />)}
              <path className="sentry-chart-area" d="M20 138C58 130 70 76 112 91S160 148 206 111S269 57 302 76S351 140 398 99S460 44 494 63S549 95 590 27V180H20Z" />
              <path className="sentry-chart-line" d="M20 138C58 130 70 76 112 91S160 148 206 111S269 57 302 76S351 140 398 99S460 44 494 63S549 95 590 27" />
              <path className="sentry-chart-line sentry-chart-line-violet" d="M20 157C60 165 80 116 112 128S170 167 206 145S268 97 302 119S360 161 398 135S457 102 494 121S556 139 590 91" />
              <g className="sentry-chart-axis"><text x="20" y="196">JAN</text><text x="160" y="196">MAR</text><text x="300" y="196">MAY</text><text x="440" y="196">JUL</text><text x="590" y="196" textAnchor="end">SEP</text></g>
            </svg>
            <div className="sentry-chart-legend"><span><i /> Reports received</span><span><i /> Reports resolved</span></div>
          </div>
          <div className="sentry-ward-panel">
            <div className="sentry-panel-head"><span>WARD STATUS</span><small>08 WARDS</small></div>
            {["Dharampeth","Laxmi Nagar","Civil Lines","Sadar","Manish Nagar"].map((ward,index) => <div className="sentry-ward-row" key={ward}><span>{ward}</span><i><b style={{width:[86,64,73,48,92][index]+"%"}} /></i><small>{[86,64,73,48,92][index]}%</small></div>)}
          </div>
        </div>
      </div>
      <aside className="sentry-digest-card">
        <div className="sentry-digest-top"><span>OPERATIONS DIGEST</span><span>•••</span></div>
        <h4>What needs attention.</h4>
        <p>Priority reports from across the city.</p>
        <div className="sentry-digest-item"><span className="sentry-digest-dot dot-red" /><span><b>Streetlight outage</b><small>Ward 12 · High priority</small></span><em>NEW</em></div>
        <div className="sentry-digest-item"><span className="sentry-digest-dot dot-amber" /><span><b>Waste collection delayed</b><small>Ward 06 · Medium priority</small></span><em>OPEN</em></div>
        <div className="sentry-digest-item"><span className="sentry-digest-dot dot-blue" /><span><b>Drainage inspection</b><small>Ward 03 · In progress</small></span><em>ACTIVE</em></div>
        <button type="button" className="sentry-digest-link" onClick={() => navigate("/portal/admin/login")}>Explore admin workspace <ArrowUpRight size={13} /></button>
      </aside>
    </div>
  );
}

export default function SentryInspiredLanding({ navigate, appRef }) {
  return (
    <div className="sentry-site" ref={appRef}>
      <header className="sentry-header">
        <div className="sentry-header-inner">
          <Brand />
          <nav className="sentry-nav" aria-label="Main navigation">
            <a href="#how-it-works">How it works</a>
            <a href="#what-to-report">What to report</a>
            <a href="#transparency">Transparency</a>
            <a href="/portal/admin/login" onClick={(event) => { event.preventDefault(); navigate("/portal/admin/login"); }}>For city teams <ArrowUpRight size={13} /></a>
          </nav>
          <button className="sentry-header-cta" onClick={() => navigate("/portal/report")}>Make a report <ArrowUpRight size={15} /></button>
          <button className="sentry-mobile-menu" aria-label="Open navigation" onClick={(event) => event.currentTarget.nextElementSibling?.classList.toggle("is-open")}><span /><span /></button>
          <nav className="sentry-mobile-nav">
            <a href="#how-it-works">How it works</a>
            <a href="#what-to-report">What to report</a>
            <a href="#transparency">Transparency</a>
            <a href="/portal/admin/login" onClick={(event) => { event.preventDefault(); navigate("/portal/admin/login"); }}>For city teams</a>
            <button onClick={() => navigate("/portal/report")}>Make a report <ArrowUpRight size={14} /></button>
          </nav>
        </div>
      </header>

      <main>
        <section className="sentry-hero">
          <div className="sentry-hero-gradient" />
          <div className="sentry-hero-inner">
            <div className="sentry-hero-copy">
              <div className="sentry-kicker"><span /> CITY SIGNAL / NAGPUR / 2026</div>
              <h1 className="sentry-title">
                <span className="sentry-title-line">Make your city</span>
                <span className="sentry-title-line">a little <em>better.</em></span>
              </h1>
              <p className="sentry-hero-lead">From the first report to the final response, bring citizens and city teams into one clear line of action.</p>
              <div className="sentry-hero-actions">
                <button className="sentry-primary-button" onClick={() => navigate("/portal/report")}>Report an issue <ArrowUpRight size={15} /></button>
                <a href="#how-it-works">See how it works <ArrowRight size={15} /></a>
              </div>
              <div className="sentry-hero-proof"><span><i /> ONE CITY. ONE CLEAR SIGNAL.</span><span>BUILT FOR EVERY NEIGHBOURHOOD.</span></div>
            </div>
            <SignalArtwork />
            <div className="sentry-hero-bottom">
              <div className="sentry-partner-label">ILLUSTRATIVE PRODUCT PREVIEW / CITY DATA</div>
              <div className="sentry-proof-stats"><span><b>08</b><small>WARDS IN VIEW</small></span><span><b>01</b><small>CONNECTED WORKFLOW</small></span><span><b>01</b><small>REPORT REFERENCE</small></span></div>
            </div>
          </div>
        </section>

        <section className="sentry-features" id="what-to-report">
          <div className="sentry-section-inner">
            <div className="sentry-section-heading" data-sentry-reveal>
              <div><span className="sentry-section-kicker">ONE PLACE FOR EVERY ISSUE</span><h2>Built for the issues<br />that actually <em>matter.</em></h2></div>
              <p>From the road outside your home to the park around the corner, give everyday issues a clear place to go.</p>
            </div>
            <div className="sentry-feature-grid" id="how-it-works">
              {featureCards.map(({id,title,copy,icon:Icon,tone},index)=>(
                <article className="sentry-feature-card" data-sentry-reveal key={id}>
                  <div className="sentry-feature-meta"><span>{id} / 04</span><ArrowUpRight size={14}/></div>
                  <div className={"sentry-feature-art sentry-tone-"+tone}>
                    <FeatureIllustration index={index}/>
                    <span className="sentry-feature-icon"><Icon size={17}/></span>
                  </div>
                  <h3>{title}</h3><p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sentry-transparency" id="transparency">
          <div className="sentry-section-inner">
            <div className="sentry-section-heading sentry-transparency-heading" data-sentry-reveal>
              <div><span className="sentry-section-kicker">CITY OPERATIONS / AT A GLANCE</span><h2>Your team already knows<br />something’s <em>wrong.</em></h2></div>
              <p>Make the signal visible. Give every report an owner, every update a place, and every neighbourhood a clearer picture of what happens next.</p>
            </div>
            <OperationsMockup navigate={navigate}/>
            <div className="sentry-bottom-cta" data-sentry-reveal>
              <div><span className="sentry-section-kicker">A BETTER CITY STARTS WITH BEING HEARD</span><h2>See something?<br /><em>Send the signal.</em></h2></div>
              <div><p>One report is a starting point. Clear follow-through is what makes the difference.</p><button className="sentry-primary-button sentry-light-button" onClick={() => navigate("/portal/login")}>Explore the platform <ArrowUpRight size={15}/></button></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="sentry-footer">
        <div className="sentry-footer-inner"><Brand/><span>© 2026 CIVIC / SIGNAL · A CLEARER CONNECTION TO YOUR CITY.</span><a href="/portal/login" onClick={(event)=>{event.preventDefault();navigate("/portal/login");}}>Open citizen workspace <ArrowUpRight size={13}/></a></div>
      </footer>
    </div>
  );
}
