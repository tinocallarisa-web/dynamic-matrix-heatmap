# AppSource Listing — Dynamic Matrix Heatmap 1.3.0.0

Copy ready to paste into Partner Center, English only. **The marketplace description is the
documentation most people read** — update it on every release.

Limits measured in Partner Center: *Search results summary* 100 characters, *Description* 5,000
characters (truncated silently), *Certification notes* 2,500 **counted with CRLF** and **cleared on
every resubmission**.

**1.3.0.0 changes the description.** Ratios become a main argument ("exact ratios at any level": a
margin %, a price per unit or a rate built from two additive measures, exact in every cell and total),
with an ACCESSIBILITY block, the collection styles and legend, and WHAT'S NEW IN 1.3.0.0. To fit 5,000 characters counted with CRLF (the
1.2 text measured 5,047), the privacy paragraph, the Discussions link and a few bullets were shortened.
Measured with `python C:\tcviz\utillaje\ficha_html.py "C:\tcviz\dev\Dynamic Matrix"`: 4,915
characters, 4,968 with CRLF. Paste the HTML it writes (`docs/APPSOURCE-DESCRIPTION.html`), not the text.

**1.2.0.1 did not change the description.** It adds a start screen, fixes the panel language in
Desktop and accepts a new plan: the original plan was published at 399 USD by mistake and the price of a
published plan cannot be edited, so a new plan replaces it (see Plan below). Only the plans and the
certification notes are pasted again.

**1.2.0.0 changed the description**, because it changes what the buyer gets: the matrix becomes a
pivot table (Show as in the visual, row groups with subtotals, sorting, Others), and Detail (rows)
replaces the Distinct count of and Weights wells.

Rules for this listing: no comparisons with other marketplace visuals, not even implied; compare only
with the native Power BI matrix. "Power BI" always with that capitalisation (rejection 100.7.1).

---

## Offer name

```
Dynamic Matrix Heatmap
```

Not renamed (decision 11-10-2026): the name has downloads and an OKviz entry behind it. "Pivot" goes
in the summary and the description instead.

---

## Search results summary

```
A pivot table with a heatmap that your readers turn themselves: rows, columns, % and subtotals.
```

*(95 characters)*

---

## Description

