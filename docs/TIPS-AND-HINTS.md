# Dynamic Matrix Heatmap — Tips & Hints (v1.3.0.0)

A pivot table with a heatmap that **the reader turns**: rows, columns, the value and how it is shown are
chosen inside the visual. This page is the short version of everything worth knowing.
Full documentation, with search: https://tinocallarisa-web.github.io/dynamic-matrix-heatmap/support.html

---

## Quick start

1. Drag two or more fields into **Dimensions** and at least one into **Measures**.
2. Pick the **X axis**, the **Y axis** and the **Value** in the panel on the left of the visual (⚙ View).
3. Showing an average? Put an ID in **Detail (rows)** — order, ticket or customer — and it is exact.
4. A margin % or a rate? Build it in **Format → Ratios** from two additive measures and choose it in Value.

> **The most common surprise:** an average that does not match the native matrix. Without Detail
> (rows), Power BI sends averages at the grain of every bound dimension and the visual can only combine
> them. One ID in Detail (rows) fixes it; a note says so while you edit.

---

## Field wells

| Well | Limit | What it does |
|---|---|---|
| **Dimensions** | 10 (Free: 3) | Fields offered in X axis, Y axis and Group rows. |
| **Measures** | 5 (Free: 2) | Aggregated as set in the field well; the model's format is used. |
| **Detail (rows)** | 3, optional | An ID per row: exact averages, and distinct counts of these fields in Value (Pro). |

---

## The panel in the visual

- **X axis · Y axis · Value** — anyone reading the report can change them.
- **Show as** *(Pro)* — absolute, % of row, % of column, % of grand total. Each measure remembers its own:
  never add the same measure twice (Power BI treats both copies as one).
- **Group rows** *(Pro, with 3+ dimensions)* — a third dimension with subtotal rows that open and close;
  the corner button opens or closes all.
- **Totals** *(Pro)* — a tick box that adds the total column and row; the Format pane sets how the report
  opens.
- The panel folds with **«** and starts folded on narrow visuals. **Format → Layout → Controls** moves it
  to a top bar, or hides it in reading view so the author fixes the view.

---

## Exact numbers

- **Sum, Min, Max, Count** — always exact.
- **Average** — exact with Detail (rows).
- **Count (Distinct)** — choose it in the field well; exact when the same column is also in Dimensions
  or Detail (rows).
- **Ratios** — build them in Format → Ratios (below): exact at any level.
- **Other non-additive DAX** — flagged with a note; bind only the dimensions you compare.

---

## Sorting and Others

- **Click a column header** to sort the rows by it: highest first, lowest first, off.
- **Automatic** order keeps the data order and puts days and months in calendar order.
- **Others (N)** groups the smallest categories beyond Maximum rows / columns (25 by default, up to 200)
  so totals still add up; it does not stretch the color scale.
- **Order by similarity** *(Pro)* puts rows or columns with the same pattern together.

---

## Format pane

- **Style template** — Report theme, Boardroom, Ledger, Editorial, Signal, Aurora, Terrace (the TCViz collection);
  your own settings win. Reports saved with a 1.2 template keep their look.
- **Values** — Show totals *(Pro)*: whether the report opens with totals.
- **Ratios** *(free)* — two ratios: numerator, denominator, name, format.
- **Heatmap colors** — 12 schemes (Viridis and Cividis are colour-blind safe) or Custom.
- **Color rules** — up to three thresholds with their own color; percentages as fractions (0.25).
- **Rows and columns** — order, maximums, Others, similarity.
- **Empty cells**, **Text**, **Layout** (row height, column width, header orientation, cell gap and radius).
- **Legend** *(free, off by default)* — the color scale with its lowest and highest value, below or above
  the table; not drawn in high contrast.
- **Accessibility** *(free)* — high contrast, focus color and width, minimum text size.
- Text on dark cells turns white automatically unless you set the value color.

---

## Filtering

