# Certification Notes — Dynamic Matrix Heatmap

**Version 1.3.0.0 · TCViz**

> The text to paste into *Notes for certification* is `docs/CERTIFICATION-NOTES-SHORT.txt`: that field
> truncates at 2,500 characters without warning. This file is the full reference, reached through the
> `certification` branch.

---

## 1.3.0.0 — what changed for review

- **Ratios** (new Format card, free): numerator and denominator chosen among the bound measures. Every cell, row/column total and grand total is SUM(numerator) / SUM(denominator) over its own rows, never a sum of row ratios. Default format 0.0%; Show as is fixed to Absolute for a ratio.
- **Dynamic format strings:** `general.formatString` declared; the per-row format is used when all rows share it, otherwise the column format.
- **Accessibility card** (free): High contrast Automatic/On (On forces black on white), focus colour and width, minimum text size.
- **Common TCViz "Pro preview" watermark**, only in edit mode without a licence.
- **Style template:** Report theme + 6 collection styles (free) replace the 1.2 templates; reports saved with a 1.2 template still render.
- **Legend card** (free, off by default): colour scale with min and max.

## 1.2.0.1 — what changed for review

- **Start screen** (`supportsLandingPage`): with no fields the visual shows the steps with the real well names, links to the support page, the video and the tcviz.com product page, and one text line on what Pro adds. No purchase UI. Three layouts by size; high contrast follows the host palette.
- **Links** open only on click or Enter, through `host.launchUrl`. The visual makes no request of its own; the icon is embedded.
- **Texts in the bundle** (`src/strings.ts`, 12 languages): Desktop only resolves with `getDisplayName` the keys declared in capabilities.json, so the side panel and notes showed in English.
- **Licence:** new plan `dynamic-matrix-heatmap-pro` (the original was published with a wrong price and cannot be edited). Both IDs, and any other paid plan of this offer, are accepted on the full Service ID.

## 1.2.0.0 — what changed for review

- **Show as in the visual.** The per-measure "Show value as" setting moved from the format pane to a
  dropdown in the visual's own bar (Pro, previewed while editing). The old property is still read so
  existing reports keep their mode.
- **Group rows (Pro).** A fourth dropdown picks a third dimension; rows are grouped with subtotal rows
  that open and close. Clicking a cell applies a TupleFilter over three targets (X, Y, group).
- **Order by similarity (Pro)**, **Others** (smallest categories grouped so totals add up), sorting by
  header click, colour rules, colour schemes, style templates, on-object formatting
  (powerbi-visuals-utils-onobjectutils), 12 locales including the in-visual bar.
- **Roles.** `distinctFields` is renamed "Detail (rows)" (same role name, so bound fields survive);
  the `weights` role is removed. Averages are exact with Detail (rows); a Count (Distinct) measure is
  counted exactly when its column is bound.
- **persistProperties** stores the view: fields picked, Show as per measure, sort column and
  direction, closed groups. No new privilege; no network access.
- **Rendering events**: one started/finished-or-failed pair per update(); sort, group toggles and the
  licence repaint redraw outside update() without emitting events.

---

## 1. Source code

| Item | Value |
|---|---|
| Repository | https://github.com/tinocallarisa-web/dynamic-matrix-heatmap |
| **Certification branch** | https://github.com/tinocallarisa-web/dynamic-matrix-heatmap/tree/certification |
| Branch contents | Exactly the code that produced the submitted package. No `node_modules`, `dist` or `.tmp`. |
| Build command | `npm install` then `npx pbiviz package` |
| Lint / audit | `npm run eslint` (0 errors), `npm audit` (0 vulnerabilities) |
| API version | 5.11.1 · `powerbi-visuals-tools` 7.2.1 |

## 2. Public pages

| Page | URL |
|---|---|
| Support &amp; documentation | https://tinocallarisa-web.github.io/dynamic-matrix-heatmap/support.html |
| Privacy policy | https://tinocallarisa-web.github.io/dynamic-matrix-heatmap/privacy.html |
| Terms &amp; licence | https://tinocallarisa-web.github.io/dynamic-matrix-heatmap/terms.html |
| Demo video | https://www.youtube.com/watch?v=pPf0Bu0H11U |
| Issue tracker | https://github.com/tinocallarisa-web/dynamic-matrix-heatmap/issues |
| Changelog | https://github.com/tinocallarisa-web/dynamic-matrix-heatmap/blob/main/CHANGELOG.md |

