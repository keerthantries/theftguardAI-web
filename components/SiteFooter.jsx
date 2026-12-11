import Image from "next/image";
import { SOLUTIONS } from "../app/solutions/_data";

export default function SiteFooter({ isHome = false }) {
  const link = (hash) => (isHome ? hash : `/${hash}`);

  return (
    <footer>
      <div className="w">
        <div className="fc4">
          <div>
            <a
              href={isHome ? "#top" : "/"}
              aria-label="DarshaAI home"
            >
              <Image
                className="flogo"
                src="/darsha-logo-footer.webp"
                alt="DarshaAI — Intelligent CCTV loss prevention logo"
                width={131}
                height={46}
              />
            </a>
            <p>Intelligence in Every Frame.</p>
          </div>
          <div>
            <h2 className="fcol-title">Solutions</h2>
            {SOLUTIONS.map((solution) => (
              <a key={solution.slug} href={`/solutions/${solution.slug}/`}>
                {solution.label}
              </a>
            ))}
          </div>
          <div>
            <h2 className="fcol-title">Product</h2>
            <a href={link("#features")}>AI features</a>
            <a href={link("#platform")}>Dashboard</a>
            <a href={link("#assistant")}>AI assistant</a>
            <a href={link("#pricing")}>Pricing</a>
          </div>
          <div>
            <h2 className="fcol-title">Company</h2>
            <a href={link("#about")}>About</a>
            <a href={link("#industries")}>Industries</a>
            <a href={link("#faq")}>FAQ</a>
          </div>
          <div>
            <h2 className="fcol-title">Contact</h2>
            <a href={link("#contact")}>Request a demo</a>
            <a href="mailto:info@vsaastechnologies.com?subject=DarshaAI%20enquiry">
              info@vsaastechnologies.com
            </a>
          </div>
        </div>
        <div className="fbot">
          <span>
            © 2026{" "}
            <span className="brand">
              Darsha<sup>AI</sup>
            </span>
            . All rights reserved.
          </span>
          <span>Works on existing CCTV</span>
        </div>
      </div>
    </footer>
  );
}
