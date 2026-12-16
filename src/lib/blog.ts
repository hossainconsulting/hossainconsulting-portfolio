// Blog content for both sites. Each site's /blog lists its own series;
// /blog/[series] and /blog/[series]/[post] only resolve on the owning site.
//
// To add a series: append an entry to `series` with a unique slug.
// To publish a post: append an entry to `posts` naming an existing series.
// Posts are plain paragraphs; no CMS or database is involved.
// Project-completion posts are drafted automatically: see
// automation/blog-from-projects.md.

export type BlogSite = "personal" | "agency";

export type Series = {
  site: BlogSite;
  slug: string;
  name: string;
  description: string;
};

export type Post = {
  series: string;
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  summary: string;
  body: string[];
  sections?: { heading: string; paragraphs: string[] }[];
  references?: { label: string; url: string }[];
  image?: { src: string; alt: string; width: number; height: number };
  // Set by the project-completion automation; used to avoid duplicate posts.
  source?: { repo: string; tag: string };
};

export const series: Series[] = [
  // hemayethossain.com
  {
    site: "personal",
    slug: "forward-notes",
    name: "Forward Notes",
    description:
      "Where I’m heading and what I’m learning on the way: career direction, certifications and the move into Salesforce and AI work.",
  },
  {
    site: "personal",
    slug: "hemayet-builds",
    name: "Hemayet Builds",
    description:
      "Walkthroughs of things I’ve built — Salesforce configuration, automations and AI experiments — with the decisions behind them.",
  },
  {
    site: "personal",
    slug: "the-build-log",
    name: "The Build Log",
    description:
      "Short, dated progress updates from active projects: what changed, what broke and what comes next.",
  },
  {
    site: "personal",
    slug: "notes-from-the-org",
    name: "Notes from the Org",
    description:
      "Salesforce administration practice: access, data quality, Flow and the small details that keep an org healthy.",
  },
  {
    site: "personal",
    slug: "working-in-public",
    name: "Working in Public",
    description:
      "Reflections on learning in the open, moving from operations into technology, and what has and hasn’t worked.",
  },
  // hossainconsulting.com
  {
    site: "agency",
    slug: "the-automation-brief",
    name: "The Automation Brief",
    description:
      "Short, practical automation ideas for trade and home-service businesses. One workflow at a time.",
  },
  {
    site: "agency",
    slug: "field-notes",
    name: "Field Notes",
    description:
      "Lessons from demos and practice scenarios: how a workflow looked before, what changed and what to watch for.",
  },
  {
    site: "agency",
    slug: "practical-ai-for-business",
    name: "Practical AI for Business",
    description:
      "Plain-English guides to using AI in a small business — with the limits documented and a person kept in control.",
  },
  {
    site: "agency",
    slug: "crm-that-works",
    name: "CRM That Works",
    description:
      "Fitting a CRM to the way your team actually works: enquiries, follow-up, ownership and handovers.",
  },
  {
    site: "agency",
    slug: "hossain-insights",
    name: "Hossain Insights",
    description:
      "Practice updates and longer perspective pieces on CRM, automation and running a small service business.",
  },
];

