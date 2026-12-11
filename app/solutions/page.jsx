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

export default function SolutionsIndexPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB} />
      <main className="sol-main">
        <div className="w">
          <nav className="sol-crumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>Solutions</span>
          </nav>

          <div className="sol-hero">
            <h1>AI CCTV solutions built around the way your site works</h1>
            <p className="sol-lede">
              Every environment loses stock in a different way. Choose the
              solution that matches your floor plan, your team and the risks you
              already know about, then run it on the cameras you own.
            </p>
          </div>

          <div className="sol-index-grid">
            {SOLUTIONS.map((solution) => (
              <div className="sol-card" key={solution.slug}>
                <h2>{solution.label}</h2>
                <p>{solution.description}</p>
                <a href={`/solutions/${solution.slug}/`}>
                  Explore {solution.label.toLowerCase()}
                </a>
              </div>
            ))}
          </div>

          <div className="sol-cta">
            <h2>See it on your own cameras</h2>
            <p>
              Book a demo and we will walk through the zones, cameras and alerts
              that fit your site. No new hardware is required.
            </p>
            <a className="btn" href="/#contact">
              Book a demo
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
