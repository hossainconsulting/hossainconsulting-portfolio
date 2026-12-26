import {
  AGENCY,
  EMAIL_AGENCY,
  PERSONAL,
  GITHUB,
  getSite,
  pageMetadata,
} from "@/lib/site";
import { Contact, ProjectList, PortfolioLink } from "@/components/Sections";
export async function generateMetadata() {
  const s = await getSite();
  return pageMetadata(
    "/",
    s.agency
      ? "Hossain Consulting | Marketing, CRM & Workflow Services"
      : "Hemayet Hossain | Salesforce Administrator Candidate, Sydney",
    s.agency
      ? "Website, organic marketing, paid advertising, email/SMS and Salesforce-focused CRM/automation packages, with testing status and transparent prices. We’re based in Sydney and work with clients across Australia. Explore the work and discuss your workflow with Hemayet Hossain."
      : "Four Salesforce certifications, an IT degree and an operations perspective. Explore Hemayet Hossain’s self-directed Salesforce portfolio and career background.",
  );
}
export default async function Home() {
  const site = await getSite();
  const { agency } = site;
  const schema = agency
    ? {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Hossain Consulting",
        url: AGENCY,
        founder: { "@type": "Person", name: "Hemayet Hossain", url: PERSONAL },
        areaServed: "Australia",
        email: EMAIL_AGENCY,
      }
    : {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Hemayet Hossain",
        url: PERSONAL,
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Central Queensland University",
        },
        sameAs: [GITHUB, "https://www.linkedin.com/in/hemayethossain/"],
        worksFor: {
          "@type": "Organization",
          name: "Hossain Consulting",
          url: AGENCY,
        },
      };
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      {agency ? (
        <>
          <section className="hero wrap">
            <div>
              <p className="eyebrow">
                <span className="dot" /> SYDNEY · MARKETING, CRM & AUTOMATION
              </p>
              <h1>
                Less admin.
                <br />
                More time for
                <br />
                <em>the actual work.</em>
              </h1>
              <p className="hero-copy">
                Website, marketing, CRM and automation services for trade and home-service
                businesses. Built and tested by Hemayet Hossain, one workflow at
                a time. We’re based in Sydney and work with clients across Australia.
              </p>
              <div className="honest-note">
                <p>We’re taking new clients. Start with a free 20-minute call, Monday or Tuesday, 9am to 5pm Sydney time. Paid work starts once scope, price and terms are agreed in writing, and we’ll confirm your start date before any payment.</p>
                <p>An enquiry or a call doesn’t commit you to anything.</p>
              </div>
              <div className="actions">
                <a className="button" href={site.bookCall}>
                  Book a free 20-min call ↗
                </a>
                <a className="text-link" href="/services">
                  See services & how it works ↗
                </a>
              </div>
              <p className="fine">
                A new practice taking on its first clients. Current portfolio
                work is simulated, with no client engagements to date.
              </p>
            </div>
            <div className="system-card">
              <div className="system-top">
                <span>THE WORKFLOW</span>
                <span>01 — 03</span>
              </div>
              <h2>
                A clearer path
                <br />
                from enquiry
                <br />
                to next step.
              </h2>
              {[
                "Capture the enquiry",
                "Organise the information",
                "Make follow-up easier",
              ].map((t, i) => (
                <div className="workflow-step" key={t}>
                  <span>0{i + 1}</span>
                  {t}
                  <b>↘</b>
                </div>
              ))}
              <p>Illustrative workflow · not a live service</p>
            </div>
          </section>
          <section className="section wrap" id="services">
            <div className="section-head">
              <div>
                <p className="eyebrow">FOCUSED ON EVERYDAY WORK</p>
                <h2>
                  Small processes.
                  <br />
                  Worth getting right.
                </h2>
              </div>
              <p>
                Start with the business problem, then choose the tools. The services page shows what’s in place and what’s still being tested.
              </p>
            </div>
            <div className="cards">
              {[
                ["01", "Organic Growth", "Website, funnel, blogs, socials, SEO, listings and earned-link research. Setup A$4,950; monthly A$1,980."],
                ["02", "Paid Advertising", "One platform, offer and campaign. Setup A$880; monthly A$770. Media spend is paid separately to the platform."],
                ["03", "Email and SMS", "Permission-based campaigns and follow-up. Setup A$1,320; monthly A$660. Sending costs are separate."],
                ["04", "CRM and automation", "Salesforce-focused enquiry setup. A$2,640 setup; A$330 optional monthly care. Additional workflow tiers are separately scoped."],
              ].map(([n, t, d]) => (
                <article className="card" key={n}>
                  <span className="card-index">{n}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </article>
              ))}
            </div>
            <p className="fine">Agency fees are AUD including GST, subject to confirming tax treatment. Subscriptions and usage are extra. Workflow Automation and Integrations: A$660 / A$1,320 / A$2,640 setup tiers; optional care from A$165/month. <a href="/services">Read all quantities, options, costs and testing status ↗</a></p>
          </section>
          <section className="section shaded">
            <div className="wrap section-head">
              <div>
                <p className="eyebrow">MEET THE PERSON BEHIND THE WORK</p>
                <h2>Hi, I’m Hemayet.</h2>
              </div>
              <div>
                <p>
                  I’m a Sydney-based IT graduate with four Salesforce
                  certifications and a background in customer-facing operations.
                  I’m developing Hossain Consulting alongside my work in Coles
                  online fulfilment.
                </p>
                <a className="text-link" href={PERSONAL}>
                  My background & Salesforce portfolio ↗
                </a>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          <section className="hero wrap">
            <div>
              <p className="status-strip">
                <span className="dot" /> Open to Salesforce Administrator & CRM
                support roles · Sydney
              </p>
              <h1>
                Technology makes
                <br />
                more sense with
                <br />
                <em>people in mind.</em>
              </h1>
              <p className="hero-copy">
                I’m Hemayet Hossain. I bring a frontline operations perspective
                to Salesforce, CRM and automation — and I’m building the
                evidence for my first paid Salesforce role.
              </p>
              <div className="actions">
                <a className="button" href="/projects">
                  Explore my work <span>↗</span>
                </a>
                <a className="text-link" href="/resume#hiring-process">
                  Recruiter? See how hiring me works ↗
                </a>
                <a className="text-link" href="/resume">
                  View my résumé ↗
                </a>
              </div>
              <div className="hero-note">
                <span className="line" /> Four Salesforce certifications. One
                practical mindset.
              </div>
            </div>
            <aside className="profile-card">
              <div className="profile-top">
                <span>HEMAYET / HOSSAIN</span>
                <span>SYD, AU</span>
              </div>
              <div className="monogram" aria-hidden>
                H<span>h</span>
                <i>•</i>
              </div>
              <div className="profile-bottom">
                <span>
                  OPERATIONS →<br />
                  SALESFORCE & AUTOMATION
                </span>
                <span>
                  Always
                  <br />
                  learning.
                </span>
              </div>
            </aside>
          </section>
          <div className="credential-strip">
            <div className="wrap credential-grid">
              <div>
                <strong>04</strong>
                <span>Salesforce certifications</span>
              </div>
              <div>
                <strong>BIT</strong>
                <span>Central Queensland University</span>
              </div>
              <div>
                <strong>Sydney</strong>
                <span>Customer & operational experience</span>
              </div>
            </div>
          </div>
          <section className="section wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">SELECTED WORK / 01—03</p>
                <h2>
                  Practice you can
                  <br />
                  look inside.
                </h2>
              </div>
              <p>
                Self-directed projects with fictional business scenarios. Read
                the implementation status, decisions and evidence behind the
                work.
              </p>
            </div>
            <ProjectList />
            <PortfolioLink />
          </section>
          <section className="section shaded">
            <div className="wrap section-head">
              <div>
                <p className="eyebrow">A DIFFERENT STARTING POINT</p>
                <h2>
                  I know the people
                  <br />
                  using the systems.
                </h2>
              </div>
              <div>
                <p>
                  My background spans customer service, independently managed
                  transport operations and Coles online fulfilment. It shapes
                  the questions I ask: is the information clear, does the
                  handover work, and can someone rely on the process?
                </p>
                <p>
                  I’m developing technical skills through Salesforce simulations
                  and documented learning, while building a new consulting
                  practice.
                </p>
                <p>
                  Hossain Consulting has published its website/marketing, CRM and workflow package information, with untested services clearly marked. It’s taking new clients, and paid work starts once scope, price and terms are agreed in writing.
                </p>
                <div className="actions">
                  <a className="text-link" href="/about">
                    More about me ↗
                  </a>
                  <a className="text-link" href={`${AGENCY}/services`}>
                    Agency services, prices & readiness ↗
                  </a>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
      <Contact agency={agency} />
    </main>
  );
}