- Click a cell to filter the page; click again to clear; **Ctrl+click** to add.
- With row groups, a cell filters by column, row **and** group.
- A cell in Others filters by all of its categories.
- **Bookmarks** restore the selected cells.

---

## Ratios — margin %, price per unit, conversion rate *(free)*

A ratio measure cannot be added up: summing a margin % across channels gave 72.5 % where the true margin
was 21.9 %. Build it from two additive measures instead:

1. Put **Margin** and **Sales** (both Sum) in **Measures**.
2. **Format → Ratios** → *Ratio 1: numerator* = Margin, *Ratio 1: denominator* = Sales.
3. Optional: a name (default *Margin ÷ Sales*) and a format (default `0.0%`; any Power BI format string,
   such as `0.000`).
4. Choose the ratio in **Value**. Every cell, row total, column total and the grand total is
   SUM(Margin) ÷ SUM(Sales) over its own rows — exact whatever is on the axes.

- Two ratios can be defined. Both measures must be sums or counts.
- The ratio keeps the measures' **positions** in the well: after reordering them, check the ratio.
- With a ratio in Value, **Show as** stays on Absolute.

---

## Accessibility *(free)*

- **Keyboard:** Tab through the panel, column headers, group rows and cells; Enter or Space selects a cell
  (Ctrl to add), sorts by a header or opens a group.
- **Format → Accessibility:** High contrast *Automatic* (Windows) or *On* (black on white, no colour
  scale); Focus color and Focus width of the keyboard outline; Minimum text size (default 6).

---

## Troubleshooting

| What you see | What to do |
|---|---|
| A margin % or rate is wrong, or changes when you change the axes | Build it in **Format → Ratios** from two additive measures and choose it in Value. |
| A ratio shows the wrong measures | The measures were reordered in the well; pick numerator and denominator again. |
| A ratio is missing from Value | Numerator and denominator must be two different measures, both still in the well. |
| The legend does not appear | Format → Legend → Show legend (off by default; not drawn in high contrast). |
| My 1.2 style template is not in the list | Replaced by the collection styles; saved reports keep their look. |
| Show as is greyed out | A ratio is in Value; choose a measure to use Show as. |
| An average differs from the native matrix | Put an ID in **Detail (rows)**. |
| A distinct count is too high | Add that column to Dimensions or Detail (rows) too. |

---

## Free and Pro

Free is a correct pivot, not a cut-down one: 3 dimensions and 2 measures, heatmap, rules, styles, legend,
Others, sorting, exact averages, Ratios and the Accessibility card. Pro adds 10 dimensions and 5 measures, Show as, totals, row groups,
order by similarity and distinct counts of Detail fields. While editing without a licence, Pro features
are drawn working under a *Pro preview* watermark that names them; reading view shows the free result.

---

## What changed in 1.3

- **Ratios** *(free)*: exact margins, prices per unit and rates in every cell and total.
- **Dynamic format strings**: a format string shared by all rows of a measure (a report currency, a
  calculation group) is used for its cells and totals.
- **Collection styles** *(free)*: Report theme plus Boardroom, Ledger, Editorial, Signal, Aurora and Terrace
  replace the 1.2 templates; saved reports keep their look.
- **Legend** *(free)*: the color scale below or above the table, off by default.
- **Accessibility card** *(free)*: high contrast on demand, focus color and width, minimum text size.
- **Pro preview watermark** now names the Pro features in use.

---

## What changed in 1.2

- **Distinct count of → Detail (rows).** Fields already there stay.
- **Weights for averages is gone.** Use an ID in Detail (rows) instead.
- **Controls** now sit in a folding panel on the left (or a top bar, or hidden in reading view).
- **Show value as** moved from the Format pane to **Show as** in the visual; reports keep their mode.

---

Questions: https://github.com/tinocallarisa-web/dynamic-matrix-heatmap/discussions · support@tcviz.com
