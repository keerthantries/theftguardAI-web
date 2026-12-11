import Image from "next/image";
import Link from "next/link";
import "./solutions.css";
import { SOLUTIONS } from "./_data";

export default function SolutionsLayout({ children }) {
  return (
    <>
      <header className="sol-header">
        <div className="w sol-bar">
          <Link href="/" className="sol-logo" aria-label="DarshaAI home">
            <Image
              src="/darsha-logo.png"
              alt="DarshaAI — AI CCTV loss prevention logo"
              width={146}
              height={34}
              priority
            />
          </Link>
          <nav className="sol-nav" aria-label="Main">
            <Link href="/">Home</Link>
            <Link href="/solutions/">Solutions</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/#contact" className="btn sol-navbtn">
              Book a demo
            </Link>
          </nav>
        </div>
      </header>

      {children}

      <footer className="sol-footer">
        <div className="w">
          <div className="sol-foot-grid">
            <div>
              <Image
                src="/darsha-logo-dark.png"
                alt="DarshaAI logo"
                width={131}
                height={46}
              />
              <p className="sol-foot-tag">Intelligence in Every Frame.</p>
            </div>
            <div>
              <p className="sol-foot-title">Solutions</p>
              {SOLUTIONS.map((solution) => (
                <Link key={solution.slug} href={`/solutions/${solution.slug}/`}>
                  {solution.label}
                </Link>
              ))}
            </div>
            <div>
              <p className="sol-foot-title">Company</p>
              <Link href="/">Home</Link>
              <Link href="/#about">About</Link>
              <Link href="/#how">How it works</Link>
              <Link href="/#faq">FAQ</Link>
            </div>
            <div>
              <p className="sol-foot-title">Contact</p>
              <a href="mailto:info@vsaastechnologies.com?subject=DarshaAI%20enquiry">
                info@vsaastechnologies.com
              </a>
              <a href="tel:8125291166">+91 8125291166</a>
              <Link href="/#contact">Request a demo</Link>
            </div>
          </div>
          <div className="sol-foot-bot">
            <span>© 2026 DarshaAI. All rights reserved.</span>
            <span>Works on existing CCTV</span>
          </div>
        </div>
      </footer>
    </>
  );
}
