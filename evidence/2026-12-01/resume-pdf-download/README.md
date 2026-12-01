# Résumé PDF download on hemayethossain.com/resume

Date/time and timezone: 2026-12-01, about 11:40 Australia/Sydney (AEDT)
Requirement or issue: Hemayet asked for his new 1 Dec 2026 résumé to be linked from the website's résumé page, which previously offered it only by email request.
Environment/target: `src/app/resume/page.tsx` and `public/resume/` in this Next.js app (personal site host hemayethossain.com).
Starting state: The page had "Request my application résumé ↗" (mailto) and the line "My application résumé is available by email; its working repository is private." No PDF was linked.

Changes made:
- Added `public/resume/Hemayet_Hossain_Salesforce_Resume.pdf`: the 2-page résumé Hemayet approved and attached on 1 Dec 2026 (Chromium/Skia PDF, 2 pages, 52,488 bytes).
- Replaced the mailto button with "Download my résumé (PDF) ↓" linking to that file.
- Replaced the "available by email" line with "Résumé updated 1 December 2026. For a version tailored to your role, email me." The email link keeps the same `mailto:...?subject=Resume%20request`.

Validation procedure/command:
- `npx eslint src/app/resume/page.tsx` → exit 0.
- `npm run build` → exit 0; `/resume` listed as a dynamic route.
- `npx next start -p 3123`, then `curl` with `Host: hemayethossain.com`:
  - `/resume/Hemayet_Hossain_Salesforce_Resume.pdf` → `200 application/pdf 52488` bytes.
  - `/resume` HTML contains `href="/resume/Hemayet_Hossain_Salesforce_Resume.pdf"`, "Download my résumé (PDF) ↓" and "Résumé updated 1 December 2026".

Observed result and exit status: all checks above passed (exit 0).
Supporting files: none beyond this note; the PDF itself is in `public/resume/`.

Limitations / checks not run:
- Production deployment not verified here; check https://hemayethossain.com/resume after the merge deploys.
- The PDF is public and includes Hemayet's mobile number and email, by his request.
- The page's "Employment & education" section still lists the 2003 degree year and Barra Security (2000–2003), which the new résumé omits. Not changed in this task.

Related issue/PR: see the pull request for branch `resume-pdf-download`.
