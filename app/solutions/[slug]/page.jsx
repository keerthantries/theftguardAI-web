import { notFound } from "next/navigation";
import JsonLd from "../../../components/JsonLd";
import { buildMetadata } from "../../_lib/metadata";
import { breadcrumbList, faqPage } from "../../_lib/schema";
import { SOLUTIONS, getSolution, getRelated } from "../_data";

export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTIONS.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};

  return buildMetadata({
    title: solution.title,
    description: solution.description,
    path: `/solutions/${solution.slug}/`,
  });
}

export default async function SolutionPage({ params }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const related = getRelated(solution);
  const why = solution.sections[0];
  const highlightsSection = solution.sections[1];
  const highlights = (highlightsSection?.subs || []).slice(0, 3);
  const breadcrumb = breadcrumbList([
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions/" },
    { name: solution.label, path: `/solutions/${solution.slug}/` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={faqPage(solution.faqs)} />
      <main className="sol-main">
        <section className="sol-hero-wrap">
          <div className="w">
            <nav className="sol-crumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <a href="/solutions/">Solutions</a>
              <span aria-hidden="true">/</span>
              <span>{solution.label}</span>
            </nav>

            <div className="sol-hero-grid">
              <div>
                <span className="sol-eyebrow">{solution.label}</span>
                <h1>{solution.h1}</h1>
                <p className="sol-lede">{solution.lede}</p>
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
                <span className="sol-card-kicker">At a glance</span>
                <strong>Works with the cameras you already own</strong>
                <ul>
                  <li>Connects to your existing cameras</li>
                  <li>Runs alongside your current setup</li>
                  <li>Sends clips to dashboard and phone</li>
                  <li>Access by role and location</li>
                </ul>
              </aside>
            </div>
          </div>
        </section>

        {highlights.length > 0 && (
          <section className="w sol-section">
            <div className="sol-sec-head">
              <div>
                <span className="sol-eyebrow">Detection</span>
                <h2>{highlightsSection.h2}</h2>
              </div>
              <p>
                The same platform, tuned to the moments that matter in this
                environment.
              </p>
            </div>
            <div className="sol-grid sol-grid-3">
              {highlights.map((item, index) => (
                <article className="sol-card sol-card-static" key={item.h3}>
                  <span className="sol-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.h3}</h3>
                  <p>{item.paras?.[0]}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="w sol-section">
          <div className="sol-story">
            <div>
              <span className="sol-eyebrow">Why it matters</span>
              <h2>{why.h2}</h2>
              <p>{why.paras?.[0]}</p>
            </div>
            <div className="sol-note">
              <span className="sol-card-kicker">From alert to action</span>
              <p>
                Every alert arrives with a short evidence clip, the camera name
                and the time. Your team checks what happened and responds while
                it still matters.
              </p>
              <ul>
                <li>No scrubbing through footage</li>
                <li>Clear next step for staff</li>
                <li>One record across stores</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="w sol-section sol-faq">
          <div className="sol-sec-head">
            <div>
              <span className="sol-eyebrow">Questions</span>
              <h2>What teams usually ask</h2>
            </div>
          </div>
          {solution.faqs.slice(0, 3).map((faq) => (
            <details key={faq.q}>
              <summary>
                <span>{faq.q}</span>
                <i aria-hidden="true">+</i>
              </summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </section>

        <section className="w sol-cta">
          <div>
            <span className="sol-eyebrow">Next step</span>
            <h2>See it on your own cameras</h2>
            <p>
              Tell us about your site. We will review coverage, zones and the
              alerts that fit your team.
            </p>
          </div>
          <a className="btn" href="/#contact">
            Book a demo
          </a>
        </section>

        <section className="w sol-section sol-related">
          <div className="sol-sec-head">
            <div>
              <span className="sol-eyebrow">Keep exploring</span>
              <h2>Related solutions</h2>
            </div>
          </div>
          <div className="sol-grid sol-grid-3">
            {related.map((item) => (
              <a
                className="sol-card sol-card-small"
                key={item.slug}
                href={`/solutions/${item.slug}/`}
              >
                <h3>{item.label}</h3>
                <p>{item.description}</p>
                <span className="sol-link">View solution →</span>
              </a>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
