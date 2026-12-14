import Image from "next/image";

const NAV = [
  { hash: "#how", label: "How it works" },
  { hash: "#about", label: "About" },
  { hash: "#features", label: "AI capabilities" },
  { hash: "#industries", label: "Industries" },
  { hash: "#faq", label: "FAQ" },
  { hash: "#pricing", label: "Pricing" },
];

export default function SiteHeader({ isHome = false, activePage = "" }) {
  const link = (hash) => (isHome ? hash : `/${hash}`);
  const solutionsActive = activePage === "solutions";

  return (
    <header id="hd">
      <div className="w">
        <div className="navbar">
          <a
            className="logo"
            href={isHome ? "#top" : "/"}
            aria-label="DarshaAI home"
          >
            <Image
              src="/darsha-logo-header.webp"
              alt="DarshaAI — Intelligent CCTV loss prevention logo"
              width={146}
              height={34}
              priority
            />
          </a>
          <nav className="navlinks" id="nl" aria-label="Main">
            <span className="nbg" id="nbg"></span>
            {NAV.map((item) => (
              <a key={item.hash} href={link(item.hash)}>
                {item.label}
              </a>
            ))}
            <a
              href="/solutions/"
              className={solutionsActive ? "act" : undefined}
              aria-current={solutionsActive ? "page" : undefined}
            >
              Solutions
            </a>
          </nav>
          <div className="nright">
            <a className="btn nbtn" href={link("#contact")}>
              Book a demo{" "}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <button
              className="burger"
              id="bgr"
              aria-controls="mm"
              aria-label="Open menu"
              aria-expanded="false"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
        <div className="mmenu" id="mm">
          {NAV.map((item) => (
            <a key={item.hash} href={link(item.hash)}>
              {item.label}
            </a>
          ))}
          <a
            href="/solutions/"
            className={solutionsActive ? "act" : undefined}
            aria-current={solutionsActive ? "page" : undefined}
          >
            Solutions
          </a>
          <a className="mbtn" href={link("#contact")}>
            Book a demo{" "}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
