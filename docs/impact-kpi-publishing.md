# Our Impact — monthly public KPI publishing plan

**Status:** Design/prototype implemented on branch `1.1`. The dashboard is **not yet connected** to a staff workbook or an approval workflow. No monthly figures have been published.

**Page:** `what-we-do/impact.html`
**Public data contract:** `assets/data/impact-monthly.json`
**Display-only renderer:** `assets/impact-page.js`
**Annual FY2026 figures:** Hard-coded to match the supplied `Impact Report_2026_V11a.pdf`. Do not replace annual figures with monthly data.

## Recommended workflow (no Salesforce/database connection to the website)

1. **Staff maintain one Excel workbook** in a restricted SharePoint or OneDrive team location. The `KPIValues` Excel table has six metrics, one row for each. The `KPIRelease` table records the reporting month, start/end dates, and approval status.
2. **Designated data owners enter monthly and fiscal-year-to-date figures.** Leave unavailable measures blank, never zero. They separately certify metric definitions and reporting periods.
3. **Review gate:** A manager (suggested: Chief Impact Office or designated reporting lead) reviews privacy, accuracy, and whether the chosen reporting period is complete. The publisher must not trust the spreadsheet's `Review Status` field alone.
4. **One-time Power Automate setup:** A manually triggered flow (or a flow triggered by `Publish Requested`) reads `KPIRelease` and `KPIValues` through the Excel Online (Business) connector's **List rows present in a table** actions. Validate each ID, dates, numeric values, and that approval is complete. Produce the restricted JSON schema below.
5. **Controlled publication:** The publisher writes the approved `impact-monthly.json` to the GitHub branch that feeds the website (via an approved repository workflow or GitHub Contents API). Ideally write to a **pull request** reviewed by Digital Philanthropy rather than automatically publishing on a spreadsheet edit.
6. **The public page fetches that one JSON file.** It has **no credential**, no API token, and no direct connection to Salesforce, Pardot, SharePoint, or a production reporting database. The static JSON contains only approved aggregate counts.
7. **On failure:** The page retains FY2026 annual results. The monthly dashboard shows a truthful unavailable/pending message, not `0` or a stale figure disguised as current.

**Important:** Step 4–5 are **proposed integration work, not implemented in this prototype**. Review Power Automate HTTP/GitHub action licensing, service-account authentication, branch protections, and deployment details before building the flow. No automated publish is configured.

## Spreadsheet input schema

Two named Excel tables are preferred. This makes Power Automate support far easier than reading arbitrary worksheets.

### `KPIRelease` (one row)

| Column | Purpose |
|---|---|
| Reporting Month | Human-friendly text, e.g. `November 2026` |
| Period Start | ISO date text, e.g. `2026-11-01` |
| Period End | ISO date text, e.g. `2026-11-30` |
| Review Status | `Draft`, `Ready for Review`, `Approved`, `Published` |
| Reviewed By | Name or role of approving manager |
| Reviewed On | Date of approval |
| Publish Requested | `No` / `Yes` |
| Release Notes | Definitions / exceptional circumstances |

### `KPIValues` (exactly six rows, stable metric IDs)

| Metric ID | Public label | Meaning |
|---|---|---|
| `unique_people_served` | Unique people served | Distinct individuals served in the period. **Do not sum months for YTD** if someone may return. |
| `nights_of_shelter` | Nights of shelter | Total guest nights of shelter during the period. |
| `meals_served` | Meals served | Total meals served during the period. |
| `stable_housing` | People obtaining more stable housing | Approved operational definition, consistent across reports. |
| `case_management` | Guests engaged with case management | Distinct guests who engaged with case management during the reporting period; independent YTD deduplication. |
| `income_or_benefits` | People obtaining or improving income/benefits | Distinct people meeting the approved criteria; independently deduplicated YTD. |

Every row has `Month Value`, optional `Fiscal YTD Value`, `Owner`, `Notes`, and `Review Status` fields. Blank means **not reported**; `0` means a *verified zero*.

For monthly vs fiscal-year-to-date figures, a **month** describes just its calendar dates and a **fiscal YTD** figure describes July 1 through the period end. For unique people/households, program owners must supply a **deduplicated fiscal YTD from the internal report**, rather than adding monthly values together. Never derive a denominator or annual run rate from these counts.

## Public JSON contract (version 1)

During staging, the file contains:

```json
{
  "schema_version": 1,
  "publication_status": "not_published",
  "reporting_month": null,
  "period_start": null,
  "period_end": null,
  "published_at": null,
  "period_type": "calendar_month",
  "metrics": {}
}
```

After validation and approval, change `publication_status` to `published`, set the month and ISO dates, and include each metric ID as an object with:
- `month`: nonnegative integer for this period, or omit when unavailable
- `fytd`: optional independently certified nonnegative integer for fiscal YTD, or omit when unavailable

The page uses a fixed metric ID allowlist and `textContent` to display values safely. Unknown metric IDs and invalid/non-numeric values are never rendered as real statistics.

**Suggested release convention:** publish on an agreed day after each month closes; display the covered month, not `latest` or `live`, and never automatically roll month-over-month values into annual totals.

## Scope and privacy

- Export only six approved aggregate counts. No names, case notes, IDs, small-cell demographic breakdowns, individual records, donor details, or email addresses.
- Staff workbook stays **private** in SharePoint/OneDrive. The website receives **only** the published JSON. Never `Publish to web` the private workbook.
- Period definitions and program coverage must be consistent and explained by an owner. Avoid publishing metrics that need suppression for confidentiality.
- Only publish after role-based approval. If correction is necessary, issue a new reviewed release with a changed `published_at` date and a public correction note when material.
- Retain prior published JSON releases as an auditable revision history in GitHub.

## Separate FY2026 report note

The user-supplied annual report covers **July 1, 2025–June 30, 2026** and reports mission-wide metrics on page 15, community support on page 16, and financials on pages 20–21.

**Financial QA item to resolve before live publication:** Page 20 reports **84% program, 14% fundraising, 2% general/administrative operating expense shares**, but page 21's dollar totals imply approximately **83.6%, 13.0%, 3.4%** respectively (`47,366,560 + 7,355,333 + 1,939,259 = 56,661,152`). The new page repeats the rounded reported **84%** program figure, which agrees with 83.6% after rounding, but **does not reproduce 14%/2%**. Finance should resolve the discrepancy before charting all three shares.

**Public report download:** Do not invent a 2026 PDF URL. Add an official download link when the 2026 PDF has an approved permanent Media Library URL.

## WordPress migration

- Move the page's structured HTML into Kadence blocks or a controlled reusable block/template; keep accessible headings, page-copy text, and static FY2026 values.
- Enqueue `assets/impact-page.css` and `assets/impact-page.js` only on this page. Set the JS JSON URL to the approved public media/static asset location.
- WordPress needs no access to the private Excel file or a database API. For a staged deployment, the GitHub PR/merge publishes new JSON with the normal site release.
- QA desktop and mobile, screen readers, color contrast, links, number formatting, metadata, and the unpublished-data fallback before launch.