```
A Power BI matrix answers the question its author had. Readers who want the rows by product instead of region, or the value as a share of the row, have to ask for another matrix, and every new question becomes a request.

Dynamic Matrix Heatmap is a pivot table with a heatmap that the reader turns. Rows, columns, the value and how it is shown are dropdowns inside the visual: whoever reads the report picks the view and the heatmap redraws. Nobody edits anything, and no DAX is needed.

PIVOT IN THE REPORT

• X, Y and the value are chosen inside the visual, by whoever is reading it
• Show as: absolute, % of row, % of column or % of grand total, remembered per measure (Pro)
• Group rows by a third dimension, with subtotals that open and close (Pro)
• Sort by name, total or any column; days and months in calendar order
• Others: beyond the rows or columns you set, the smallest categories are grouped so totals still add up
• Order by similarity puts rows with the same pattern side by side (Pro)

EXACT RATIOS AT ANY LEVEL

A margin %, a price per unit or a conversion rate cannot be added up: summing a margin % across channels gave 72.5 % where the true margin was 21.9 %. Build the ratio in Format → Ratios from two additive measures, Margin and Sales, and every cell, row total, column total and the grand total is SUM(Margin) ÷ SUM(Sales) over its own rows. Exact whatever the reader puts on the axes. Two ratios, each with its name and format, free in both tiers.

NUMBERS THAT SURVIVE THE PIVOT

• Sums, minimums, maximums and counts combine exactly, at any pair
• Add an ID to Detail (rows), such as the order or the customer, and averages are exact too
• A Count (Distinct) measure is counted exactly when its column is also in the visual
• When a number cannot be combined correctly, a note says so while you edit and points to the fix
• The model's format string is used, including dynamic format strings, in the report's locale

LOOK

• 12 colour schemes, two of them colour-blind safe, or your own three colours
• Colour rules paint the cells above or below a threshold
• Seven TCViz collection styles: Report theme, Boardroom, Ledger, Editorial, Signal, Aurora, Terrace
• An optional legend shows the colour scale with its lowest and highest value

WORKS LIKE A NATIVE VISUAL

• Click a cell to cross-filter; Ctrl+click to add; with row groups, a cell filters by its group too
• Bookmarks, tooltips, the right-click menu and highlighting; "Edit interactions" is respected
• Format on the canvas: click values, headers or the controls to format them
• Format pane and the panel in the visual in 12 languages

ACCESSIBILITY

• Keyboard: Tab through the controls, headers and cells; Enter selects, sorts or opens a group
• High contrast follows Windows, or can be turned on for the visual alone
• Focus colour and width, and a minimum text size, in the Accessibility card (free)

FREE AND PRO

Free gives a correct result, not a cut-down one, never watermarked in a published report. Free includes the pivot with 3 dimensions and 2 measures, the heatmap, colour rules, styles, legend, Others, sorting, exact averages with Detail (rows), Ratios and the Accessibility card. Pro raises the limits to 10 dimensions and 5 measures and adds Show as, totals, row groups, order by similarity and distinct counts of Detail fields. Turn on a Pro capability without a licence while editing and it is drawn working under a "Pro preview" watermark that names it. Reading view shows the free result. Pro comes with a one-month free trial.

PRIVACY

The visual makes no network requests: no analytics, no telemetry, no external scripts. Licences are checked through Microsoft's own licensing API.

GETTING STARTED

1. Add two or more fields to Dimensions and at least one to Measures.
2. Pick the rows, the columns and the value in the panel on the left of the visual.
3. A margin or a rate? Build it in Format → Ratios and choose it in Value.

Documentation, video and FAQ: https://tinocallarisa-web.github.io/dynamic-matrix-heatmap/support.html
Support: support@tcviz.com

WHAT'S NEW IN 1.3.0.0

Ratios: exact margins, prices per unit and rates in every cell and total. The seven collection styles replace the 1.2 templates (saved reports keep their look). A colour legend. Dynamic format strings. A new Accessibility card. The Pro preview watermark names the Pro features in use.
```

---

## URLs to keep in sync

| Field | URL |
|---|---|
| Support / documentation | https://tinocallarisa-web.github.io/dynamic-matrix-heatmap/support.html |
| Privacy policy | https://tinocallarisa-web.github.io/dynamic-matrix-heatmap/privacy.html |
| Terms / licence | https://tinocallarisa-web.github.io/dynamic-matrix-heatmap/terms.html |
| Video | https://www.youtube.com/watch?v=pPf0Bu0H11U |

Canonical YouTube URL only (policy 100.3.3.3). Shorteners, `/shorts/` and `/embed/` are rejected.
**Correcting it here does not correct the offer** — the field Microsoft reviews is only in Partner
Center.

## Images

| Asset | File | Notes |
|---|---|---|
| Offer images (5, in this order) | `assets/infographic.png`, `infographic-pro.png`, `Screenshot_1.png` (exact Ratio with totals and legend), `Screenshot_2.png` (three sizes), `Screenshot_3.png` (six collection styles) | **1366x768.** Generated by `tools/gen_infographic.py` from simulator captures (`python tools/simulador/harness.py ficha`), Begudes Nord sample data (fictitious). `docs/infographic.html` and `infographic-pro.html` are self-contained copies. |
| Offer icon | `assets/icon_Matrix.png`, 300x300 | Uploaded by hand: it does not travel inside the package. |
| Large logo | `assets/icon_216x216.png` | Partner Center's listing logo. |
| Small logo | `assets/icon_48x48.png` | Generated with LANCZOS from the 300x300 master. |
| Package icon | `assets/icon.png`, 36x36 | Embedded in the `.pbiviz`. |

## Categories and keywords

