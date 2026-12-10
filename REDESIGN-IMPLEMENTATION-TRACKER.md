# DRM Rebrand v1.1 — Implementation Tracker

Status: In progress. Branch: `1.1`. No deployment requested. This file tracks implementation, not approval to publish.

## Core editorial rules
- Do not add breadcrumbs or breadcrumb navigation to redesign pages; the WordPress site will not use them.
- The Programs menu item links to `what-we-do.html#programs`; no separate Programs overview page.
- Five strategies are **Dignity, Readiness, Recovery, Housing, Prevention**. They are interconnected throughout the organization, not mutually exclusive classifications for programs.
- The previous four strategies were Emergency Services, Rehabilitation, Transitional Programs, Community Outreach. Replace current framework references, not archived historical evidence.
- Programs are presented by what services they provide. On each program page, explain the relevant strategies in the participant's journey without forcing a fixed five-part structure.
- Housing strategy: DRM currently helps people attain and maintain housing. Do not assert a DRM-owned permanent-housing portfolio.
- Prevention is both a strategy and a named program: distinguish the two.
- Get Help: prioritize visitor needs, not internal strategy names. Use plain-language headlines followed by accurate program labels, eligibility and intake directions.
- Preserve actual existing live DRM text and image source URLs where appropriate. Mark unverified or illustrative text before publishing.

## Build stages
### Stage A — Existing architecture (in progress)
- [x] Add content architecture rules to `website-design-standards.html`.
- [x] Implement first-pass needs-first entry cards in `get-help.html` (six visitor needs and existing prototype links).\n- [ ] Validate all Get Help destinations, hours, locations, and eligibility against current approved operational information before release.
- [x] Refine `what-we-do.html` to show strategies working together.
- [ ] Review `index.html` for former four-strategy language and update the five-strategy introduction.
- [x] Consolidate program directory into `what-we-do.html#programs`; individual program pages hold detailed descriptions and statistics.
- [x] Add cross-program strategy guidance to all five `strategies/*.html` pages.\n- [ ] Review each strategy page's remaining copy and visual presentation for consistency.
- [x] Add first-pass cross-strategy context to all eight `programs/*.html` pages (source and terminology review still required).\n  - [x] New Life Program — checked against live Get Help service descriptions.\n  - [x] Bridge & Family Shelter — Bridge description checked against live Get Help requirements; family shelter details still need separate confirmation.\n  - [x] Prevention — checked against live How We Help description.\n  - [x] Overnight Shelter, Daytime Services and Food Pantry & Household Items — reviewed against live Get Help and How We Help source pages.\n  - [x] PLRS Connection and CAPs — first-pass descriptions added; formal naming, eligibility and details need editorial confirmation.\n  - [ ] Final content, image and layout verification for all eight program pages.

### Stage B — Who We Are / About (planned)
- [ ] About Us
- [ ] Mission & Vision — preserve official mission, vision and statement-of-faith wording
- [ ] History
- [ ] Leadership
- [ ] Financial Accountability
- [ ] Locations
- [ ] FAQ
- [ ] Contact

### Stage C — Get Involved (planned)
- [ ] Get Involved landing
- [ ] Volunteer
- [ ] Corporate Engagement
- [ ] Young Professionals
- [ ] Church Partnerships
- [ ] Internships
- [ ] Careers — preserve benefits, testimonials, job-opening destination

### Stage D — Ways to Give (planned)
- [ ] Ways to Give landing
- [ ] Monthly Giving / Pathways of Hope
- [ ] Donate Items
- [ ] Vehicle Donations
- [ ] Legacy Giving
- [ ] Other Ways to Give
- [ ] Workplace Giving

### Stage E — What We Do support pages (planned)
- [ ] How We Help
- [ ] Our Impact
- [ ] Confirm current top-level and first-sublevel live navigation, then reconcile the list and any page aliases.

## Review gates
- Source content and official program terminology checked against live DenverRescueMission.org.
- Responsive layout and keyboard navigation checked; legible 20px body and responsive heading scales.
- Real image URLs used when available, sized placeholders otherwise.
- All prototype links work; external forms remain external rather than mocked as functional.
- No new branch, no automatic deployment. Publishing and visual approval remain separate.

## Our Impact page — FY2026 (built, staging only)
- [x] Replace `what-we-do/impact.html` placeholder with source-grounded FY2026 outcomes, program results, real stories, community support, and selected financial results.
- [x] Match the redesigned brand look; avoid breadcrumbs, internal strategy labels, or irrelevant prototype links.
- [x] Build the monthly dashboard component with an unpublished-data fallback and reviewed public JSON schema (`assets/data/impact-monthly.json`).
- [x] Document the proposed private Excel → approval → public JSON workflow in `docs/impact-kpi-publishing.md`.
- [ ] Configure an actual SharePoint/OneDrive workbook and Power Automate approval/release integration (not connected).
- [ ] Confirm FY2026 report permanent PDF URL before adding download link.
- [ ] Have Finance review the inconsistent 14%/2% expense shares against the 2026 dollar expense breakdown before showing those percentages.
