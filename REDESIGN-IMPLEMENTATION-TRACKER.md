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

### Stage C — Get Involved (landing built; detail pages pending)
- [x] Get Involved landing — six pathways, full-width navy icon navigation with 1280px inner frame, and homepage Stories of Changed Lives carousel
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
- Responsive layout and keyboard navigation checked; legible 18px body and responsive heading scales.
- Real image URLs used when available, sized placeholders otherwise.
- All prototype links work; external forms remain external rather than mocked as functional.
- No new branch, no automatic deployment. Publishing and visual approval remain separate.

## Our Impact page — FY2026 (static redesign, staging only)
- [x] Preserve the live Our Impact page's purpose: Mission introduction, Changing Lives figures, and donor-facing closing invitation.
- [x] Replace 2025 figures with figures verified in the FY2026 Impact Report, including the qualified New Life Program one-year housing success rate.
- [x] Add a concise example of impact from Maddix's family's Prevention story; distinguish the program's first ten months from the fiscal year.
- [x] Apply existing DRM redesign patterns: Blueberry, Burgundy, Water Blue, normal-weight buttons, responsive layout, and no breadcrumbs.
- [x] Remove the unused monthly KPI dashboard, public JSON, JavaScript, and spreadsheet-publishing specification.
- [ ] Browser-review the desktop and mobile appearance before launch.
- [ ] Add a permanent 2026 Impact Report download link when its approved URL is available.

## Get Involved landing — design implementation (branch 1.1)
- [x] Replace the prototype page with the approved image-guided layout, including split hero, two-column introduction, six-icon navy navigation band, Denver feature, giving/serving invitation, six opportunity cards and annual volunteer results.
- [x] Make the navy icon band full-bleed while constraining its icon/link grid to the approved 1280px wide container.
- [x] Reuse the existing homepage's seven-story portrait carousel with the original story URLs and accessible previous/next controls.
- [x] Use clearly labeled gray placeholders for every photograph, including story portraits; no WordPress API/image fetching on this page.
- [x] Preserve the shared sticky header, footer, interior newsletter design, 18px body/button baseline and normal-weight buttons.
- [ ] Complete desktop/mobile browser visual QA and replace placeholders after imagery is approved.
- [ ] Connect the newsletter signup to the approved form backend before publishing.
