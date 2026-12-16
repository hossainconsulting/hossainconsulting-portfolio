# Hemayet Hossain & Hossain Consulting

One Next.js application serves two connected public websites:

- https://hemayethossain.com — personal Salesforce portfolio, background, skills and recruitment résumé overview.
- https://hossainconsulting.com — developing CRM and automation practice for trade and home-service businesses.
- Both link to the existing https://portfolio.hossainconsulting.com evidence hub, which remains a separate project.

## Content and routing

`src/lib/site.ts` reads the request Host header. The agency apex and www hostnames receive the agency homepage and navigation; other hosts receive the personal site. Metadata, canonical URLs, robots and sitemaps use fixed domain constants. No user-supplied host is interpolated into canonical URLs.

Projects clearly distinguish simulations, planning and unfinished implementation. Contact buttons open an email composer; no enquiry database or form backend is present. The résumé page links the existing public résumé repository and accepts application résumé requests by email.

## Blog

Both sites have a `/blog` with five series each, defined in `src/lib/blog.ts`. The host decides which series appear; a series URL returns 404 on the other site.

The existing articles credit Hemayet Hossain. `src/lib/blog-author.ts` keeps his
shared name, byline, personal About URL and existing LinkedIn/Trailblazer links,
with a biography for each site's audience. Article pages use that identity in
the byline, About the author section and metadata. This is not a CMS account.
Before adding a different contributor, adapt the article's explicit attribution;
do not infer authorship from site ownership. Preserve AI-assistance disclosures.

- Add a series: append to `series` with a unique `slug` and `site` (`personal` or `agency`).
- Publish a post: append to `posts` with an existing series slug, a `YYYY-MM-DD` date, a summary and body paragraphs. It appears at `/blog/<series>/<slug>`, in listings and in that site's sitemap.
- Automatic drafts: push a `blog/<name>` tag in a watched project repo when work is complete. A daily routine drafts a personal and an agency post from that repo's evidence and opens a draft PR for review. See `automation/blog-from-projects.md`.

Articles can include optional question-led `sections` and `references`. Article pages show the author and emit matching BlogPosting JSON-LD and article Open Graph metadata. Sitemaps use actual publication dates for article URLs.

## Search and content workflow

The reusable repository skill is [brand-search-growth](skills/brand-search-growth/SKILL.md). It adapts the owner's saved prompts into a research, writing, visual and consent-based enquiry workflow. It is not automatically installed into AI accounts. The dated keyword/competitor roadmap and prepared social/video scripts are in [docs/brand-growth](docs/brand-growth/search-roadmap.md). Search Console and Bing account verification remain separate tasks.

## Development and verification

Use Node.js 24 and the pinned lockfile:

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run start -- --port 3100
```

Localhost shows the personal site. Test agency rendering with an HTTP request carrying `Host: hossainconsulting.com`. Check desktop and mobile navigation after UI changes. Read AGENTS.md, .cursorrules and the bundled Next.js documentation before framework changes.

## Hosting

The existing Vercel project `hossainconsulting-portfolio` deploys the GitHub main branch. Both custom domains use the same production deployment. Cloudflare remains the authoritative DNS provider. The personal apex points to Vercel; its www alias redirects to the apex through Vercel. Refer to dated evidence for actual deployment and DNS verification status.

Roll back application changes by reverting their Git commit and deploying the revert, or restoring a previously verified Vercel production deployment. DNS records do not need to change for application rollbacks. Do not replace the separate portfolio subdomain.

## Evidence

Dated checks and limitations are under `evidence/`. Search indexing, Search Console registration and inbound mail for the personal domain are not configured by this website implementation.

## AI contributor credit

**OpenAI Codex** is credited as an AI-assisted contributor (Chief of Engineer) for authorised
repository work under Hemayet Hossain's direction. This includes assistance
with documentation and repository maintenance; implementation or validation
contributions are recorded in the relevant commits and task evidence.

**Anthropic Claude Code** is also credited as an AI-assisted contributor (Chief of Staff) for
authorised repository work under Hemayet Hossain's direction, including coding,
writing and documentation. Commits it co-authored carry a
`Co-Authored-By: Claude` trailer.

**Grok Bot** is also credited as an AI-assisted contributor (Chief of Operations) for authorised
repository work under Hemayet Hossain's direction, including day-to-day operations,
schedules, outreach, site checks and reporting.

**Google Antigravity** is also credited as an AI-assisted contributor (Chief of Platform & Integration)
for authorised repository work under Hemayet Hossain's direction, including cross-VM and MCP
integrations, cloud platform orchestration, browser verification, and project-based Architect
skills development.

Hemayet Hossain remains the project owner and decision-maker. These credits do
not represent separate GitHub accounts or collaborator invitations, and do
not change existing authorship, licensing or project completion claims.