## 3. What changed in 1.1.0.0

Mostly correctness in how values are combined, which is the heart of this visual: X and Y are picked
inside the visual, after the query has run, so the numbers Power BI sent have to be combined again for
whichever pair the reader chose.

| Problem | Fix |
|---|---|
| A field counted in the field well returned the number of row groups, not the count (52 against 4,908 on the same field in a card) | Power BI sends one partial count per group; they are added |
| A distinct count bound as a measure was added up, double counting anything present in several combinations | Reported as an operation that cannot be combined; the `Distinct count of` well remains the exact route |
| Averages were averages of averages, ignoring how many rows each combination held | New optional `Weights for averages` well: with a row count bound, the result is the weighted average and matches the native matrix |
| Numbers used the default culture, not the report's | `cultureSelector` passed to every formatter |
| `notifyFeatureBlocked` and `notifyLicenseRequired` called back to back, so the banner naming the feature was overwritten instantly | `clearLicenseNotification`, the banner, and the Upgrade bar ~10 s later; the timer is cancelled in `destroy()` |
| Bookmarks restored the filter but not what the matrix showed as selected | The selection is rebuilt from `options.jsonFilters` |
| `allowInteractions` ignored; per-measure settings persisted in reading view | Both honoured; nothing is written outside edit mode |
| Format pane in English whatever the report's language | `stringResources` en-US and es-ES with a localization manager |

Removed from the format pane: **Aggregation** and **Number format**, both redundant with the field well
and the model, and **Count of rows**, which promised a number this visual cannot know — the data mapping
is categorical, so each row it receives is a unique combination, not a row of the table.

No new dependency and no new privilege. `privileges` is still `[]`.

## 4. What changed in 1.0.1.0

1.0.0.0 is published. An internal audit found that its package never queried the licence, so Pro could
not be unlocked, and that free users had no purchase path.

| Problem in 1.0.0.0 | Fix in 1.0.1.0 |
|---|---|
| No `getAvailableServicePlans()` call in the published package | Licence requested once, deferred, outside the render path |
| Plan compared with strict equality, Active only | `matchesPlan()` accepts the full Service ID or the Plan ID `dynamic-matrix-heatmap-tcviz`; Active and Warning accepted |
| `isLicenseUnsupportedEnv` / `isLicenseInfoAvailable` not read | Honoured: no purchase prompt where a Pro customer cannot be recognised |
| Own licensing text: "Free tier … Pro unlocks …" | Neutral note "Showing the first 3 dimensions and 2 measures."; purchase path is `notifyFeatureBlocked` (en/es, under 500 characters) plus `notifyLicenseRequired(General)` |
| Pro settings unlabelled | "(Pro)" on *Show value as*, *Show totals*, *Distinct count of* |
| No ESLint script; `npm audit` warnings | `eslint` script, 0 errors; `overrides` for `qs` and `uuid`, 0 vulnerabilities |
| `assets/icon.png` missing from the source tree | Restored |

