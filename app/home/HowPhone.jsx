"use client";

const HIW_CH = [
  { name: "DVR 57 · Channel 10", sub: "RTSP · 1080p" },
  { name: "DVR 57 · Channel 11", sub: "RTSP · 1080p" },
  { name: "NVR 02 · Channel 04", sub: "ONVIF · 1080p" },
];

const HIW_NAV = [
  {
    key: "alerts",
    label: "Alerts",
    icon: <path d="M15 10l5-3v10l-5-3M3 7h12v10H3z" />,
  },
  {
    key: "thefts",
    label: "Thefts",
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
      </>
    ),
  },
  {
    key: "stats",
    label: "Stats",
    icon: <path d="M6 20V11M12 20V4M18 20v-6" />,
  },
  {
    key: "store",
    label: "Store",
    icon: <path d="M4 9l1-5h14l1 5M5 9v11h14V9M9 20v-6h6v6" />,
  },
  {
    key: "account",
    label: "Account",
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21c0-4 3-6 7-6s7 2 7 6" />
      </>
    ),
  },
];

function HiwSvg({ children, size = 14, sw = 2 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function HiwScene({ box = false, zones = false, still = false, scan = false }) {
  return (
    <div className={`sc${still ? " still" : ""}`}>
      <div className="sc-floor" />
      <div className="sc-wall l" />
      <div className="sc-wall r" />
      <div className="sc-w">
        <div className="sc-p">
          <i className="h" />
          <i className="b" />
          <i className="l l1" />
          <i className="l l2" />
        </div>
        {box && (
          <div className="sc-box">
            <b>{still ? "SUSPECT" : "Concealment · 98%"}</b>
            {still && <span className="sc-pocket" />}
          </div>
        )}
      </div>
      {scan && <div className="sc-scan" />}
      {zones && (
        <>
          <span className="sc-z z1">
            <b>SHELF</b>
          </span>
          <span className="sc-z z2">
            <b>COUNTER</b>
          </span>
          <span className="sc-z z3">
            <b>STAFF ONLY</b>
          </span>
        </>
      )}
      <span className="sc-cam">Camera 10</span>
    </div>
  );
}

function HiwStatus() {
  return (
    <div className="ph-status">
      <span>3:46</span>
      <span className="ph-sig">
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}

function HiwTop() {
  return (
    <div className="ph-top">
      <HiwStatus />
      <div className="ph-brand">
        <span className="ph-logo2">
          <HiwSvg size={15}>
            <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
          </HiwSvg>
        </span>
        <span className="ph-livechip">
          <i />
          LIVE
        </span>
        <span className="ph-role">STORE MGR</span>
        <span className="ph-bell">
          <HiwSvg size={13}>
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" />
          </HiwSvg>
          <i />
        </span>
        <span className="ph-ava">SM</span>
      </div>
    </div>
  );
}

function HiwNav({ active }) {
  return (
    <div className="ph-nav">
      {HIW_NAV.map((n) => (
        <span key={n.key} className={n.key === active ? "on" : ""}>
          <HiwSvg size={15}>{n.icon}</HiwSvg>
          {n.label}
        </span>
      ))}
    </div>
  );
}

function HiwSeg({ animate }) {
  return (
    <div className="ph-seg">
      <span className="on">
        Active Incidents
        <em className="ph-count">
          <i className={animate ? "o" : "o gone"}>41</i>
          <i className="n">42</i>
        </em>
      </span>
      <span>Reviewed Log</span>
    </div>
  );
}

function HiwIncident() {
  return (
    <div className="ph-card">
      <div className="ph-card-top">
        <b>
          <i />
          Item Concealment
        </b>
        <em>NEW</em>
      </div>
      <div className="ph-card-sub">
        <HiwSvg size={10}>
          <path d="M15 10l5-3v10l-5-3M3 7h12v10H3z" />
        </HiwSvg>
        DVR 57 - Channel 10 <u>•</u> 5:58 pm
      </div>
      <p className="ph-card-desc">
        Stolen item from rack: Item concealed in left pant pocket
      </p>
      <div className="ph-clip">
        <HiwScene box />
        <span className="ph-rec">
          <i />
          LIVE REC
        </span>
        <span className="ph-play">
          <HiwSvg size={12} sw={0}>
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </HiwSvg>
        </span>
        <div className="ph-clip-foot">
          <span className="ph-ai">AI 98% MATCH</span>
          <span className="ph-t">5:58 pm</span>
          <span className="ph-mp4">MP4 CLIP</span>
        </div>
      </div>
      <div className="ph-row2">
        <span className="ph-gest">
          GESTURE: <b>Item C…</b>
        </span>
        <span className="ph-insp">Inspect Incident ›</span>
      </div>
      <div className="ph-btns">
        <span className="ph-no">✕ False Alarm</span>
        <span className="ph-ok">✓ Reviewed</span>
      </div>
    </div>
  );
}

export default function HiwPhone({ step }) {
  return (
    <div className="ph">
      <div className="ph-isl" />
      <div className="ph-screen" key={step}>
        {/* 1 — Connect */}
        {step === 0 && (
          <div className="ph-app">
            <HiwTop />
            <div className="ph-body">
              <div className="ph-title">
                <b>Channels</b>
                <span className="ph-pill">3 connected</span>
              </div>
              <div className="ph-chs">
                {HIW_CH.map((c, i) => (
                  <div key={c.name} className="ph-ch" style={{ "--i": i }}>
                    <span className="ph-thumb" />
                    <span className="ph-cht">
                      <b>{c.name}</b>
                      <small>{c.sub}</small>
                      <span className="ph-prog">
                        <i />
                      </span>
                    </span>
                    <span className="ph-chlive">
                      <i />
                      LIVE
                    </span>
                  </div>
                ))}
              </div>
              <div className="ph-ok-note">
                <HiwSvg size={12}>
                  <path d="M5 12l5 5L20 7" />
                </HiwSvg>
                All feeds healthy
              </div>
            </div>
            <HiwNav active="store" />
          </div>
        )}

        {/* 2 — Calibrate */}
        {step === 1 && (
          <div className="ph-app">
            <HiwTop />
            <div className="ph-body">
              <div className="ph-title">
                <b>Camera 10 · Aisle 2</b>
                <span className="ph-pill red">Live</span>
              </div>
              <div className="ph-view">
                <HiwScene zones />
              </div>
              <div className="ph-zonechips">
                <span style={{ "--i": 0 }}>Shelf</span>
                <span style={{ "--i": 1 }}>Counter</span>
                <span style={{ "--i": 2 }}>Staff only</span>
              </div>
              <div className="ph-save">✓ Zones saved</div>
            </div>
            <HiwNav active="store" />
          </div>
        )}

        {/* 3 — Alert */}
        {step === 2 && (
          <>
            <div className="ph-lock">
              <div className="ph-status dark">
                <span>3:46</span>
                <span className="ph-sig">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <p className="ph-date">Saturday, November 28</p>
              <p className="ph-time">3:46</p>
              <div className="ph-notif">
                <span className="ph-nlogo">
                  <HiwSvg size={13}>
                    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                  </HiwSvg>
                </span>
                <span className="ph-nt">
                  <b>Suspicious alert</b>
                  <small>Item Concealment · Channel 10</small>
                </span>
                <em>now</em>
              </div>
              <p className="ph-swipe">Swipe up to open</p>
            </div>
            <div className="ph-in">
              <div className="ph-app">
                <HiwTop />
                <div className="ph-body">
                  <HiwSeg animate />
                  <div className="ph-lh">
                    <b>Active Incident Log</b>
                    <span>Filters</span>
                  </div>
                  <div className="ph-fresh">
                    <HiwIncident />
                  </div>
                </div>
                <HiwNav active="alerts" />
              </div>
            </div>
          </>
        )}

        {/* 4 — Improve */}
        {step === 3 && (
          <div className="ph-app ph-tele">
            <div className="ph-thead">
              <HiwStatus />
              <div className="ph-trow">
                <span className="ph-back">‹</span>
                <span className="ph-tt">
                  <b>Incident Telemetry</b>
                  <small>CASE #A7F21C</small>
                </span>
                <span className="ph-state">
                  <em className="pend">PENDING</em>
                  <em className="done">REVIEWED</em>
                </span>
              </div>
            </div>
            <div className="ph-body">
              <div className="ph-player">
                <div className="ph-pv">
                  <HiwScene box />
                  <span className="ph-pause">
                    <i />
                    <i />
                  </span>
                </div>
                <div className="ph-ctrl">
                  <span>‹‹</span>
                  <span>❚❚</span>
                  <span>››</span>
                  <span className="ph-bar">
                    <i />
                  </span>
                  <small>00:05</small>
                </div>
              </div>

              <div className="ph-sh">
                <b>SUSPECT SNAPSHOT ANALYSIS</b>
                <em>AI SNAPSHOT</em>
              </div>
              <div className="ph-snap">
                <span className="ph-alertbar">
                  [ALERT] STOLEN ITEM FROM RACK · DVR 57 · Channel 10
                </span>
                <HiwScene box still scan />
              </div>

              <div className="ph-audit">
                <div className="ph-audit-top">
                  <b>AUDIT NOTES</b>
                  <em>REQUIRED *</em>
                </div>
                <div className="ph-type">
                  <span>Confirmed. Item concealed in pocket.</span>
                </div>
              </div>
            </div>
            <div className="ph-foot">
              <span className="ph-no">✕ Mark as False Alarm</span>
              <span className="ph-ok tap">✓ Reviewed</span>
            </div>
            <div className="ph-toast">
              <i>✓</i>
              <span>
                <b>Marked relevant</b>
                <small>Accuracy for your store: 98%</small>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
