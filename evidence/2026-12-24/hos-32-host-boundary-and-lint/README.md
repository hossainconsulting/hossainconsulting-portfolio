# Host-boundary route gates and ESLint fix (HOS-32 / HOS-97)

- **Date/time and timezone:** 2026-12-24 10:00 AEDT (`Australia/Sydney`)
- **Requirement or issue:** Paperclip `HOS-32`, `HOS-74`, `HOS-77`, `HOS-89`, and `HOS-97` — enforce host ownership declared in `src/app/sitemap.ts` across the five ungated single-host pages and resolve the failing default-branch `npm run lint` run.
- **Environment/target:** `hossainconsulting/hossainconsulting-portfolio` cloned cleanly on `paperclip-dev` (Node `v24.21.0`, npm `11.19.0`, Next.js `16.3.4`).
- **Starting state:** `main@ea166dfb`. `npm run lint` exited non-zero with 4 `@typescript-eslint/no-require-imports` errors in `evidence/2026-10-09/reddit-footer/verify.cjs`. Only `src/app/services/page.tsx` enforced a host gate; `/about`, `/projects`, `/skills`, and `/resume` returned HTTP 200 on `hossainconsulting.com` (self-canonicalising to the agency domain), and `/terms` returned HTTP 200 on `hemayethossain.com`.

## Changes made

1. **Host-boundary gates** (matching the existing `src/app/services/page.tsx` pattern):
   - `src/app/about/page.tsx`: return `{}` in `generateMetadata()` and call `notFound()` in `About()` when `site.agency` is true.
   - `src/app/projects/page.tsx`: return `{}` in `generateMetadata()` and call `notFound()` in `Projects()` when `site.agency` is true.
   - `src/app/resume/page.tsx`: return `{}` in `generateMetadata()` and call `notFound()` in `Resume()` when `site.agency` is true.
   - `src/app/skills/page.tsx`: return `{}` in `generateMetadata()` and call `notFound()` in `Skills()` when `site.agency` is true.
   - `src/app/terms/page.tsx`: call `notFound()` in `Terms()` when `site.agency` is false.
2. **ESLint config**:
   - `eslint.config.mjs`: add `"evidence/**"` to `globalIgnores` so standalone hand-run evidence scripts do not fail application linting.
3. **Intentionally left unchanged**:
   - `next.config.ts` host-scoped redirects (`/home`, `/terms-of-service`, `/contact`) remain untouched pending explicit CEO/owner product decision.

## Validation procedure and observed results

1. **Lint (`npm run lint`)**:
   - Before patch on `main@ea166dfb`: failed with 4 `@typescript-eslint/no-require-imports` errors in `evidence/2026-10-09/reddit-footer/verify.cjs`.
   - After patch: `npm run lint` exited `0` (0 errors, 0 warnings).
2. **Production build (`npm run build`)**:
   - After patch: `next build` compiled and passed TypeScript checks; exited `0`.
3. **Local production server route/host verification (`npx next start -H 127.0.0.1 -p 39321`)**:
   - Tested all 11 routes across both `Host: hossainconsulting.com` and `Host: hemayethossain.com` (22 requests total):
     - `hossainconsulting.com`: `/about`, `/projects`, `/skills`, `/resume` → **404** (no canonical); `/`, `/services`, `/terms`, `/privacy`, `/legal`, `/unsubscribe`, `/blog` → **200** with `https://hossainconsulting.com/...` canonicals.
     - `hemayethossain.com`: `/services`, `/terms` → **404** (no canonical); `/`, `/about`, `/projects`, `/skills`, `/resume`, `/privacy`, `/legal`, `/unsubscribe`, `/blog` → **200** with `https://hemayethossain.com/...` canonicals.
   - Result: all 22 host-route checks passed.

## Supporting files

- Code changes in `src/app/about/page.tsx`, `src/app/projects/page.tsx`, `src/app/resume/page.tsx`, `src/app/skills/page.tsx`, `src/app/terms/page.tsx`, and `eslint.config.mjs`.

## Limitations / checks not run

- Verified against a local `next start` server with `Host` headers, not against production hosting/CDN. No deployment or PR merge was performed.
- Stopping the host leak in code does not remove any already-indexed wrong-host URLs in Google Search Console (indexation remains unverified).
- Does not close W3 (`mobile_and_desktop` device/browser matrix on `HOS-77`) or W0 test-framework installation (`HOS-74`).
- Subdomain properties (`portfolio.hossainconsulting.com`, `blog.hossainconsulting.com`) live in separate codebases and were not modified here.

## Related issue/PR

- Paperclip: `HOS-32`, `HOS-74`, `HOS-77`, `HOS-89`, `HOS-97`
