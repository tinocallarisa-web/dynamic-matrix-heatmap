# Changelog

All notable changes to Dynamic Matrix Heatmap are documented here.

This project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the Power BI
four-part version scheme (`major.minor.patch.build`).

---

## [1.3.0.0] — 2026-11-19

Exact ratios at any level, the collection styles, a colour legend and an Accessibility card.

### Added

- **Ratios (new Format card, free).** Two ratios, each built from two measures of the Measures well — numerator and denominator, chosen by their position in the well — with an optional name (default "Numerator ÷ Denominator") and a format (default `0.0%`; any Power BI format string can be typed, such as `0.000`). The ratio is one more option in the Value dropdown. Every cell, row total, column total and the grand total is computed as SUM(numerator) ÷ SUM(denominator) over the rows of that cell, so it is exact at any level. Why: the visual receives each measure aggregated at the grain of every bound dimension and combines the rest itself, and a ratio measure — margin %, price per unit, conversion rate — cannot be re-aggregated: summing a margin % across channels gave 72.5 % where the true margin was 21.9 %. Both measures must be additive (sums or counts). With a ratio in Value, Show as stays on Absolute, since a % of row of a ratio means nothing. If the measures are reordered in the well, the ratio follows the position. Free in both tiers: it fixes a number, it does not add a reading.
- **Dynamic format strings.** The visual declares the general format string, so when every row of a measure carries the same dynamic format string — a currency chosen in the report, a calculation group — cells and totals use it; otherwise the column's format.
- **Collection styles (free, as the templates were).** Format → Style template now offers Report theme (the usual look, with text in the report theme's foreground colour) and Boardroom, Ledger, Editorial, Signal, Aurora and Terrace — the same seven styles as the other TCViz visuals. A style sets the heatmap scale from the style's background to its main colour, the header text and background, the controls panel colours, the legend text colour and, in Ledger and Editorial, a serif font; Boardroom and Aurora paint the visual's background. A style only fills in what you have not set yourself.
- **Legend (new card, free).** Show legend, Position (Bottom or Top), Text size and Text color. It draws the colour scale as a gradient with the lowest and highest value, right below or above the table; with colour rules on it adds "Colour rules take precedence". Off by default, so saved reports keep their size, and not drawn in high contrast, where the scale is dropped.
- **Accessibility card (last card, free).** High contrast Automatic or On (On draws the visual black on white without the Windows theme, and drops the heatmap color scale as Windows high contrast does); Focus color and Focus width of the keyboard focus on headers, cells and controls (in high contrast, the theme's selection color); Minimum text size (default 6) for cells, headers and controls.

### Changed

- **The note on non-additive measures** now tells the author to build a ratio or percentage in Format → Ratios from two additive measures.
- **The 1.2 templates are replaced by the collection styles.** Reports saved with Clean, Tiles, Contrast or Compact open exactly as before — their settings still apply — but those templates are no longer offered in the list.
- **Pro preview watermark.** While editing without a licence, the visual shows the common TCViz watermark: "Pro preview" and the Pro features in use.

The Free / Pro split is otherwise unchanged.

---

## [1.2.0.1] — 2026-10-18

### Added

- **Start screen.** An empty visual now shows what it does, the three steps to start with the real field names, links to the guide, the video and the product page, and what Pro adds. It adapts to the size of the visual (large, medium, small), follows high contrast and the report language. Links open only when clicked.

### Fixed

- **Texts in the report language.** The side panel, notes and messages were translated but Power BI Desktop showed them in English: Desktop only translates text declared in the field and format panes. They now travel inside the visual, in 12 languages.
- **Licence.** The Pro plan is recognised under its new plan ID and the original one, and under any other paid plan of this offer, so new plans need no new version.

---

## [1.2.0.0] — 2026-10-12

The matrix becomes a pivot table: the reader chooses how values are shown, groups rows with subtotals, and sorts.

### Added

- **Controls in a side panel.** The dropdowns sit in a panel on the left, each with its label and its value in full; it folds to a thin strip, and starts folded on narrow visuals. Format → Layout → Controls moves them to a top bar (which now wraps and keeps every dropdown readable) or hides them in reading view.
- **Totals in the panel (Pro).** A Totals tick box lets the reader add the total column and row; the Format pane sets how the report opens.
- **Show as, in the visual (Pro).** A dropdown next to Value switches the active measure between absolute, % of row, % of column and % of grand total, and each measure remembers its own. The reader can change it, like X and Y. The same measure no longer needs to be added twice — which did not work anyway: Power BI treats two copies of the same field as one, so renaming one renamed both.
- **Group rows (Pro).** A third dimension groups the rows, with a subtotal row per group that opens and closes, and a button to open or close all. Subtotals are colored on their own scale, so with the groups closed the pivot is a heatmap of the groups; clicking a subtotal selects that column for the whole group. Each cell is computed from the rows of its own group, and clicking it filters by column, row and group.
- **Order by similarity (Pro).** Rows or columns with the same pattern are placed together, by hierarchical clustering of their profiles.
- **Detail (rows).** One optional ID — order, ticket, customer — makes averages exact for any X/Y pair. Free.
- **Exact distinct counts without a separate well.** A measure set to Count (Distinct) in the field well is counted exactly when that column is also in Dimensions or Detail (rows).
- **Others.** Beyond Maximum rows or columns (default 25, up to 200), the categories with the smallest totals are grouped in one Others row or column, so totals still add up, and a note says how many. Others is drawn last and does not stretch the color scale.
- **Sorting.** Row and column order by name or total; click a column header to sort the rows by it; days of the week and months in calendar order in six languages.
- **Color rules.** Up to three rules paint the cells that meet a threshold, over the gradient.
- **12 color schemes and 5 style templates** (Classic, Clean, Tiles, Contrast, Compact), space between cells and rounded corners. Text on dark cells turns white automatically.
- **Format on the canvas.** Click the values, the headers or the dropdown bar in format mode to format them.
- **12 languages.** The Format pane and the panel in the visual — which until now was always in English, together with the notes and the Total label.

### Fixed

- **Only the first 25 categories of an axis were shown, and totals left the rest out without saying so.** Replaced by Others, with a note.
- **The note that an average or a non-additive measure is not exact appeared one render late.** It now appears with the matrix it refers to.
- **Two copies of the same measure shared their percentage setting, and renaming one left it behind.** Settings are now kept per field and position.

### Changed

- **Distinct count of is now Detail (rows).** Same well, new meaning: fields already in it stay, and are still offered as distinct counts (Pro).
- **Weights for averages is removed.** Detail (rows) makes averages exact without a weight. A field left in it is no longer used; reports that relied on it show an average of averages, with the note, until an ID is added to Detail (rows).
- **Show value as is no longer in the Format pane;** it is the Show as dropdown in the visual. Reports keep the mode they had.
- **The Values card description** no longer mentions Aggregation and Number format, removed in 1.1.0.0.

---

## [1.1.0.0] — 2026-09-28

### Fixed

- **A counted field showed the number of groups, not the count.** With five dimensions bound and two
  chosen, a field the field well counts (`Count of total_sales`) read 52 in the matrix against 4,908 in a
  card over the same field. Power BI sends one partial count per row group, and collapsing to the chosen
  X/Y pair means adding those partials; the code returned how many groups there were instead. Row totals,
  column totals and the grand total were wrong the same way, and consistently so — which is what made the
  number look plausible.
### Removed

- **The Aggregation and Number format settings are gone from the format pane.** Both repeated a decision
  Power BI already takes, in a worse place. Aggregation belongs to the field well, where the same field can
  be bound twice — as Sum and as Count — and both appear in the visual's measure list, each aggregated by
  the engine itself. Number format belongs to the model, whose format string the visual already honours,
  now in the report's own locale. Two controls that duplicate the system are not flexibility, they are a
  second place to look and a second answer to reconcile. What is left in the card is what nothing else
  gives you here: the percentage view and the totals. Reports that set either of them keep working — the
  aggregation falls back to what the field well applied, and the format to the model's.

- **“Count of rows” is gone, because this visual cannot know it.** The data mapping is categorical, so
  Power BI groups by the cross product of every bound dimension: each row the visual receives is one unique
  combination, not a row of your table. The option returned the number of combinations — a number that
  looks like a count and is not one. There is no way to deliver what the label promised, so the option was
  removed rather than made to look right. A report saved with it selected falls back to Auto. Counting is
  still available where it is exact: apply Count in the field well, or use the Distinct count of well.

- **The banner naming the blocked feature never reached the reader.** Power BI shows one notification at
  a time and the last call replaces the previous one. `notifyFeatureBlocked` and `notifyLicenseRequired`
  were called back to back, so the message saying *which* capability was Pro was overwritten instantly by
  the generic Upgrade bar: the reader was asked to buy without being told what for. The sequence is now
  `clearLicenseNotification` → the banner naming the feature → and, about 10 s later, the Upgrade bar.
  The timer is cancelled if the licence arrives or the Pro capability is switched off in the meantime,
  and in `destroy()`, because Power BI recreates the visual on every page change.
- **Numbers ignored the report's locale.** The format string from the model was honoured, but
  `valueFormatter.create()` was called without `cultureSelector`, so the formatter fell back to its
  default culture. A reader in Spain, Germany or France saw `1,234.56` where the rest of the report
  writes `1.234,56`. It affects the cells, the tooltips and the grand total, which all come from these
  two formatters.
- **A distinct count bound as a measure was silently added up.** `Count (Distinct)` in the field well is
  computed at the grain of every bound dimension, and a distinct count cannot be collapsed: a customer who
  buys in two regions sits in two combinations, and adding them counts that customer twice. The visual
  detected it as a plain count and summed it, producing an inflated total with nothing to show for it. It
  is now treated as an operation that cannot be read, which is the truth — there is no correct way to
  combine it — and the non-additive warning appears. Counting distinct values exactly is what the
  “Distinct count of” well is for: it takes the raw ID column and counts uniques per cell, which is right
  for any X/Y pair.

- **Dragging a field into “Distinct count of (Pro)” without a licence did nothing, and said nothing.**
  The option never appeared in the measure list, and the free-tier notice always read “Showing the first 3
  dimensions and 2 measures” — which does not mention distinct counts at all. A field went into a well and
  the visual carried on as if it had not. The notice now names what was actually withheld, distinct counts
  included.

- **"Edit interactions" was ignored.** The report author can switch this visual's interactions off,
  and clicking a cell filtered the report anyway, against that decision. Selection now respects
  `hostCapabilities.allowInteractions`.

### Changed

- **The per-measure settings no longer write to the report in reading view.** Reading view has no format
  pane to keep in sync and nothing to learn: a report consumer switching measure should read what the
  author left, not have the visual persist properties into someone else's report on every change. Writing
  now happens only while editing; reading view looks the settings up and renders.

- **The Values card now names the measure it is editing.** It reads “Values — Count of total_sales”. The
  card edits the measure selected in the visual, and with the format pane open that selector is behind it,
  so “which one is this applying to?” was a fair question every time the pane was opened.

- **“Show value as” is now per measure.** It was one global setting applied to every measure bound to the
  visual, so choosing % of row for revenue turned a count into a percentage too. How a number is presented
  changes with the measure, and the visual is built around switching between them. Each measure now keeps
  its own, and the card names the one it is editing.

- **A Weights field well, so averages come out right.** The native matrix gets averages right because it
  asks the engine at every level; it can, because its hierarchy is fixed in the field wells. Here X and Y
  are picked inside the visual, after the query has run, so the only thing left is to combine what arrived
  — and combining averages without weights makes a combination of ten thousand rows count the same as one
  of a single row. Bind a row count to Weights and the collapse becomes the weighted average,
  Σ(value × weight) / Σweight, which is the same number the native matrix shows. With the well bound the
  warning below no longer appears, because there is nothing left to warn about. The well is optional and
  takes one field; leave it empty and nothing changes.

- **A warning when an average cannot be collapsed.** `sum`, `min`, `max` and `count` all survive the
  second collapse the visual performs: partial sums add, a minimum of minimums is the minimum, and so on.
  An average does not. Power BI averages at the grain of every bound dimension, and combining those
  averages makes each combination count the same whether it holds one row or ten thousand. The weights
  are not in the dataView, so the visual cannot correct for it — only say so, which it now does while you
  edit. It stays quiet when the user picked Average themselves over a summed field, because the mean per
  combination is a legitimate question to ask.

- **A warning when a measure is being collapsed in the visual.** Because X and Y are chosen inside the
  visual, Power BI cannot aggregate to that pair: it aggregates at the grain of every bound dimension and
  the visual combines the rest. That is only valid for an additive measure. A distinct count, a ratio or
  a percentage cannot be collapsed correctly by any aggregation — adding two percentages does not give a
  percentage, and averaging them ignores the weights. No setting fixes this, so the visual now says so
  while you edit, when the active measure is a DAX measure whose aggregation cannot be read and some cell
  really does hold more than one source row. Reading view stays clean.

- **Bookmark support.** The selected cells lived only in memory. Power BI persists the filter — a
  bookmark stores it and it survives a page change — but it recreates the visual, so the selection came
  back empty: the report stayed filtered while the matrix showed nothing selected and every cell at full
  opacity. The selection is now rebuilt from `jsonFilters`, so the two agree again.
- **Spanish in the format pane.** `stringResources` was declared as an empty array and no localization
  manager was created, so `displayNameKey` did nothing: the pane was English whatever the report's
  language. Cards, settings, descriptions and dropdown options are now translated, with the dropdown
  options handled separately because the formatting-model utility has no key mechanism for enum members.

---

## [1.0.1.0] — 2026-09-15

### Fixed

- **Pro could not be unlocked.** The published 1.0.0.0 package never queried the licence. The check now
  runs through `IVisualLicenseManager`, matches the plan `dynamic-matrix-heatmap-tcviz` as the full
  Service ID or the Plan ID on its own, and accepts the Warning (payment grace period) state.
- **No purchase path.** Power BI's `notifyFeatureBlocked` (English / Spanish) and licence icon are raised
  when a Pro capability is used without a licence, only once the licence has resolved and never where
  licences cannot be checked (Publish to Web, embedding, export).
- **Licensing text of our own removed.** The notice "Free tier … Pro unlocks …" is now a neutral note:
  "Showing the first 3 dimensions and 2 measures."
- The icon file referenced by `pbiviz.json` (`assets/icon.png`) was missing from the source tree.

### Added

- **Pro preview while editing.** Without a licence, in edit mode, Pro capabilities render under a
  "Pro preview" watermark. In reading view the free result is shown.
- "(Pro)" on *Show value as*, *Show totals* and *Distinct count of*; the free limits are stated in the
  Dimensions and Measures descriptions.

### Changed

- ESLint script added; `npm audit` clean (`overrides` for `qs` and `uuid` in the build toolchain).

---

## [1.0.0.0] — 2026-08-03

First public release.

### Added

- **In-canvas dimension switching.** X axis, Y axis and Value dropdowns rendered inside the visual,
  so report readers can pivot without edit rights. The Y dropdown excludes whatever is selected in X.
- **Client-side aggregation engine.** The visual indexes the source rows and aggregates them itself
  for the selected X/Y projection, rather than re-summing values Power BI collapsed at a different
  granularity.
- **`Distinct count of` field well** (Pro). Counts unique values from a raw ID column, so the result
  is exact for any X/Y combination and the grand total matches a card visual.
- **Automatic aggregation detection.** Reads the aggregation Power BI applied to a field from its
  label and query name, with a manual override for DAX measures where it is not readable.
- **Show value as** (Pro): absolute, % of row, % of column, % of grand total.
- **Row and column totals** (Pro), with exact distinct counts in the margins.
- Global three-colour heatmap scale, configurable from the format pane.
- Empty cell handling: blank, dash, zero or grey fill.
- Column header orientation: horizontal, vertical (90°) or diagonal (45°).
- Separate font, size and colour for axis labels, cell values and the controls bar.
- Configurable row height and column width, with horizontal and vertical scrolling.
- Cross-filtering by declarative tuple filter, so cost is proportional to the number of selected
  cells rather than to the rows behind them.
- Native context menu, keyboard navigation (Tab / Enter / Space) and standard tooltips.
- Report tooltip support.
- High contrast support, honouring the system palette.
- Segmented data loading for row-level detail.
- Selection of X, Y and Value persisted in the report file.

### Known limitations

- Average is an unweighted approximation when dimensions beyond the selected pair are loaded.
  Sum, minimum, maximum and count re-aggregate exactly.
- Up to 25 distinct values are rendered per axis.
- With distinct counts, percentages of a row need not total 100 — an entity present in several
  columns is counted in each.
