import Boot from "../components/Boot";

// The whole page is static markup; only the behaviour modules are client-side.
export default function Page() {
  return (
    <>
      <Boot />

    <a className="skip-link" href="#top">Skip to content</a>
    <div className="prog" id="prog"></div>
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <symbol id="i0" viewBox="0 0 24 24">
          <path d="M5 7h14v9a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" />
          <path d="M5 7l2-3h10l2 3" />
          <path d="M9 12h6" />
        </symbol>
        <symbol id="i1" viewBox="0 0 24 24">
          <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
          <path d="M9 8h6M9 12h6" />
        </symbol>
        <symbol id="i2" viewBox="0 0 24 24">
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20c0-4 3-6 6-6s6 2 6 6" />
          <circle cx="17" cy="9" r="2.5" />
          <path d="M16 14c3 0 5 2 5 5" />
        </symbol>
        <symbol id="i3" viewBox="0 0 24 24">
          <circle cx="5" cy="12" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="19" cy="12" r="2" />
          <path d="M3 19h18" />
        </symbol>
        <symbol id="i4" viewBox="0 0 24 24">
          <path d="M4 4v16M20 4v16M4 9h16M4 15h16" />
          <rect x="7" y="5" width="3" height="4" />
          <rect x="13" y="11" width="4" height="4" />
        </symbol>
        <symbol id="i5" viewBox="0 0 24 24">
          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
          <path d="M12 8v5M12 16v.5" />
        </symbol>
        <symbol id="i6" viewBox="0 0 24 24">
          <ellipse cx="12" cy="9" rx="9" ry="3" />
          <path d="M12 12v8M8 20h8" />
        </symbol>
        <symbol id="i7" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </symbol>
        <symbol id="i8" viewBox="0 0 24 24">
          <circle cx="9" cy="10" r="5" />
          <circle cx="16" cy="14" r="4" />
        </symbol>
        <symbol id="i9" viewBox="0 0 24 24">
          <rect x="3" y="7" width="18" height="10" rx="2" />
          <circle cx="12" cy="12" r="2.5" />
        </symbol>
        <symbol id="i10" viewBox="0 0 24 24">
          <path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" />
        </symbol>
        <symbol id="i11" viewBox="0 0 24 24">
          <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" />
          <path d="M10 21h4" />
        </symbol>
        <symbol id="i12" viewBox="0 0 24 24">
          <rect x="3" y="7" width="14" height="10" rx="2" />
          <path d="M17 11l4-2v6l-4-2" />
        </symbol>
        <symbol id="i13" viewBox="0 0 24 24">
          <rect x="7" y="7" width="10" height="10" rx="1" />
          <path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" />
        </symbol>
        <symbol id="i14" viewBox="0 0 24 24">
          <rect x="7" y="3" width="10" height="18" rx="2" />
          <path d="M11 18h2" />
        </symbol>
      </defs>
    </svg>
    <header id="hd"><div className="w">
     <div className="navbar">
      <a className="logo" href="#top"><img src="https://res.cloudinary.com/doqbjnliq/image/upload/v1794996001/logo-black_acmx2e.png" alt="VSAAS Surveillance" /></a>
      <nav className="navlinks" id="nl" aria-label="Main"><span className="nbg" id="nbg"></span><a href="#about">About</a><a href="#features">AI features</a><a href="#industries">Industries</a><a href="#pricing">Pricing</a><a href="#resources">Resources</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></nav>
      <div className="nright"><span className="livedot"><i></i>Live</span><a className="btn nbtn" href="#contact">Request a demo <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
       <button className="burger" id="bgr" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button></div>
     </div>
     <div className="mmenu" id="mm"><a href="#about">About</a><a href="#features">AI features</a><a href="#industries">Industries</a><a href="#pricing">Pricing</a><a href="#resources">Resources</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></div>
    </div></header>

    <main id="top">
      <section className="hero" id="home">
        <div className="hero-glow" aria-hidden="true"></div><div className="cg" id="cg" aria-hidden="true"></div>
        <div className="aib" aria-hidden="true"><canvas id="fx"></canvas></div>
        <div className="w">
          <div className="hg">
            <div>
              <span className="kick">Made for Indian retail · works on your existing CCTV</span
              >
              <h1>Stop the loss before it <em id="rot">leaves the store.</em></h1>
              <p className="sub">
                VSAAS turns the cameras you already own into an always-alert
                security team. It notices the moment an item slips into a
                pocket, catches billing gaps and idle zones, and sends your
                staff a short clip within seconds.
              </p>
              <div className="cta">
                <a className="btn wh" href="#contact">Request a demo</a
                ><a className="btn ol" href="#features">Watch AI in action</a>
              </div>
              <div className="pills">
                <span>Works on existing CCTV</span
                ><span>No facial recognition</span
                ><span>Runs on site, syncs online</span
                ><span>Multi-store dashboard</span>
              </div>
            </div>
            <div className="scene" role="group" aria-label="Simulated detection: a shopper pockets an item and the system raises an alert">
              <canvas id="cv" width="560" height="640" aria-label="Simulated store camera: shopper takes an item and puts it in a pocket"></canvas>
              <div className="fchip f1" aria-hidden="true"><i>✓</i><div>Billing Guard<b>Counter 2 · all items scanned</b></div></div>
    <div className="fchip f2" aria-hidden="true"><i>3</i><div>Queue Insights<b>3 waiting · 2 min avg</b></div></div>
    <div className="chip" id="chip">
                Alert delivered to 3 phones in 4 s
              </div>
              <div className="ac" id="ac" aria-live="polite">
                <div className="ico">!</div>
                <div>
                  <b>Item concealment detected</b
                  ><span>Aisle 2 · Camera 03 · 96% confidence</span>
                  <div id="acb">
                    <button>Review clip</button><button>False alarm</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="hstats">
            <div>
              <b><i data-n="10" data-s=" s">0</i></b
              ><span>target time from event to alert</span>
            </div>
            <div>
              <b><i data-n="90" data-s="%+">0</i></b
              ><span>target detection accuracy</span>
            </div>
            <div>
              <b><i data-n="3" data-s=" days">0</i></b
              ><span>target time to go live per store</span>
            </div>
            <div><b>24/7</b><span>monitoring, no breaks</span></div>
          </div>
          <div className="ticker" aria-label="Sample live status"><span><i></i><b>LIVE</b></span><span>Sellur · Store 04</span><span><b>46 / 48</b> cameras online</span><span><i className="r"></i><b>2</b> alerts today</span><span>Last alert 14:32</span></div>
    <p className="note">
            Simulated scene and target figures for concept review. Replace with
            measured pilot results before launch.
          </p>
        </div>
        <div className="hero-fade" aria-hidden="true"></div><div className="bounce" aria-hidden="true">
          <svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" opacity=".7">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      <section id="realtime" className="s-navy rt"><div className="w rt-grid">
     <div className="rv">
      <span className="pill">Real footage · live detection</span>
      <h2 className="big">Watch a loss happen. <span className="gtext">And get caught.</span></h2>
      <p className="lead">Real CCTV framing, read frame by frame. Watch the timeline light up as the shopper enters, picks, conceals, and the alert reaches your staff before they reach the door.</p>
      <ol className="rt-steps" id="rtSteps">
       <li><span className="n">01</span><div><b>Shopper enters the aisle</b><small>Person detected and tracked, face stays blurred</small></div></li>
       <li><span className="n">02</span><div><b>Item picked from the shelf</b><small>Hand and product movement read in real time</small></div></li>
       <li><span className="n">03</span><div><b>Concealment gesture</b><small>Pocket or bag motion scored at 96% confidence</small></div></li>
       <li className="alert"><span className="n">!</span><div><b>Alert sent to staff</b><small>Clip, reason and location on their phone in seconds</small></div></li>
      </ol>
      <div className="cta mt-7"><a className="btn wh" href="#contact">Request a demo</a><a className="btn ol" href="#resources">More clips</a></div>
     </div>
     <div className="rv">
      <div className="monitor">
       <span className="corner c1"></span><span className="corner c2"></span><span className="corner c3"></span><span className="corner c4"></span>
       <div className="live"><video src="https://res.cloudinary.com/doqbjnliq/video/upload/v1795076313/cctv_k0bdn4.mp4" poster="https://res.cloudinary.com/doqbjnliq/video/upload/so_0/v1795076313/cctv_k0bdn4.jpg" width="864" height="496" autoPlay muted loop playsInline preload="metadata" aria-label="CCTV footage: shopper conceals an item in a bag, flagged by VSAAS"></video>
    <div className="scanline"></div>
    <div className="hud"><span><span className="rec">REC</span> · CAM 03 · AISLE 2</span><span>SELLUR · STORE 04</span></div>
    <div className="rt-toast" id="rtToast"><div className="ico">!</div><div><b>Item concealment detected</b><span>96% confidence · alert sent to 3 phones</span></div></div>
    <div className="rt-bar" aria-hidden="true"><i id="rtFill"></i></div>
       </div>
      </div>
      <div className="rt-badges"><span>People blurred by default</span><span>Clip saved automatically</span><span>Timeline is illustrative</span></div>
     </div>
    </div></section>

      <div className="mq" aria-label="Sectors we support">
        <div>
          <span>Supermarkets</span><span>Kirana and convenience</span
          ><span>Pharmacies</span><span>Fashion and lifestyle</span
          ><span>Restaurants and cafés</span><span>Warehouses</span
          ><span>Banks and ATMs</span><span>Hospitals</span
          ><span>Jewellery</span><span>Supermarkets</span
          ><span>Kirana and convenience</span><span>Pharmacies</span
          ><span>Fashion and lifestyle</span><span>Restaurants and cafés</span
          ><span>Warehouses</span><span>Banks and ATMs</span
          ><span>Hospitals</span><span>Jewellery</span>
        </div>
      </div>

      <section id="about" className="s-white">
        <div className="w">
          <div className="split items-start">
            <div className="rv">
              <span className="pill">About VSAAS Surveillance</span>
              <h2 className="big">
                Profit rarely disappears in one big moment. <span className="hl">It leaks.</span>
              </h2>
              <p className="lead">
                Theft at the shelf, skipped scans at the counter, idle zones,
                missed cleaning, slow service. Cameras record all of it, but
                nobody can watch every feed. VSAAS Surveillance is an AI
                operations layer that watches continuously, understands what it
                sees and acts in real time, so every camera earns its place.
              </p>
              <div className="mcs">
                <div className="mc">
                  <small>MISSION</small>
                  <h3>Close the leaks</h3>
                  <p>
                    Stop losses in physical businesses with the cameras they
                    already have.
                  </p>
                </div>
                <div className="mc">
                  <small>VISION</small>
                  <h3>The AI layer for every store</h3>
                  <p>
                    Intelligent security for businesses of every size across
                    India.
                  </p>
                </div>
                <div className="mc">
                  <small>BELIEFS</small>
                  <h3>Footage should earn its keep</h3>
                  <p>
                    Better vision, not new hardware. Privacy by design, always.
                  </p>
                </div>
              </div>
            </div>
            <div className="leak rv" id="lkw"><div className="seal" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="sp" d="M60,60 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0" /></defs><circle cx="60" cy="60" r="59" fill="#2f6bff" /><text fontSize="10" fontWeight="700" fill="#fff" letterSpacing="1.5" fontFamily="Inter,sans-serif"><textPath href="#sp">BUILT FOR INDIAN RETAIL • EXISTING CCTV • </textPath></text><circle cx="60" cy="60" r="17" fill="none" stroke="#fff" strokeWidth="3" /><circle cx="60" cy="60" r="6.5" fill="#22d3ee" /></svg></div>
              <svg viewBox="0 0 680 330" role="img" aria-label="Animated diagram: revenue leaking through four gaps, which VSAAS plugs">
                <rect id="wat" x="154" y="44" width="372" height="172" rx="14" />
                <path className="bk" d="M150 40V200a20 20 0 0 0 20 20H510a20 20 0 0 0 20-20V40" />
                <text x="340" y="140" textAnchor="middle" style={{ font: "800 28px \"Inter\", sans-serif", fill: "#fff" }}>
                  REVENUE
                </text>
                <g id="lg2"></g>
              </svg>
              <p className="note" id="lkc">
                Without VSAAS, money leaks out quietly, a little at a time.
              </p>
              <button className="btn" id="lkb">Turn on VSAAS</button>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="s-grid">
        <div className="w">
          <div className="rv">
            <span className="pill">AI capabilities</span>
            <h2 className="big">
              Not just surveillance. An <span className="hl">AI command centre</span> for your floor.
            </h2>
            <p className="lead">
              Pick a business type to see the modules built for it. Each module
              is switched on per store.
            </p>
          </div>
          <div className="fgrid">
            <div className="hmw rv">
              <canvas id="hm" width="520" height="440" aria-label="Animated live floor map with footfall heat and staff coverage"></canvas>
              <div className="hml" id="hml"></div>
            </div>
            <div>
              <div className="tabs" id="ctabs" role="group" aria-label="Business type"></div>
              <div className="cards c2" id="cgrid"></div>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="s-grid pt-10">
        <div className="w">
          <div className="duo">
            <div className="rv">
              <span className="pill">Regain control</span>
              <h2 className="big sq">Alerts your team can act on in seconds.</h2>
              <p className="lead mt-[34px]">
                VSAAS reads body movement and behaviour, not faces. When a
                pattern linked to loss appears, staff receive a short clip with
                the reason and a confidence score, then confirm or dismiss it.
              </p>
              <ul className="ticks">
                <li>
                  Short evidence clip for every alert, with location and time
                </li>
                <li>Your confirmations teach the model your store</li>
                <li>
                  Works offline on site and syncs when the connection returns
                </li>
                <li>One dashboard for every branch, with role-based access</li>
              </ul>
            </div>
            <div className="privacy rv">
              <h3>Privacy built in</h3>
              <p className="lead">
                People are blurred by default. A manager can reveal footage only
                for a confirmed incident.
              </p>
              <canvas id="pv" width="520" height="220" aria-label="Privacy blur preview"></canvas>
              <div className="tog">
                <span id="pvl">Privacy blur is on</span
                ><button className="sw" id="sw" role="switch" aria-checked="true" aria-label="Privacy blur"></button>
              </div>
            </div>
          </div>
          <div className="flowrow rv">
            <div className="phone" aria-hidden="true">
              <div className="pt">9:41</div>
              <div className="pd">Thursday</div>
              <div className="notif">
                <div className="ni">!</div>
                <div>
                  <b>VSAAS · now</b>Possible concealment · Aisle 2
                  <div className="clip">
                    <div className="mv"><u></u></div>
                  </div>
                </div>
              </div>
              <div className="notif n2">
                <div className="ni">✓</div>
                <div><b>VSAAS · now</b>Staff on the way. Incident logged.</div>
              </div>
            </div>
            <svg viewBox="0 0 640 240" className="flow" role="img" aria-label="Camera feeds the on-site AI, which alerts a phone and your team">
              <path d="M80 110H560" stroke="var(--line)" strokeWidth="3" />
              <path className="dash" d="M80 110H560" />
              <circle cx="80" cy="110" r="36" fill="var(--sf)" />
              <circle cx="240" cy="110" r="36" fill="var(--sf)" />
              <circle cx="400" cy="110" r="36" fill="var(--sf)" />
              <circle cx="560" cy="110" r="36" fill="var(--sf)" />
              <use href="#i12" x="64" y="94" width="32" height="32" />
              <use href="#i13" x="224" y="94" width="32" height="32" />
              <use href="#i14" x="384" y="94" width="32" height="32" />
              <use href="#i2" x="544" y="94" width="32" height="32" />
              <text x="80" y="176">Camera</text>
              <text className="sm" x="80" y="196">your existing CCTV</text>
              <text x="240" y="176">On-site AI</text>
              <text className="sm" x="240" y="196">detects behaviour</text>
              <text x="400" y="176">Phone alert</text>
              <text className="sm" x="400" y="196">clip and reason</text>
              <text x="560" y="176">Your team</text>
              <text className="sm" x="560" y="196">confirm or dismiss</text>
              <circle r="7" fill="var(--amber)" stroke="none">
                <animateMotion dur="4s" repeatCount="indefinite" path="M80 110H560" />
              </circle>
            </svg>
          </div>
          <div className="steps2 rv">
            <div>
              <h3>Connect</h3>
              <p>Link existing IP cameras and recorders over RTSP or ONVIF.</p>
            </div>
            <div>
              <h3>Calibrate</h3>
              <p>
                Mark shelves, counters and staff-only zones on the live view.
              </p>
            </div>
            <div>
              <h3>Alert</h3>
              <p>
                Phones, WhatsApp and the control room get the clip and the
                reason.
              </p>
            </div>
            <div>
              <h3>Improve</h3>
              <p>Every confirmation sharpens accuracy for your store.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="industries" className="s-grid">
        <div className="w">
          <div className="rv">
            <span className="pill">Industries</span>
            <h2 className="big sq">
              From corner shops to hypermarkets. It <span className="hl">never blinks</span>.
            </h2>
          </div>
          <div className="tabs" id="itabs" role="group" aria-label="Industries" className="tabs mt-11"></div>
          <div className="sec">
            <div>
              <h3 id="it"></h3>
              <p className="lead" id="ix"></p>
              <ul id="il"></ul>
            </div>
            <div className="bars" id="ib"></div>
          </div>
          <div className="cards">
            <div className="card rv">
              <svg className="ic"><use href="#i12" /></svg>
              <h3>Monitor</h3>
              <p>Cut the cost and errors of watching screens manually.</p>
            </div>
            <div className="card rv">
              <svg className="ic"><use href="#i5" /></svg>
              <h3>Detect</h3>
              <p>Loitering, concealment and fake billing flagged live.</p>
            </div>
            <div className="card rv">
              <svg className="ic"><use href="#i8" /></svg>
              <h3>Analyse</h3>
              <p>Shelf engagement, shopper heatmaps and staff productivity.</p>
            </div>
            <div className="card rv">
              <svg className="ic"><use href="#i11" /></svg>
              <h3>Prevent</h3>
              <p>Step in before an incident becomes a financial loss.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="proof" className="s-navy">
        <div className="w">
          <div className="rv">
            <span className="pill">Proof</span>
            <h2 className="big">Built to cut <span className="hl">repeat losses</span>.</h2>
            <p className="lead">
              Placeholder figures for layout. Replace with VSAAS pilot data and
              case studies.
            </p>
          </div>
          <div className="proof">
            <div className="rings">
              <div className="ring">
                <svg viewBox="0 0 120 120">
                  <circle className="rt" cx="60" cy="60" r="48" />
                  <circle className="rf" cx="60" cy="60" r="48" data-p="90" /></svg
                ><b>90%+</b><span>detection accuracy (target)</span>
              </div>
              <div className="ring">
                <svg viewBox="0 0 120 120">
                  <circle className="rt" cx="60" cy="60" r="48" />
                  <circle className="rf" cx="60" cy="60" r="48" data-p="60" /></svg
                ><b>60%</b><span>fewer repeat incidents (target)</span>
              </div>
              <div className="ring">
                <svg viewBox="0 0 120 120">
                  <circle className="rt" cx="60" cy="60" r="48" />
                  <circle className="rf" cx="60" cy="60" r="48" data-p="100" /></svg
                ><b>24/7</b><span>cameras watched</span>
              </div>
            </div>
            <div className="chartbox">
              <svg viewBox="0 0 520 240" id="ch" role="img" aria-label="Illustrative chart of weekly incidents falling after go-live">
                <defs>
                  <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#3CC4D6" stopOpacity=".4" />
                    <stop offset="1" stopColor="#3CC4D6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line className="gl" x1="40" x2="500" y1="40" y2="40" />
                <line className="gl" x1="40" x2="500" y1="100" y2="100" />
                <line className="gl" x1="40" x2="500" y1="160" y2="160" />
                <line className="gl" x1="40" x2="500" y1="220" y2="220" />
                <path id="la" />
                <path id="lc" />
                <circle id="ld" r="6" fill="#E39B00" />
                <text className="ct" x="40" y="236">Week 1</text>
                <text className="ct" x="460" y="236">Week 12</text>
                <text className="ct" x="44" y="32">Weekly incidents (sample)</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section id="calc" className="s-blue">
        <div className="w split">
          <div className="rv">
            <span className="pill">Loss calculator</span>
            <h2 className="big">What are <span className="hl">leaks costing</span> your stores?</h2>
            <p className="lead">
              Move the sliders for a rough yearly estimate. An illustrative
              model, not a guarantee.
            </p>
          </div>
          <div className="calc rv">
            <label>Monthly revenue per store: <span id="v1"></span
              ><input id="r1" type="range" min="5" max="200" value="40" /></label>
            <label>Number of stores: <span id="v2"></span
              ><input id="r2" type="range" min="1" max="100" value="5" /></label>
            <label>Shrinkage rate: <span id="v3"></span
              ><input id="r3" type="range" min="0.5" max="4" step="0.1" value="1.5" /></label>
            <label>Loss reduction with VSAAS: <span id="v4"></span
              ><input id="r4" type="range" min="10" max="60" value="30" /></label>
            <div className="sbar" aria-hidden="true"><i id="sb"></i></div>
            <div className="res2">
              Estimated yearly loss<br /><b id="loss"></b>
              <p className="note">
                Recoverable at the selected reduction: <span id="rec"></span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="assistant" className="s-navy">
        <div className="w split">
          <div className="rv">
            <span className="pill">AI Security Assistant</span>
            <h2 className="big"><span className="hl">Ask your cameras</span> a question.</h2>
            <p className="lead">
              Administrators query incidents in plain language and get answers
              with linked clips, trends and next steps. No filters, no scrubbing
              through footage.
            </p>
          </div>
          <div className="chat rv">
            <div className="msgs" id="msgs">
              <div className="m a">
                Hello. Ask about incidents across your sites, or pick a question
                below.
              </div>
            </div>
            <div className="chips" id="chips"></div>
            <p className="note">Sample conversation with illustrative data.</p>
          </div>
        </div>
      </section>

      <section id="platform" className="s-grid">
        <div className="w">
          <div className="rv">
            <span className="pill">Multi-location dashboard</span>
            <h2 className="big sq"><span className="hl">Every branch</span> on one screen.</h2>
            <p className="lead mt-[34px]">
              Compare stores, check camera health and open the evidence behind
              any alert.
            </p>
          </div>
          <div className="kpis rv" id="kpis"></div>
          <div className="cams rv" id="cams"></div>
          <div className="sites" role="table" aria-label="Sample dashboard">
            <div className="row h">
              <span>Store</span><span>Cameras online</span
              ><span>Alerts today</span><span>Risk</span>
            </div>
            <div className="row">
              <span>Hyderabad flagship</span><span>18 / 18</span><span>7</span
              ><span><i className="d w"></i>Elevated</span>
            </div>
            <div className="row">
              <span>Bengaluru branch</span><span>12 / 12</span><span>11</span
              ><span><i className="d r"></i>High</span>
            </div>
            <div className="row">
              <span>Visakhapatnam outlet</span><span>9 / 10</span><span>2</span
              ><span><i className="d"></i>Normal</span>
            </div>
            <div className="row">
              <span>Chennai kiosks</span><span>7 / 8</span><span>1</span
              ><span><i className="d"></i>Normal</span>
            </div>
          </div>
          <p className="note">Sample data.</p>
        </div>
      </section>

      <section id="pricing" className="s-grid">
        <div className="w">
          <div className="rv">
            <span className="pill">Pricing</span>
            <h2 className="big sq">Pick the plan that <span className="hl">fits your store</span>.</h2>
            <p className="lead mt-[34px]">
              Per store, per month. Every plan includes real-time alerts,
              evidence clips and the dashboard. Illustrative pricing for concept
              review; final pricing to be confirmed.
            </p>
          </div>
          <div className="seg" role="group" aria-label="Billing">
            <button id="bm" aria-pressed="true">Monthly</button
            ><button id="by" aria-pressed="false">Yearly · save 20%</button>
          </div>
          <div className="plans" id="plans"></div>
          <div className="picker rv">
            <h3 id="pk"></h3>
            <p className="note" id="pn"></p>
            <div className="mods" id="mods"></div>
            <div className="addons">
              <span>+ On-site calibration</span
              ><span>+ Camera health monitoring</span
              ><span>+ WhatsApp alerts</span
              ><span>+ Edge box for offline sites</span>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="s-grid pt-10">
        <div className="w">
          <div className="rv">
            <span className="pill">Voices from the floor</span>
            <h2 className="big sq">What <span className="hl">store owners</span> tell us.</h2>
            <p className="note mt-[30px]">
              Sample quotes for layout. Replace with real customer feedback and
              permissions.
            </p>
          </div>
        </div>
        <div className="tqm" id="tqm"></div>
      </section>

      <section id="resources" className="s-grid">
        <div className="w">
          <div className="rv">
            <span className="pill">See it in action</span>
            <h2 className="big sq">Short clips of <span className="hl">real detections</span>.</h2>
            <p className="lead mt-[34px]">
              Placeholder tiles. Each will play a short clip of a detection in a
              store or restaurant.
            </p>
          </div>
          <div className="vids">
            <div className="vcard rv">
              <div className="vid rec aspect-[864/496]">
                <video src="https://res.cloudinary.com/doqbjnliq/video/upload/v1795077683/sqwqe7Si_hllreg.mp4" poster="https://res.cloudinary.com/doqbjnliq/video/upload/so_0/v1795077683/sqwqe7Si_hllreg.jpg" width="864" height="496" autoPlay muted loop playsInline controls preload="metadata" aria-label="CCTV clip of a retail detection flagged by VSAAS"></video
                ><em>0:24 · CAM 03</em>
              </div>
              <h3>Pocketing at the shelf</h3>
              <p>Retail · concealment alert</p>
            </div>
            <div className="vcard rv">
              <div className="vid">
                <div className="mv"><u></u></div>
                <i></i><em>0:18 · CAM 01</em>
              </div>
              <h3>Skipped scan at the counter</h3>
              <p>Retail · billing guard</p>
            </div>
            <div className="vcard rv">
              <div className="vid">
                <div className="mv"><u></u></div>
                <i></i><em>0:31 · CAM 06</em>
              </div>
              <h3>Unattended table, slow service</h3>
              <p>Restaurant · service tracker</p>
            </div>
            <div className="vcard rv">
              <div className="vid">
                <div className="mv"><u></u></div>
                <i></i><em>0:22 · CAM 09</em>
              </div>
              <h3>After-hours entry</h3>
              <p>Warehouse · intrusion zone</p>
            </div>
            <div className="vcard rv">
              <div className="vid">
                <div className="mv"><u></u></div>
                <i></i><em>0:27 · CAM 02</em>
              </div>
              <h3>Queue building at peak hour</h3>
              <p>Retail · flow insights</p>
            </div>
            <div className="vcard rv">
              <div className="vid">
                <div className="mv"><u></u></div>
                <i></i><em>0:20 · CAM 04</em>
              </div>
              <h3>Kitchen hygiene check</h3>
              <p>Restaurant · compliance</p>
            </div>
          </div>
          <div className="res">
            <a href="#calc">Loss calculator<small>Estimate yearly leakage</small></a
            ><a href="#contact">Buyer’s guide<small>Choosing AI CCTV</small></a
            ><a href="#contact">Case studies<small>Pilot stories</small></a
            ><a href="#contact">Webinars<small>Loss prevention talks</small></a
            ><a href="#contact">Press<small>VSAAS in the news</small></a>
          </div>
        </div>
      </section>

      <section className="s-grid pt-5 pb-26">
        <div className="w">
          <div className="partner rv">
            <div>
              <h2>Security or IT provider?</h2>
              <p>
                Offer your customers AI loss prevention on the cameras you
                already install. Join the VSAAS partner programme.
              </p>
            </div>
            <a className="btn" href="#contact">Become a partner</a>
            <div className="spark top-4 right-[30%] text-black" aria-hidden="true">
              <svg width="48" height="48" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="s-grid pt-5">
        <div className="w split items-start">
          <div className="rv">
            <span className="pill">FAQ</span>
            <h2 className="big sq">Questions, answered.</h2>
          </div>
          <div className="rv">
            <details>
              <summary>Do I need new cameras?</summary>
              <p>
                No. VSAAS connects to existing IP cameras and recorders. Image
                quality and angle affect accuracy, and we check them during
                setup.
              </p>
            </details>
            <details>
              <summary>How accurate is detection?</summary>
              <p>
                Our target is 90%+ for theft and behaviour patterns, measured
                per store during the pilot and tuned from your feedback.
              </p>
            </details>
            <details>
              <summary>Will I get video proof?</summary>
              <p>
                Yes. Each alert carries a short clip with time, camera and
                location.
              </p>
            </details>
            <details>
              <summary>Does it work offline?</summary>
              <p>
                Yes. Processing runs on site and syncs to the cloud when the
                connection returns.
              </p>
            </details>
            <details>
              <summary>Does it use facial recognition?</summary>
              <p>
                No. Detection is based on movement and behaviour, and privacy
                blur is on by default.
              </p>
            </details>
            <details>
              <summary>Can I manage all stores from one place?</summary>
              <p>Yes. One dashboard with role-based access across branches.</p>
            </details>
            <details>
              <summary>What can it detect?</summary>
              <p>
                Pocketing and bag concealment, billing gaps, intrusions, queues,
                idle zones, table status, hygiene and service delays.
              </p>
            </details>
            <details>
              <summary>How fast can we go live?</summary>
              <p>
                Typically days per store, since there is nothing to replace.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="cta-band"><div className="w"><div className="ctab rv"><div className="pr" aria-hidden="true"><i></i><i></i><i></i></div>
     <div><h2>Ready to stop the leaks?</h2><p>See VSAAS Surveillance working on one of your stores’ existing cameras. No new hardware, no long setup.</p></div>
     <div className="cta"><a className="btn wh" href="#contact">Request a demo</a><a className="btn ol" href="#assistant">Try the AI assistant</a></div></div></div></section>
    <section id="contact" className="s-navy">
        <div className="w cgrid">
          <div className="rv">
            <span className="pill">Contact</span>
            <h2 className="big">Let’s talk about your stores.</h2>
            <p className="lead">
              Whether it is a demo, a partnership or a press enquiry, the VSAAS
              Surveillance team replies within 48 hours.
            </p>
            <div className="cinfo">
              <div><small>Email</small><b>hello@your-domain.com</b></div>
              <div><small>Phone</small><b>+91 00000 00000</b></div>
              <div><small>Office</small><b>Company address</b></div>
            </div>
            <p className="note">Contact details are placeholders.</p>
            <div className="radar" aria-hidden="true"><i></i></div>
          </div>
          <form className="cform rv" method="post" action="/api/leads" data-lead-form noValidate>
            <div className="fg2">
              <label>First name
                <input id="first-name" name="firstName" type="text" required maxLength="60" autoComplete="given-name" aria-describedby="first-name-error" /></label>
              <label>Work email
                <input id="email" name="email" type="email" required maxLength="120" inputMode="email" autoComplete="email" aria-describedby="email-error" /></label>
              <label>Phone
                <input id="phone" name="phone" type="tel" required maxLength="20" inputMode="tel" autoComplete="tel" aria-describedby="phone-error" /></label>
              <label>Business type
                <select id="business-type" name="businessType">
                  <option value="Retail">Retail</option>
                  <option value="Supermarket">Supermarket</option>
                  <option value="Pharmacy">Pharmacy</option>
                  <option value="Restaurant or café">Restaurant or café</option>
                  <option value="Warehouse">Warehouse</option>
                  <option value="Other">Other</option>
                </select></label
              >
            </div>
            <label>Location
              <input id="location" name="location" type="text" required maxLength="80" autoComplete="address-level2" aria-describedby="location-error" /></label>
            <label>Message
              <textarea id="message" name="message" rows="4" maxLength="1000" placeholder="Tell us about your stores and cameras"></textarea>
            </label>
            <label className="ck">
              <input id="consent" name="consent" type="checkbox" required />
              <span>I give permission to contact me about VSAAS Surveillance.</span>
            </label>
            <div className="hp-field" aria-hidden="true">
              <label>Leave this field empty<input type="text" name="company_website" tabIndex="-1" autoComplete="off" /></label>
            </div>
            <button className="btn" type="submit">Send message</button>
            <p className="form-status" data-form-status role="status" aria-live="polite"></p>
          </form>
        </div>
      </section>
    </main>
    <footer>
      <div className="w">
        <div className="fc4">
          <div>
            <img src="https://res.cloudinary.com/doqbjnliq/image/upload/v1794996001/logo-black_acmx2e.png" alt="VSAAS Surveillance" />
            <p>Intelligent Security. Proactive Protection.</p>
          </div>
          <div>
            <h2 className="fcol-title">Product</h2>
            <a href="#features">AI features</a><a href="#platform">Dashboard</a
            ><a href="#assistant">AI assistant</a><a href="#pricing">Pricing</a>
          </div>
          <div>
            <h2 className="fcol-title">Company</h2>
            <a href="#about">About</a><a href="#industries">Industries</a
            ><a href="#resources">Resources</a><a href="#faq">FAQ</a>
          </div>
          <div>
            <h2 className="fcol-title">Contact</h2>
            <a href="#contact">Request a demo</a
            ><a href="mailto:hello@your-domain.com">hello@your-domain.com</a
            ><a href="#">Privacy policy</a>
          </div>
        </div>
        <div className="fbot">
          <span>© 2026 VSAAS Surveillance · Concept draft</span
          ><span>Works on existing CCTV · No facial recognition</span>
        </div>
      </div>
    </footer>

    <a className="fab" id="fab" href="#assistant"><i>✦</i>Ask VSAAS AI</a>

    
  
    </>
  );
}
