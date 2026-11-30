# Add "No card surcharges." to the services pricing note
Date/time and timezone: 2026-12-01, ~08:40 AEDT (Australia/Sydney)
Requirement or issue: Hemayet asked to state on the services page that clients pay no card surcharges, following the RBA card surcharging ban effective 1 October 2026 (eftpos, Mastercard, Visa; also adopted by Amex and UnionPay).
Environment/target: hossainconsulting.com/services (Vercel project hossainconsulting-portfolio), source src/content/services-catalogue.json
Starting state: pricing intro read "Proposed fees in AUD, including GST. / Tax treatment will be confirmed before quotation. / Software, media and usage charged separately."
Changes made: inserted the line "No card surcharges." after "Proposed fees in AUD, including GST." No prices, scopes or other wording changed.
Validation procedure/command:
- python3 json.loads on the edited file — passed
- npm ci && npm run build — both exit 0
- npx next start, then curl -H "Host: hossainconsulting.com" http://localhost:3123/services — rendered HTML contains "Proposed fees in AUD, including GST.<br>No card surcharges.<br>Tax treatment will be confirmed before quotation."
Observed result and exit status: as above; all exit 0.
Supporting files: none beyond this note.
Limitations / checks not run: no visual screenshot; production deploy happens only when this PR is merged to main. Stripe prices (8 products, AUD, GST-inclusive, no surcharge configured) were checked separately in the Stripe dashboard on the same date.
Related issue/PR: see PR for branch services-no-card-surcharges
