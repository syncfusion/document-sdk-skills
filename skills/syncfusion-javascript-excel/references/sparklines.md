# Sparklines

In-cell mini charts (line, column, win/loss) through `worksheet.sparklineGroups`. Verified against the `release/36.1.1` branch of `@syncfusion/ej2-xlsx`.

## Table of contents

- [Model](#model)
- [Quick example](#quick-example)
- [Groups collection](#groups-collection)
- [SparklineGroup properties](#sparklinegroup-properties)
- [Adding sparklines](#adding-sparklines)
- [Colors](#colors)
- [Round-trip](#round-trip)

## Model

- A **group** holds shared type, colors, and display flags; it contains many **sparklines** (one data range plotted into one cell each).
- Sparklines are stored in the worksheet extension list (`x14` namespace); Excel 2010+ renders them. The library does not render them.
- Style is per group, not per sparkline. One sparkline plots a single row or column range (multiple ranges are not supported).
- **Node.js needs a DOM for sparklines.** Saving a sheet with sparklines (`document is not defined`) and opening a file that contains them (`Failed to parse worksheet part`) use `document.createElementNS` / `DOMParser`. Browsers have them; in plain Node install a DOM first, e.g. `npm i jsdom` and, before any workbook code: `const { window } = new JSDOM(''); Object.assign(globalThis, { document: window.document, DOMParser: window.DOMParser, XMLSerializer: window.XMLSerializer });`. Verified on `release/36.1.1`.

## Quick example

```ts
import { Workbook } from '@syncfusion/ej2-xlsx';

const wb = Workbook.create();
const sheet = wb.sheet(0);
sheet.name = 'Data';
[[10, 20, 15, 25], [5, -3, 8, 2]].forEach((row, r) =>
  row.forEach((v, c) => { sheet.cell(r + 1, c + 1).value = v; }));

const group = sheet.sparklineGroups.add();   // new group (line type)
group.sparklineType = 'column';
group.showHighPoint = true;
group.highPointColor = { rgb: 'FF00B050' };
group.sparklineColor = { rgb: 'FF4472C4' };
group.sparklines.add('A1:D2', 'E1:E2');      // one sparkline per row, placed in E1 and E2

const bytes = await wb.save();
```

## Groups collection

`sheet.sparklineGroups` (`SparklineGroups`, a read-only array of groups):

| Member | Notes |
|---|---|
| `add()` | Creates and returns a new `SparklineGroup` |
| `remove(group)` / `removeAt(index)` | `removeAt` is 0-based; out-of-range indexes are ignored |
| `length`, `[index]`, iteration | Array reads |

Throws `InvalidWorksheetError` on a non-worksheet sheet.

## SparklineGroup properties

| Property | Type / notes |
|---|---|
| `sparklineType` | `'line'` (default) \| `'column'` \| `'stacked100'` (win/loss) |
| `sparklines` | `Sparklines` collection (see below) |
| `displayAxis` | Show horizontal axis. Default `false` |
| `displayHiddenCells` | Plot data in hidden rows/columns. Default `false` |
| `plotRightToLeft` | Default `false` |
| `showFirstPoint`, `showLastPoint`, `showHighPoint`, `showLowPoint`, `showNegativePoint` | Highlight points. Default `false` |
| `showMarkers` | Line sparklines only. Default `false` |
| `displayEmptyCellsAs` | `'gap'` (default) \| `'zero'` \| `'span'` |
| `verticalAxisMinimum`, `verticalAxisMaximum` | `{ type: 'auto' \| 'same' \| 'custom', customValue? }`; set `customValue` with `'custom'` (without it the bound is silently not written, no error) |
| `horizontalDateAxis` | Use dates for the X axis. Default `false` |
| `horizontalDateAxisRange` | Range of dates, used with `horizontalDateAxis` |
| `lineWeight` | Points, default `0.75` |
| color properties | See [Colors](#colors) |

```ts
group.verticalAxisMinimum = { type: 'custom', customValue: 0 };
group.verticalAxisMaximum = { type: 'same' };
group.displayEmptyCellsAs = 'zero';
```

## Adding sparklines

`group.sparklines` (`Sparklines`) is **not an array**; create items only with `add`:

| Member | Notes |
|---|---|
| `add(dataRange, referenceRange, isVertical?)` | One sparkline per data row (per column when `isVertical` is `true`) mapped to the cells of `referenceRange`. With `isVertical`, `referenceRange` must be a **column** of target cells with one cell per data column (`add('D6:G17', 'D18:D21', true)`); a row such as `D18:G18` throws `InvalidAddressError` |
| `count`, `get(index)`, `toArray()` | `get` returns `undefined` out of range |
| `remove(sparkline)` | Returns `true` if removed |

```ts
group.sparklines.add('D6:G17', 'H6:H17');  // 12 sparklines, one per row
group.sparklines.add('D6:G6', 'H6');       // a single sparkline
group.sparklines.add('D6:G7', 'H6:I6');    // rows of the data range across reference columns
group.sparklines.add('Data!$D$6:$G$17', 'H6:H17'); // sheet prefix on the data range is kept

const s = group.sparklines.get(0);
console.log(s?.referenceCell, s?.dataRange); // each Sparkline has these two string fields
```

Throws `InvalidAddressError` when an address is malformed or the reference range does not fit the data range. If the number of data lines and target cells differ, every sparkline plots the whole data range (XlsIO behavior).

Unqualified data ranges are written sheet-qualified and absolute on save.

## Colors

Color properties take a `Color`-shaped object. Use ARGB (`'FF4472C4'`) or 6-digit RGB (`'4472C4'`, `FF` alpha added). Prefer `rgb`; theme/indexed colors are not reliably written.

| Property | Used when |
|---|---|
| `sparklineColor` | Always (series) |
| `axisColor` | `displayAxis` |
| `firstPointColor`, `lastPointColor`, `highPointColor`, `lowPointColor`, `negativePointColor` | matching `show*Point` flag |
| `markersColor` | `showMarkers` |

A group created with `add()` has every color set to black (`FF000000`); set the ones you want to change.

## Round-trip

Sparkline groups on an opened workbook are loaded and editable (`ws.sparklineGroups[0].sparklines.count`). Colors absent in the file stay absent.