**Pro preview.** Following the publishing guidelines ("use watermarks only for paid features used
without a valid licence"), a free user **editing** a report, whose licence has resolved, in an
environment that supports licensing, sees Pro capabilities working under a "Pro preview" watermark. In
reading view (`viewMode` 0), before the licence resolves, or where it cannot be read, the free result
renders with no watermark. Free features never carry a watermark.

No data role name, property name or default changed, so existing reports keep their settings.

## 4. What the visual does

A matrix where the **report reader** chooses the crosstab. Three dropdowns rendered inside the canvas
select the X dimension, the Y dimension and the value; cells are coloured by a global heatmap scale.

The visual **aggregates client-side**. The `Distinct count of` field well takes a raw ID column and the
visual counts unique values itself, so the figure is exact for any pair of dimensions.

## 5. Privacy and network access

**The visual makes no network requests of any kind.** `"privileges": []`; no `fetch`, `XMLHttpRequest`
or WebSocket; no external scripts, fonts, analytics or telemetry; no local files, cookies or storage.

Persisted only inside the `.pbix` via `persistProperties`: `selectionState.xDimension`,
`selectionState.yDimension`, `selectionState.valueKey` — field names, never data values. Clicking a cell
writes a standard filter through `applyJsonFilter`, as a slicer does.

The `TupleFilter` `$schema` value (`http://powerbi.com/product/schema#tuple`) is a schema identifier,
not a URL that is requested.

Bundled dependencies: `d3`, `powerbi-visuals-utils-formattingmodel`, `powerbi-visuals-utils-formattingutils`,
`powerbi-visuals-utils-tooltiputils`. None reach the network. The visual's own code does not use
`innerHTML`.

## 6. Licence validation

Official `IVisualLicenseManager` only. TCViz operates no licence server.

- `getAvailableServicePlans()` (IPromise2, consumed with `then(ok, err)`) is requested once, deferred with
  `setTimeout(..., 0)`, after `update()` has emitted its rendering events.
- Pro when a plan matches `dynamic-matrix-heatmap-tcviz` with state Active (1) or Warning (2).
- On error or unsupported environment: Free, and no purchase prompt.

**Testing Pro without a purchase.** Build `node build-test.js`: it replaces `private isPro = false;` with
`true`, appends `_test` to the GUID, packages and restores the source. `node build-test.js --free` builds
the free behaviour under `_testfree`. Nothing else differs from the submitted package.

## 7. Free and Pro features

**Free:** matrix with in-canvas X / Y / Value dropdowns; global three-colour heatmap; empty cells, fonts,
colours, sizing, header orientation; tooltips, cross-filtering, context menu, keyboard (Tab / Enter /
Space on cells); high contrast; up to **3 dimensions** and **2 measures**.

**Pro:** up to **10 dimensions** and **5 measures**; **Distinct count of**; **Show value as** % of row /
column / grand total; **row and column totals**.

## 8. Certification requirements

| Requirement | Status |
|---|---|
| `supportsHighlight` | ✅ non-highlighted cells dimmed to 0.3 opacity |
| `supportsSynchronizingFilterState` | ✅ |
| `supportsLandingPage` | ✅ guidance shown before fields are assigned, including the Pro plan features |
| `supportsKeyboardFocus` | ✅ cells focusable; Enter and Space activate |
| `supportsMultiVisualSelection` | ✅ |
| Rendering events | ✅ on every path of `update()`; licence request and notification run after the try/catch |
| No arbitrary code | ✅ no `eval`, `Function`, `innerHTML` in the visual's code |
| High contrast | ✅ `colorPalette.isHighContrast` honoured |
| Tooltips / context menu | ✅ |

## 9. Testing instructions

### Free tier (submitted package, no active plan)

1. Add the visual: the landing message explains the field wells and the Pro plan.
2. Drag **four or more** fields into `Dimensions` and **three or more** measures into `Measures`.
3. **Edit mode:** all fields are available and a "Pro preview" watermark is shown; Power BI raises its
   licence banner and icon.
4. **Reading view (Power BI Service):** the note reads *"Showing the first 3 dimensions and 2 measures."*,
   only those appear in the dropdowns, and there is no watermark.
5. Select an X and a Y. The matrix renders.
6. Edit mode: **Values → Show totals (Pro)** on and **Show value as (Pro)** = *% of row* render under the
   watermark; in reading view both are ignored.
7. Click a cell: other visuals filter to that intersection. Click again to clear.
8. Right click a cell: the native Power BI context menu. Tab into the matrix and press Enter: same as a click.

### Pro tier (same package, active `dynamic-matrix-heatmap-tcviz` plan)

1. All fields available; no note, no watermark, no licence notification.
2. Drag a raw ID column into `Distinct count of (Pro)`; select *"Distinct customer_id"*: each cell shows
   unique IDs.
3. **Show totals** on: the grand total equals a card visual with *Count (Distinct)* of the same column.
4. **Show value as** = *% of grand total*: percentages.

## 10. Known limitations, stated deliberately

- **Average is an unweighted approximation** when dimensions beyond the selected pair are loaded.
- A distinct count produced by a DAX measure cannot be recombined correctly; `Distinct count of` exists for that.
- Up to **25 distinct values** are rendered per axis.
- Row-level detail loads in segments (`fetchMoreData`) up to a bounded number of windows; a note states when the dataset is partial.
- Build warning, not a gap: none for Format Pane (the visual uses `getFormattingModel`).

## 11. Contact

TCViz — support@tcviz.com