export const posts: Post[] = [
  {
    series: "forward-notes",
    slug: "salesforce-to-forward-deployed-engineer",
    title: "From Salesforce to forward deployed engineering",
    date: "2026-10-02",
    summary: "My career direction: use Salesforce practice and customer-service experience to build towards forward deployed engineering.",
    body: [
      "Forward deployed engineering is my longer-term career direction. My immediate focus is a Salesforce Administrator or CRM support opportunity where I can contribute, learn from an experienced team and build evidence of delivery.",
      "Customer service taught me to listen before proposing a solution. In technology, that means understanding the person using the system, the work they need to finish and what happens when a process fails. My technical portfolio is self-directed and includes simulated projects; it is not a record of paid client delivery.",
    ],
    sections: [
      { heading: "What is a forward deployed engineer?", paragraphs: ["A forward deployed engineer works closely with customers to turn operational problems into working software. The role varies by employer, but commonly combines discovery, integration, implementation and support. Understanding the customer matters alongside writing and testing code."] },
      { heading: "How Salesforce practice supports that direction", paragraphs: ["Salesforce practice gives me a way to explore data quality, access and workflow decisions in a concrete business scenario. My SunRise Solar project uses a fictional business, and the repository documents its current status. The User Lifecycle SOP explores provisioning and access checks in a training environment.", "These projects are starting points for discussing decisions. A hiring manager should be able to inspect the evidence, ask what I understand independently and distinguish my work from AI-assisted implementation."] },
      { heading: "What I need to demonstrate next", paragraphs: ["My next evidence should include a small API integration, clear error handling, a repeatable check and a handover note. These are learning goals, not skills I am claiming to have already demonstrated. I will publish the repository and actual results when the work exists.", "For each exercise I want to answer four questions: whose problem is this, what did I build, how did I check it, and what remains incomplete? That is more useful than describing every experiment as production ready."] },
      { heading: "What opportunities am I looking for?", paragraphs: ["I am interested in Salesforce administration and CRM support opportunities, including employment and suitable contracts. Forward deployed engineering remains the direction I am building towards. My résumé and project pages show the current evidence so employers can assess the fit."] },
    ],
    references: [
      { label: "My current projects", url: "/projects" },
      { label: "Résumé and recruitment enquiries", url: "/resume" },
      { label: "SunRise Solar status & evidence requests", url: "https://portfolio.hossainconsulting.com/#sunrise" },
      { label: "User Lifecycle SOP", url: "https://github.com/hossainconsulting/salesforce-user-lifecycle-sop" },
    ],
  },
  {
    series: "crm-that-works",
    slug: "quote-follow-up-workflow-for-tradies",
    title: "A quote follow-up workflow for Australian tradies",
    image: { src: "/images/quote-follow-up-workflow.webp", alt: "Suggested quote follow-up workflow: capture enquiry, assign an owner, agree next contact, review and reply, then book or close. Respect contact preferences and stop on opt-out.", width: 1536, height: 1024 },
    date: "2026-10-02",
    summary: "A practical CRM checklist for quote ownership, reminders, customer preferences and stopping follow-up when it is no longer wanted.",
    body: ["Start with one quote register, one person responsible for each enquiry and a clear next action. Add reminders after those basics work. This guide describes a suggested workflow, not a measured client result or a completed Hossain Consulting installation."],
    sections: [
      { heading: "What should a quote register contain?", paragraphs: ["Record a quote reference, customer contact details, the requested service, the owner, the date sent, the next action and the current stage. Keep notes relevant to the job. Avoid collecting sensitive information that the workflow does not need.", "Use a short set of stages such as enquiry received, quote sent, awaiting customer, booked and closed. A closed record should explain whether the customer declined, booked elsewhere or asked for no further contact."] },
      { heading: "When should you follow up?", paragraphs: ["Agree on the next contact with the customer when sending the quote. A scheduled CRM task can remind the owner to check whether that contact is still appropriate. There is no universal timing rule: an urgent repair and a renovation quote need different handling.", "A polite example is: ‘Hello [first name], this is [name] from [business]. Did you have any questions about quote [reference]? If you would prefer no further follow-up, please let us know.’ This is example wording, not a compliance-approved message template. Assess the purpose, channel and consent before using it."] },
      { heading: "How do you respect consent and opt-outs?", paragraphs: ["Distinguish a requested response about a quote from promotional marketing. Do not assume that visiting a website, opening a social profile or requesting one quote gives permission for ongoing marketing. Check applicable Australian spam and privacy rules before sending automated email or SMS.", "Store the relevant contact preference, its source and date, and any withdrawal. Honour an opt-out across the tools used for outreach. Stop the sequence when the person declines, withdraws permission or books; do not keep chasing them across channels."] },
      { heading: "What should automation do?", paragraphs: ["Begin with internal reminders and a queue for human review. If you later automate customer messages, test the stop conditions first: duplicate records, accepted quotes, closed jobs and opt-outs. Keep a person responsible for exceptions and complaints.", "An AI assistant may help draft a reply from approved job information. It should not invent prices, promise availability, approve safety-critical work or expose customer information in an unapproved tool."] },
      { heading: "How will you know it is working?", paragraphs: ["Track unanswered enquiries, overdue tasks and quotes with no owner. Use your own baseline before reporting an improvement. Faster replies do not automatically prove more revenue, and example figures should never be presented as customer results.", "If you want help mapping this process, the services page explains the current offer and links to an online introductory call. Begin with the workflow and agree on scope before choosing software."] },
    ],
    references: [
      { label: "Services and online booking", url: "/services" },
      { label: "Every enquiry gets a reply", url: "/blog/the-automation-brief/every-enquiry-gets-a-reply" },
      { label: "Privacy notice", url: "/privacy" },
      { label: "ACMA: avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
      { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    ],
  },
  {
    series: "working-in-public",
    slug: "why-i-am-writing-in-public",
    title: "Why I’m writing in public",
    date: "2026-10-02",
    summary:
      "What this blog is for, what you’ll find here, and the rules I’m holding myself to.",
    body: [
      "I’m looking for my first Salesforce Administrator or CRM support role. A résumé can list skills, but it can’t show how someone thinks through a problem. Writing can.",
      "So this blog is where I’ll explain what I build and why. Most of my portfolio work so far is self-directed: practice projects built on fictional business scenarios. I’ll always say so. Where a project uses scenario numbers, they are inputs I was given, not results I achieved.",
      "You’ll find five series here. Forward Notes covers where I’m heading and what I’m studying. Hemayet Builds walks through finished projects. The Build Log has short, dated updates. Notes from the Org is about everyday admin practice. Working in Public, this series, is for reflections on learning in the open.",
      "A few rules I’m holding myself to. I’ll only describe work that exists in a repository you can check. If something is planned, I’ll call it planned. If something didn’t work, I’ll say that too, because the fix is usually the most useful part.",
      "If you’re a recruiter or hiring manager, the posts are meant to save you time: you can see how I approach a problem before we ever talk. If you have questions, the résumé page explains how hiring me works, step by step.",
    ],
    references: [
      { label: "Current projects and implementation status", url: "/projects" },
      { label: "Résumé and recruitment enquiries", url: "/resume" },
      { label: "My Salesforce and forward deployed engineering direction", url: "/blog/forward-notes/salesforce-to-forward-deployed-engineer" },
      { label: "Shared portfolio evidence hub", url: "https://portfolio.hossainconsulting.com" },
    ],
  },
  {
    series: "the-automation-brief",
    slug: "every-enquiry-gets-a-reply",
    title: "Every enquiry gets a reply: a simple follow-up setup",
    date: "2026-10-02",
    summary:
      "A plain starting point for trade and home-service businesses that lose track of enquiries across phone, text, email and web forms.",
    body: [
      "Most small service businesses don’t lose work because they’re bad at the job. They lose it because an enquiry came in on a busy day and nobody got back to the customer.",
      "Enquiries arrive in too many places: a missed call, a text to the owner’s mobile, an email, a web form, a message on social media. Each one is easy to answer. Keeping track of all of them, every day, is the hard part.",
      "The fix doesn’t start with software. It starts with three questions. Where do enquiries come in? Who is responsible for the first reply? How soon should that reply happen? Write the answers down. That alone often shows where things slip.",
      "Next, give every enquiry one home. That might be a CRM, a job-management app or, to begin with, a shared spreadsheet. The tool matters less than the rule: if it isn’t written down there, it doesn’t exist.",
      "Then add a few simple stages, such as new enquiry, quote sent, booked and lost. Keep it short. If your team can’t remember the stages, there are too many.",
      "Only now is automation worth adding. A reminder when an enquiry has had no reply by the end of the day. A nudge when a quote has gone quiet for a few days. Small, boring automations like these are often the most useful ones.",
      "What to watch for: don’t automate a messy process, or you’ll just make the mess faster. And keep a person in charge of anything a customer sees.",
      "If you’d like to discuss how enquiries move through your business, a free 20-minute introductory call is a good place to start. We can discuss scope, fit and next steps. The call is not an audit, a written report or a paid service booking.",
    ],
    references: [
      { label: "Quote follow-up workflow for Australian tradies", url: "/blog/crm-that-works/quote-follow-up-workflow-for-tradies" },
      { label: "CRM and automation services and online booking", url: "/services" },
      { label: "About the founder and current practice", url: "https://hemayethossain.com/about" },
    ],
  },
  {
    series: "notes-from-the-org",
    slug: "salesforce-user-lifecycle-sop-for-admins",
    title: "Salesforce user lifecycle SOP: licence, freeze and offboarding checks",
    date: "2026-12-16",
    summary: "Lessons from a self-directed Salesforce user lifecycle SOP: checking licence limits before access, separating freeze from deactivation, and verifying ownership handovers.",
    body: [
      "User onboarding and offboarding look simple on a checklist until licence constraints, record ownership, scheduled jobs and hidden references collide. In my self-directed SunRise Solar training scenario, I turned those recurring friction points into a repeatable User Lifecycle SOP.",
      "Every scenario described here comes from a fictional company inside a real Salesforce training org, not a paid client environment.",
    ],
    sections: [
      {
        heading: "Why check the licence before assigning permission sets?",
        paragraphs: [
          "A permission set cannot grant capabilities excluded by the user's underlying licence, and a spare Platform licence does not automatically replace a Salesforce licence. Checking licence capacity before creating or updating a user avoids partial saves that leave business fields or feature access incomplete.",
          "In the SOP, access starts from a minimum-access baseline plus permission set groups, with documented exceptions rather than cloning another user's permissions.",
        ],
      },
      {
        heading: "Why separate freezing a user from deactivating them?",
        paragraphs: [
          "Freezing blocks login immediately while keeping the user record and licence intact during an urgent exit or investigation. Deactivating releases the licence, so it belongs after record ownership, queues, public groups, dashboard running users and scheduled automation owners have been checked and transferred.",
          "Deactivating first does not delete records, but leaving inactive owners on active workflows or reports breaks accountability and routing.",
        ],
      },
      {
        heading: "How is completion verified?",
        paragraphs: [
          "Saving a user record only confirms the form was stored; it does not confirm MFA enrolment, queue membership or negative permissions. Completion requires comparing the live user record against the request and testing access boundaries explicitly.",
        ],
      },
    ],
    references: [
      { label: "Salesforce User Lifecycle SOP repository", url: "https://github.com/hossainconsulting/salesforce-user-lifecycle-sop" },
      { label: "Selected work and simulations", url: "/projects" },
      { label: "Shared portfolio evidence hub", url: "https://portfolio.hossainconsulting.com/#sunrise" },
    ],
  },
  {
    series: "field-notes",
    slug: "five-platform-workflow-demos-for-service-businesses",
    title: "Five CRM workflow demos for Australian service businesses",
    date: "2026-12-16",
    summary: "How we structured five labelled fictional demos across Salesforce, HubSpot, ScalePlus, GoHighLevel and ClickFunnels so trade and service owners can inspect the workflow before choosing software.",
    body: [
      "Many small service businesses look at software logos before mapping how an enquiry actually moves from first message to booked job. To make the trade-offs concrete, I published five fictional portfolio demonstrations at portfolio.hossainconsulting.com/demos/.",
      "Every business in these demos is invented for portfolio demonstration — not a real client, and not a record of live revenue or customer results.",
    ],
    sections: [
      {
        heading: "What do the five fictional scenarios test?",
        paragraphs: [
          "Coppergum Plumbing (Salesforce) models an enquiry object, validation rules for marketing consent and quotes, a Flow and an Apex internal-task reminder without sending any customer messages. Grevillea Movement Clinic (HubSpot) separates marketing contacts from clinical records.",
          "Spinifex Practice Coaching (ScalePlus / PipeLeads), Stringybark Cooling (GoHighLevel) and Sheoak Ledger (ClickFunnels) show pipeline stages, missed-call text concepts and opt-in page flows with inspectable JSON and markdown specs.",
        ],
      },
      {
        heading: "Why inspect the workflow before activating automation?",
        paragraphs: [
          "Putting stop conditions, consent timestamps and ownership rules on paper first prevents duplicate reminders and unapproved outreach later. A human stays responsible for reviewing quotes, exceptions and opt-outs.",
          "If you run a trade or service business in New South Wales and want to map one enquiry or follow-up workflow, you can book a free 20-minute introductory call through our services page.",
        ],
      },
    ],
    references: [
      { label: "Five fictional platform demos", url: "https://portfolio.hossainconsulting.com/demos/" },
      { label: "Services and online booking", url: "/services" },
      { label: "Every enquiry gets a reply", url: "/blog/the-automation-brief/every-enquiry-gets-a-reply" },
    ],
  },
];

export const siteKey = (agency: boolean): BlogSite =>
  agency ? "agency" : "personal";

export function seriesFor(site: BlogSite) {
  return series.filter((s) => s.site === site);
}

export function findSeries(site: BlogSite, slug: string) {
  return series.find((s) => s.site === site && s.slug === slug);
}

export function postsIn(seriesSlug: string) {
  return posts
    .filter((p) => p.series === seriesSlug)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function latestPosts(site: BlogSite) {
  const slugs = new Set(seriesFor(site).map((s) => s.slug));
  return posts
    .filter((p) => slugs.has(p.series))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function findPost(site: BlogSite, seriesSlug: string, slug: string) {
  if (!findSeries(site, seriesSlug)) return undefined;
  return posts.find((p) => p.series === seriesSlug && p.slug === slug);
}

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const blogIntro = {
  personal: {
    title: "Writing",
    em: "in the open.",
    intro:
      "Notes on Salesforce, automation, AI and the path into technology. Five series to start, with more added as the writing grows.",
    metaTitle: "Blog | Hemayet Hossain",
    metaDescription:
      "Hemayet Hossain’s blog on Salesforce administration, automation, AI and learning in public.",
  },
  agency: {
    title: "Ideas for",
    em: "less admin.",
    intro:
      "Practical writing on CRM, automation and AI for trade and home-service businesses. Five series to start, with more added as the practice grows.",
    metaTitle: "Blog | Hossain Consulting",
    metaDescription:
      "Hossain Consulting’s blog: practical CRM, automation and AI ideas for trade and home-service businesses.",
  },
} as const;
