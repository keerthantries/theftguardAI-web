import JsonLd from "../../components/JsonLd";
import { buildMetadata } from "../_lib/metadata";
import { breadcrumbList } from "../_lib/schema";
import { SOLUTIONS } from "./_data";

const BREADCRUMB = breadcrumbList([
  { name: "Home", path: "/" },
  { name: "Solutions", path: "/solutions/" },
]);

export const metadata = buildMetadata({
  title: "AI CCTV Solutions for Retail and Logistics | DarshaAI",
  description:
    "Explore DarshaAI solutions for retail theft detection, CCTV AI analytics, supermarket loss prevention, warehouse security and pharmacy shoplifting.",
  path: "/solutions/",
});

const STEPS = [
  {
    n: "01",
    t: "Connect",
    d: "Link the IP cameras and recorders you already run over RTSP or ONVIF.",
  },
  {
    n: "02",
    t: "Configure",
    d: "Mark the shelves, counters and restricted zones that matter to your site.",
  },
  {
    n: "03",
    t: "Act",
    d: "Get a clear alert with an evidence clip on your dashboard and phone.",
  },
];

export default function SolutionsIndexPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB} />
      <main className="sol-main">
        <section className="sol-hero-wrap">
          <div className="w">
            <nav className="sol-crumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <span>Solutions</span>
            </nav>

            <div className="sol-hero-grid">
              <div>
                <span className="sol-eyebrow">Solutions</span>
                <h1>AI CCTV solutions for the way your site actually works</h1>
                <p className="sol-lede">
                  Every environment loses stock differently. Pick the solution
                  that fits your floor, your team and the risks you already know
                  about. Then run it on the cameras you own.
                </p>
                <div className="sol-actions">
                  <a className="btn" href="/#contact">
                    Book a demo
                  </a>
                  <a className="sol-btn-ghost" href="/#pricing">
                    See pricing
                  </a>
                </div>
              </div>

              <aside className="sol-hero-card">
                <span className="sol-card-kicker">One platform</span>
                <strong>Built for existing CCTV</strong>
                <ul>
                  <li>No new camera hardware</li>
                  <li>On-site processing</li>
                  <li>Evidence clip with every alert</li>
                  <li>Role-based access by site</li>
                </ul>
              </aside>
            </div>
          </div>
        </section>

        <section className="w sol-section">
          <div className="sol-sec-head">
            <div>
              <span className="sol-eyebrow">Find your fit</span>
              <h2>Choose the solution closest to your floor</h2>
            </div>
            <p>
              Each one uses the same core platform. The difference is the zones,
              modules and alerts tuned for that environment.
            </p>
          </div>

          <div className="sol-grid">
            {SOLUTIONS.map((solution, index) => {
              const tags = (solution.sections[1]?.subs || [])
                .slice(0, 2)
                .map((sub) => sub.h3);
              return (
                <a
                  className="sol-card"
                  key={solution.slug}
                  href={`/solutions/${solution.slug}/`}
                >
                  <span className="sol-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{solution.label}</h3>
                  <p>{solution.description}</p>
                  {tags.length > 0 && (
                    <div className="sol-tags">
                      {tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  )}
                  <span className="sol-link">Explore solution →</span>
                </a>
              );
            })}

            <a className="sol-card sol-card-cta" href="/#contact">
              <span className="sol-num">06</span>
              <h3>Not sure which fits?</h3>
              <p>
                Send us your floor plan and camera layout. We will suggest the
                right starting point.
              </p>
              <span className="sol-link">Talk to our team →</span>
            </a>
          </div>
        </section>

        <section className="w sol-section sol-steps">
          <div className="sol-sec-head">
            <div>
              <span className="sol-eyebrow">How it works</span>
              <h2>Live in three simple steps</h2>
            </div>
          </div>
          <div className="sol-steps-grid">
            {STEPS.map((step) => (
              <div className="sol-step" key={step.n}>
                <span>{step.n}</span>
                <h3>{step.t}</h3>
                <p>{step.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="w sol-cta">
          <div>
            <span className="sol-eyebrow">Next step</span>
            <h2>See it on your own cameras</h2>
            <p>
              Book a short demo. We will walk through the zones, alerts and
              evidence clips that fit your site.
            </p>
          </div>
          <a className="btn" href="/#contact">
            Book a demo
          </a>
        </section>
      </main>
    </>
  );
}
