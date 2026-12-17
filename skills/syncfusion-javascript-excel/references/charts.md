# Charts

Add Excel charts on a worksheet with `addChart` and `ChartType`.

## Table of contents

- [Add a chart](#add-a-chart)
- [ChartType tokens](#charttype-tokens)
- [Data argument shapes](#data-argument-shapes)
- [Presentation](#presentation)
- [Remove charts](#remove-charts)
- [Internal charts entry](#internal-charts-entry)
- [Gotchas](#gotchas)

## Add a chart

```ts
import { Workbook, ChartType, LegendPosition } from '@syncfusion/ej2-xlsx';

const wb = Workbook.create();
const sheet = wb.sheet(0);

sheet.cell('A1').text = 'Month';
sheet.cell('B1').text = 'Sales';
sheet.cell('A2').text = 'Jan';
sheet.cell('B2').value = 10;
sheet.cell('A3').text = 'Feb';
sheet.cell('B3').value = 20;

const chart = sheet.addChart(
  ChartType.ColumnClustered,
  5,    // row (1-based anchor)
  1,    // column (1-based; 1 = A)
  400,  // width points
  240,  // height points
  'A1:B3', // data range
);

chart.hasTitle = true;
chart.chartTitle = 'Monthly sales';
chart.legend.position = LegendPosition.Bottom;
```

Signature:

```ts
sheet.addChart(
  type,
  row,
  column,
  width,
  height,
  data,     // A1 range | category formulas | ChartData | ''
  values?,  // values formula when data is category side
);
```

Size is in **points** (72 pt = 1 in). Anchor row/column are **1-based**.

## ChartType tokens

Prefer **specific** tokens (not deprecated coarse aliases):

| Prefer | Avoid (deprecated alias) |
|--------|---------------------------|
| `ChartType.ColumnClustered` | `ChartType.Column` |
| `ChartType.BarClustered` | `ChartType.Bar` |
| `ChartType.ScatterMarkers` | `ChartType.Scatter` |
| `ChartType.BarClustered3D` | `ChartType.Bar3D` |

All tokens on `release/36.1.1` (62 distinct, plus the 4 deprecated aliases above):

| Family | Tokens |
|--------|--------|
| Column | `ColumnClustered`, `ColumnStacked`, `ColumnPercentStacked` |
| Bar | `BarClustered`, `BarStacked`, `BarPercentStacked` |
| Line | `Line`, `LineMarkers`, `LineStacked`, `LineStackedMarkers`, `LinePercentStacked`, `LinePercentStackedMarkers` |
| Pie / doughnut | `Pie`, `PieExploded`, `PieOfPie`, `BarOfPie`, `Doughnut`, `DoughnutExploded` |
| Scatter | `ScatterMarkers`, `ScatterLine`, `ScatterLineMarkers`, `ScatterSmooth`, `ScatterSmoothMarkers` |
| Bubble | `Bubble`, `Bubble3D` |
| Area | `Area`, `AreaStacked`, `AreaPercentStacked` |
| 3-D column / bar | `Column3D`, `ColumnClustered3D`, `ColumnStacked3D`, `ColumnPercentStacked3D`, `BarClustered3D`, `BarStacked3D`, `BarPercentStacked3D` |
| 3-D other | `Line3D`, `Pie3D`, `PieExploded3D`, `Area3D`, `AreaStacked3D`, `AreaPercentStacked3D` |
| Surface | `Surface3D`, `SurfaceNoColor3D`, `SurfaceContour`, `SurfaceNoColorContour` |
| Radar | `Radar`, `RadarMarkers`, `RadarFilled` |
| Stock | `StockHighLowClose`, `StockOpenHighLowClose`, `StockVolumeHighLowClose`, `StockVolumeOpenHighLowClose` |
| Combination | `ColumnClusteredLine`, `ColumnClusteredLineSecondaryAxis` |
| Extended (Excel 2016+) | `BoxAndWhisker`, `Funnel`, `Pareto`, `Sunburst`, `TreeMap`, `Waterfall`, `Histogram`, `FilledMap` |

Stock charts need their series in a fixed order:

| Token | Series order |
|-------|--------------|
| `StockHighLowClose` | High, Low, Close |
| `StockOpenHighLowClose` | Open, High, Low, Close |
| `StockVolumeHighLowClose` | Volume, High, Low, Close |
| `StockVolumeOpenHighLowClose` | Volume, Open, High, Low, Close |

In the two volume variants, volume is drawn as columns on the primary axis and prices on the secondary axis.

Combination charts: every series is a clustered column except the last, which is a line. `ColumnClusteredLineSecondaryAxis` plots the line on the secondary value axis. Override one series with `ChartSeries.serieType` (2-D column, line or area tokens only; others throw `InvalidChartError`), and put a series on the secondary value axis with `ChartSeries.usePrimaryAxis = false` (at least one series must stay on the primary axis, or save throws).

`FilledMap` expects place names as categories. The extended layouts (`BoxAndWhisker`, `Funnel`, `Pareto`, `Sunburst`, `TreeMap`, `Waterfall`, `Histogram`, `FilledMap`) are not classic charts and need Excel 2016+.

Use as `ChartType.ColumnClustered` (const object), not a TypeScript `enum` import pattern.

## Data argument shapes

```ts
// 1) Single A1 range (categories + values block)
sheet.addChart(ChartType.Line, 10, 1, 360, 200, 'A1:B5');

// 2) Empty chart, then series via Chart.addSeries
const empty = sheet.addChart(ChartType.Pie, 10, 8, 300, 200, '');
// empty.addSeries(… ) per Chart API

// 3) Category + values formulas (string / arrays) — see TSDoc on addChart
// sheet.addChart(type, r, c, w, h, categories, values)
```

`ChartData` descriptor is available for structured data-only setups.

## Presentation

On the returned `Chart`:

```ts
chart.hasTitle = true;
chart.chartTitle = 'Revenue';

chart.legend.position = LegendPosition.Right;
// LegendPosition: Bottom | Top | Left | Right | Corner

// Axes, series formatting, data labels, 3D view via
// ChartAxis, ChartSeries, ChartDataLabels, ChartView3D, etc.
```

Related exports: `DataLabelPosition`, `TickMarkType`, `ChartFillType`, series format types.

## Remove charts

```ts
sheet.removeChart(chart);
// or sheet.removeChart(0) by zero-based index among sheet charts
```

## Internal charts entry

The package documents a **host-only** path:

`@syncfusion/ej2-xlsx/internal/charts`

That surface (`createOfficeChart`, `parseOfficeChart`, …) is for host integrations. **Do not** teach it in normal application samples. Application authors use **`Worksheet.addChart`** and related public `Chart*` types from `@syncfusion/ej2-xlsx`.

## Gotchas

- Charts store references/formulas as text; values are not calculated by this library.
- Prefer non-deprecated `ChartType` tokens for forward compatibility.
- Anchors and sizes are not pixel CSS units — they are worksheet drawing points.
- Extended layouts (funnel, sunburst, …) need Excel versions that support them.
- If you rename a sheet and then pass an unqualified range such as `'A1:B3'` to `addChart`, the chart formulas use the sheet's original name (`Sheet1!…`) and Excel shows `#REF!` series names. Pass a qualified range (`'Data!A1:B3'`).
- Excel reads `Line`, `LineStacked`, `LinePercentStacked`, `ScatterMarkers`, `ScatterLine` and `ScatterSmooth` back as the marker or smooth variant (the files open fine). Verified on `release/36.1.1`; use the `*Markers` tokens when you need markers explicitly.
- `Histogram` is stored with layout id `clusteredColumn`, which is what Excel itself uses for histograms.

## Axis titles and legend (verified)

```ts
chart.hasTitle = true;
chart.chartTitle = 'Sales by Product';
chart.primaryCategoryAxis.title = 'Product';
chart.primaryValueAxis.title = 'Line Total (USD)';
chart.hasLegend = true;
chart.legend.position = LegendPosition.Bottom;
```

Chart data ranges may contain formulas that point to other sheets (for example `Summary!A2:A6` holding `=Invoice!B10`); the library does not calculate them or write cached values, so charts render correctly only after Excel recalculates on open.
