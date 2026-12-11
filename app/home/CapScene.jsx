"use client";

export default function CapScene({ k }) {
  if (k === "theft") {
    return (
      <svg className="cs" viewBox="0 0 400 280" aria-hidden="true">
        <path className="cs-floor" d="M64 262L146 150M336 262L254 150" />
        <g className="cs-shelf">
          <rect x="0" y="24" width="64" height="238" rx="4" />
          <path d="M0 84H64M0 144H64M0 204H64" />
          <rect x="284" y="24" width="116" height="238" rx="4" />
          <path d="M284 84H400M284 144H400M284 204H400" />
        </g>
        <g className="cs-prods">
          <rect x="304" y="66" width="14" height="18" rx="3" />
          <rect x="328" y="66" width="14" height="18" rx="3" />
          <rect x="352" y="126" width="14" height="18" rx="3" />
          <rect x="10" y="126" width="14" height="18" rx="3" />
        </g>
        <rect
          className="cs-item"
          x="281"
          y="108"
          width="14"
          height="16"
          rx="3"
        />
        <g className="cs-person">
          <circle className="head" cx="200" cy="78" r="14" />
          <path d="M200 92V170M200 170L180 246M200 170L220 246M200 108L176 150L180 174" />
          <g className="cs-arm">
            <path d="M200 108L228 148L216 172" />
            <circle className="cs-j" cx="228" cy="148" r="3.5" />
          </g>
          <circle className="cs-j" cx="200" cy="108" r="3.5" />
          <circle className="cs-j" cx="176" cy="150" r="3.5" />
          <circle className="cs-j" cx="200" cy="170" r="3.5" />
        </g>
        <circle className="cs-hit" cx="216" cy="172" r="11" />
        <g className="cs-box">
          <rect x="148" y="54" width="104" height="204" rx="8" />
          <rect
            className="cs-tag"
            x="148"
            y="34"
            width="104"
            height="18"
            rx="4"
          />
          <text x="200" y="46.5" textAnchor="middle">
            POCKETING · 98%
          </text>
        </g>
      </svg>
    );
  }

  if (k === "pos") {
    return (
      <svg className="cs" viewBox="0 0 400 280" aria-hidden="true">
        <rect
          className="cs-belt"
          x="16"
          y="196"
          width="368"
          height="30"
          rx="8"
        />
        <path className="cs-ticks" d="M24 211H376" />
        <path
          className="cs-arch"
          d="M174 196V92Q174 66 200 66Q226 66 226 92V196"
        />
        <rect className="cs-beam" x="198" y="90" width="4" height="106" />
        <g className="cs-it a">
          <rect x="-18" y="166" width="36" height="30" rx="6" />
          <text className="ok" x="0" y="156" textAnchor="middle">
            ✓ SCANNED
          </text>
        </g>
        <g className="cs-it b">
          <rect x="-18" y="166" width="36" height="30" rx="6" />
          <text className="ok" x="0" y="156" textAnchor="middle">
            ✓ SCANNED
          </text>
        </g>
        <g className="cs-it c">
          <rect x="-18" y="166" width="36" height="30" rx="6" />
          <text className="bad" x="0" y="156" textAnchor="middle">
            ✕ NO SCAN
          </text>
        </g>
        <g className="cs-badge">
          <rect x="136" y="26" width="128" height="22" rx="6" />
          <text x="200" y="40.5" textAnchor="middle">
            SCAN BYPASSED
          </text>
        </g>
      </svg>
    );
  }

  if (k === "zone") {
    return (
      <svg className="cs" viewBox="0 0 400 280" aria-hidden="true">
        <rect
          className="cs-plan"
          x="20"
          y="20"
          width="360"
          height="240"
          rx="10"
        />
        <path className="cs-plan" d="M20 180H210M210 180V260" />
        <rect
          className="cs-zone"
          x="240"
          y="44"
          width="124"
          height="112"
          rx="8"
        />
        <rect
          className="cs-zonefill"
          x="240"
          y="44"
          width="124"
          height="112"
          rx="8"
        />
        <text className="cs-zl" x="302" y="70" textAnchor="middle">
          RESTRICTED
        </text>
        <text className="cs-zl" x="302" y="82" textAnchor="middle">
          GEOFENCE
        </text>
        <path className="cs-route" d="M50 222H200V110H272" />
        <g className="cs-walker">
          <circle className="cs-ring" cx="50" cy="222" r="9" />
          <circle className="cs-dot" cx="50" cy="222" r="7" />
        </g>
        <g className="cs-alertchip">
          <rect x="34" y="34" width="150" height="22" rx="6" />
          <text x="109" y="48.5" textAnchor="middle">
            ⚠ UNAUTHORIZED INTRUSION
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg className="cs" viewBox="0 0 400 280" aria-hidden="true">
      <rect
        className="cs-counter"
        x="150"
        y="26"
        width="100"
        height="30"
        rx="8"
      />
      <text x="200" y="45" textAnchor="middle">
        CHECKOUT
      </text>
      {Array.from({ length: 11 }).map((_, i) => (
        <circle
          key={i}
          className={`cs-q${i >= 8 ? " over" : ""}`}
          cx="200"
          cy={80 + i * 14}
          r="6"
          style={{ animationDelay: `${i * 0.4}s` }}
        />
      ))}
      <text className="cs-qtxt" x="200" y="242" textAnchor="middle">
        QUEUE SPILLOVER &gt; 8 PERSONS
      </text>
      <rect className="cs-track" x="60" y="252" width="280" height="8" rx="4" />
      <rect className="cs-meter" x="60" y="252" width="280" height="8" rx="4" />
      <g className="cs-dispatch">
        <circle className="cs-dring" cx="330" cy="120" r="8" />
        <circle cx="330" cy="120" r="5" />
        <text x="330" y="144" textAnchor="middle">
          STAFF DISPATCHED
        </text>
      </g>
    </svg>
  );
}