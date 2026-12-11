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
        <div className="w">
          <nav className="sol-crumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/solutions/">Solutions</a>
            <span aria-hidden="true">/</span>
            <span>{solution.label}</span>
          </nav>

          <article>
            <div className="sol-hero">
              <h1>{solution.h1}</h1>
              <p className="sol-lede">{solution.lede}</p>
            </div>

            <div className="sol-body">
              {solution.sections.map((section) => (
                <section key={section.h2}>
                  <h2>{section.h2}</h2>
                  {section.paras.map((para) => (
                    <p key={para.slice(0, 40)}>{para}</p>
                  ))}
                  {section.subs?.map((sub) => (
                    <div key={sub.h3}>
                      <h3>{sub.h3}</h3>
                      {sub.paras.map((para) => (
                        <p key={para.slice(0, 40)}>{para}</p>
                      ))}
                    </div>
                  ))}
                </section>
              ))}

              <section className="sol-faq">
                <h2>Frequently asked questions</h2>
                {solution.faqs.map((faq) => (
                  <details key={faq.q}>
                    <summary>{faq.q}</summary>
                    <p>{faq.a}</p>
                  </details>
                ))}
              </section>
            </div>

            <div className="sol-cta">
              <h2>Book a demo</h2>
              <p>
                See how DarshaAI works with the cameras already installed at
                your site. We will review coverage, zones and the alerts that
                matter to your team.
              </p>
              <a className="btn" href="/#contact">
                Book a demo
              </a>
            </div>

            <div className="sol-related">
              <h2>Related solutions</h2>
              <ul>
                {related.map((item) => (
                  <li key={item.slug}>
                    <a href={`/solutions/${item.slug}/`}>
                      {item.label} with DarshaAI
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}