- Categories (max 2): **Comparison**, **Correlation**.
- EULA: our own `terms.html`, which describes the Free/Pro split.
- Offer ID: `dynamic-matrix-heatmap` · Offer alias: Dynamic Matrix Heatmap

### Search keywords (max 3)

1. `pivot table` — the **problem word** for whoever comes from Excel and wants readers to turn the
   table themselves. **A bet, written down on 12-10-2026:** until 1.1 it was discarded because people
   would expect Excel behaviour the visual did not have. 1.2 closes most of that gap (rows, columns,
   value and Show as chosen by the reader, row groups with subtotals, sorting). It is still not Excel:
   one level of row grouping, no column groups, one value at a time. Watch reviews and questions for
   "where are the nested rows".
2. `cross tab` — the **niche technical term**. Low volume, very high intent.
3. `heatmap` — the **generic**, and the type OKviz files the visual under, which is the one we can lead.

Dropped: `distinct count matrix` — it named a problem the visual now solves without asking the user to
know it (Detail (rows) and exact Count (Distinct)), so it no longer earns one of three slots.

## Plan

| Field | Value |
|---|---|
| Plan ID | **`dynamic-matrix-heatmap-pro`** (new in 1.2.0.1, exactly this) |
| Price | 3.99 USD per user per month, 39.99 USD per user per year, 1-month free trial |
| Plan name | Dynamic Matrix Heatmap Pro |
| Plan description | 10 dimensions and 5 measures, Show as (% of row, column or total), totals, row groups with subtotals, order by similarity and distinct counts of Detail fields. |

The original plan `dynamic-matrix-heatmap-tcviz` (399 USD / 2,999 USD by mistake) is set to **stop selling**.
The code accepts both IDs, and any other paid plan of this offer whose ID does not contain "free".

---

## What must be pasted by hand in Partner Center — 1.3.0.0

1. **Description** — the HTML from `ficha_html.py` (block above). It changed for this release.
2. **Package** `_releases/dynamicMatrixHeatmap790912782D2A48CE80E680D64C793458.1.3.0.0.pbiviz`.
3. **Sample .pbix** saved with the 1.3.0.0 package and no `_test` visual, with a ratio defined (Margin ÷ Sales) so the reviewer sees it.
4. **Certification notes** — `docs/CERTIFICATION-NOTES-SHORT.txt`. Cleared on every resubmission.

Summary, keywords, plan, screenshots and video stay as in 1.2.0.1. Video only as
`https://www.youtube.com/watch?v=pPf0Bu0H11U`.

## What was pasted by hand in Partner Center — 1.2.0.1

1. **New plan** `dynamic-matrix-heatmap-pro` as in the table above, in the same submission as the package.
2. **Old plan** `dynamic-matrix-heatmap-tcviz`: stop selling.
3. **Package** `_releases/dynamicMatrixHeatmap790912782D2A48CE80E680D64C793458.1.2.0.1.pbiviz`.
4. **Sample .pbix** saved with the 1.2.0.1 package and no `_test` visual (rejection 1180.2.3 on Word Cloud).
5. **Certification notes** — `docs/CERTIFICATION-NOTES-SHORT.txt`. Cleared on every resubmission.

Description, summary, keywords, screenshots and video stay as in 1.2.0.0.

## What was pasted by hand for 1.2.0.0

Editing this file changes nothing in the offer. For 1.2.0.0:

1. **Description** — the whole block above. It changed for this release.
2. **Search results summary** — it changed.
3. **Keywords** — `pivot table`, `cross tab`, `heatmap`.
4. **Plan description** — if Partner Center allows editing it on the live plan.
5. **Certification notes** — `docs/CERTIFICATION-NOTES-SHORT.txt`. Cleared on every resubmission.
6. **Offer images** — the five above, in that order; remove every older image (including `infographic-styles`).
8. **Offer logo** — `assets/icon_Matrix.png` (300x300, new Nord style): it does not travel in the package.
7. **Video** — `https://www.youtube.com/watch?v=pPf0Bu0H11U` (new for 1.2).
