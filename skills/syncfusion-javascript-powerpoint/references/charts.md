# Working with Charts

## Table of Contents

- [Overview](#overview)
- [Creating a chart from scratch](#creating-a-chart-from-scratch)
- [Creating a chart from an Excel sheet](#creating-a-chart-from-an-excel-sheet)
- [Creating a custom (combination) chart](#creating-a-custom-combination-chart)
- [Creating a scatter chart](#creating-a-scatter-chart)
- [Editing chart data](#editing-chart-data)
- [Refreshing the chart](#refreshing-the-chart)
- [Chart title](#chart-title)
- [Chart area](#chart-area)
- [Chart plot area](#chart-plot-area)
- [Chart legend](#chart-legend)
- [Chart axes](#chart-axes)
- [Series and data labels](#series-and-data-labels)
- [Removing a chart](#removing-a-chart)
- [Supported chart types](#supported-chart-types)
- [Common Gotchas](#common-gotchas)

---

## Overview

A chart visualizes numeric data. Each chart is a graphic frame on the slide plus an embedded workbook that holds the category and value cells. Add one with `slide.shapes.addChart`.

ChartEx types (box and whisker, funnel, Pareto, sunburst, treemap, and waterfall) are not supported and are refused by `addChart`.

```typescript
import { Presentation, SlideLayoutType, OfficeChartType, Chart } from '@syncfusion/ej2-pptx';
```

Bounds are in points. Chart colors are `RRGGBB` strings. `save()` returns a `Uint8Array`.

Chart cell coordinates in `chartData.setValue(row, column, value)` and `getRange(firstRow, firstColumn, lastRow, lastColumn)` are 1-based.

---

## Creating a chart from scratch

Write the cells with `chart.chartData.setValue`, add each series with `chart.series.add`, and bind series values and category labels with `chart.chartData.getRange`.

```typescript
import { Presentation, SlideLayoutType, OfficeChartType } from '@syncfusion/ej2-pptx';

const pptxDoc = Presentation.create();
const slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });

const chart = slide.shapes.addChart({
  bounds: { x: 100, y: 10, width: 700, height: 500 },
});
chart.chartTitle = 'Sales Analysis';

// Row 1: series names.
chart.chartData.setValue(1, 2, 'Jan');
chart.chartData.setValue(1, 3, 'Feb');
chart.chartData.setValue(1, 4, 'March');
// Rows 2-4: category in column 1, then values.
chart.chartData.setValue(2, 1, 2010);
chart.chartData.setValue(2, 2, 60);
chart.chartData.setValue(2, 3, 70);
chart.chartData.setValue(2, 4, 80);
chart.chartData.setValue(3, 1, 2011);
chart.chartData.setValue(3, 2, 80);
chart.chartData.setValue(3, 3, 70);
chart.chartData.setValue(3, 4, 60);
chart.chartData.setValue(4, 1, 2012);
chart.chartData.setValue(4, 2, 60);
chart.chartData.setValue(4, 3, 70);
chart.chartData.setValue(4, 4, 80);

const seriesJan = chart.series.add('Jan');
seriesJan.values = chart.chartData.getRange(2, 2, 4, 2);
const seriesFeb = chart.series.add('Feb');
seriesFeb.values = chart.chartData.getRange(2, 3, 4, 3);
const seriesMarch = chart.series.add('March');
seriesMarch.values = chart.chartData.getRange(2, 4, 4, 4);

chart.primaryCategoryAxis.categoryLabels = chart.chartData.getRange(2, 1, 4, 1);
chart.chartType = OfficeChartType.ColumnClustered;

const bytes = await pptxDoc.save();
```

---

## Creating a chart from an Excel sheet

Pass `from` to copy cells from a workbook into a new minimal embedded sheet. Provide `bytes` (a `Uint8Array` of an `.xlsx` file) or a host `workbook`, plus an optional sheet name or zero-based index and an A1 `range`.

The range must be a single two-column area (categories left, values right). The default is `A2:B4`. Formulas are not calculated; cell values at add time are copied. The embedded workbook is not a full copy of the source package.

```typescript
// excelBytes is a Uint8Array of an .xlsx file with categories in column A and values in column B.
const chart = slide.shapes.addChart({
  type: OfficeChartType.Pie,
  name: 'Share',
  bounds: { x: 40, y: 40, width: 420, height: 280 },
  from: {
    bytes: excelBytes,
    sheet: 0,
    range: 'A2:B5',
  },
});
```

---

## Creating a custom (combination) chart

Combine different chart types in one chart by setting `seriesType` on each series.

```typescript
const chart = slide.shapes.addChart({
  type: OfficeChartType.ColumnClustered,
  bounds: { x: 100, y: 80, width: 500, height: 350 },
});
chart.chartTitle = 'Sales comparison';
chart.chartTitleArea.bold = true;

chart.chartData.setValue(1, 1, 'Month');
chart.chartData.setValue(2, 1, 'July');
chart.chartData.setValue(3, 1, 'August');
chart.chartData.setValue(1, 2, '2013');
chart.chartData.setValue(2, 2, 35);
chart.chartData.setValue(3, 2, 47);
chart.chartData.setValue(1, 3, '2014');
chart.chartData.setValue(2, 3, 30);
chart.chartData.setValue(3, 3, 25);

const serie2013 = chart.series.add('2013');
serie2013.values = chart.chartData.getRange(2, 2, 3, 2);
serie2013.seriesType = OfficeChartType.Line;

const serie2014 = chart.series.add('2014');
serie2014.values = chart.chartData.getRange(2, 3, 3, 3);
serie2014.seriesType = OfficeChartType.Area;
```

---

## Creating a scatter chart

Set `chartType` to `OfficeChartType.ScatterMarkers`, write the X and Y cells, and assign `chart.dataRange`.

```typescript
const chart = slide.shapes.addChart({ bounds: { x: 100, y: 10, width: 700, height: 500 } });
chart.chartType = OfficeChartType.ScatterMarkers;

chart.chartData.setValue(1, 1, 'X-Axis');
chart.chartData.setValue(1, 2, 'Y-Axis');
chart.chartData.setValue(2, 1, 1);
chart.chartData.setValue(3, 1, 5);
chart.chartData.setValue(4, 1, 10);
chart.chartData.setValue(2, 2, 10);
chart.chartData.setValue(3, 2, 5);
chart.chartData.setValue(4, 2, 1);

chart.dataRange = chart.chartData.getRange(1, 1, 4, 2);
chart.isSeriesInRows = false;
chart.chartTitle = 'Scatter Markers Chart';
chart.hasLegend = false;
```

---

## Editing chart data

Charts in an existing presentation can be edited. Write cells with `chart.chartData.setValue`, then call `chart.refresh()`. The same edits work on a chart created in the same session.

```typescript
import { Presentation, Chart } from '@syncfusion/ej2-pptx';

const pptxDoc = await Presentation.open(data);
const chart = pptxDoc.slides[0].shapes[0] as Chart;

chart.chartData.setValue(1, 2, 'Jan');
chart.chartData.setValue(1, 3, 'Feb');
chart.chartData.setValue(1, 4, 'March');
chart.chartData.setValue(2, 1, 2010);
chart.chartData.setValue(2, 2, 60);
chart.chartData.setValue(2, 3, 70);
chart.chartData.setValue(2, 4, 80);

chart.refresh();
const bytes = await pptxDoc.save();
```

A chart linked only to an external workbook cannot be edited.

---

## Refreshing the chart

`chart.refresh()` re-opens the embedded workbook, rebuilds the chart from the current cells and series formulas, and rewrites the chart part. It does not run a full Excel calculation, evaluate trendlines, or fetch an external workbook.

`refresh` requires an embedded package. When `chart.hasEmbeddedPackage` is `false` (external-only data), the call throws.

---

## Chart title

Set `chart.chartTitle` and format `chart.chartTitleArea`.

```typescript
chart.chartTitle = 'Sales Analysis';
chart.chartTitleArea.fontName = 'Calibri';
chart.chartTitleArea.bold = true;
chart.chartTitleArea.color = '5AF2EE';
chart.chartTitleArea.size = 14;
```

---

## Chart area

`chart.chartArea` is the frame around the whole chart. Customize `line`, `fill`, and the fill `transparency`.

```typescript
const chartArea = chart.chartArea;
chartArea.line.color = 'F25AD6';
chartArea.line.weightPt = 10;
chartArea.fill.type = 'solid';
chartArea.fill.foreColor = 'F2715A';
chartArea.fill.transparency = 0.5;
```

---

## Chart plot area

`chart.plotArea` is the region where the series are drawn. It has the same `line` and `fill` options.

```typescript
const plot = chart.plotArea;
plot.line.color = '5A78F2';
plot.line.weightPt = 3;
plot.fill.type = 'solid';
plot.fill.foreColor = 'F25AA9';
plot.fill.transparency = 0.7;
```

---

## Chart legend

`chart.legend` exposes `position`, `frameFormat` (`fill`, `line`), and `textArea`. `chart.hasLegend` shows or hides the legend.

```typescript
chart.legend.position = 'left';

chart.legend.frameFormat.fill.type = 'solid';
chart.legend.frameFormat.fill.transparency = 0.7;
chart.legend.frameFormat.fill.foreColor = 'F25AA9';
chart.legend.frameFormat.line.color = '5A78F2';
chart.legend.frameFormat.line.weightPt = 3;

chart.legend.textArea.fontName = 'Calibri';
chart.legend.textArea.bold = true;
chart.legend.textArea.italic = true;
chart.legend.textArea.color = '5AF2EE';
chart.legend.textArea.size = 14;
```

---

## Chart axes

A chart has `primaryCategoryAxis` and `primaryValueAxis`.

```typescript
chart.primaryCategoryAxis.title = 'Products';
chart.primaryValueAxis.title = 'In Dollars';

chart.primaryCategoryAxis.line.color = '5A78F2';
chart.primaryCategoryAxis.line.weightPt = 3;

chart.primaryCategoryAxis.titleArea.fontName = 'Calibri';
chart.primaryCategoryAxis.titleArea.bold = true;
chart.primaryCategoryAxis.titleArea.italic = true;
chart.primaryCategoryAxis.titleArea.color = '5AF2EE';
chart.primaryCategoryAxis.titleArea.size = 14;

chart.primaryCategoryAxis.maximumValue = 14.0;
chart.primaryValueAxis.numberFormat = '0.0';
chart.primaryValueAxis.hasMajorGridLines = false;
chart.primaryValueAxis.hasMinorGridLines = true;

chart.primaryCategoryAxis.categoryLabels = chart.chartData.getRange(2, 1, 11, 1);
```

---

## Series and data labels

Add a series with `chart.series.add(name)`, bind `values`, and set `seriesType` for combination charts (see above).

> **Check before using:** the staging UG pages "Chart Series" and "Chart Data Labels" still describe an older model (`slide.addChart`, `commitSeriesFormat`, `commitSeriesDataLabels`, `setSeriesValueCells`). The main Charts page and the other chart topics now use `slide.shapes.addChart`, `chart.chartData`, and `chart.series.add`. Do not mix the two models. Confirm series-format and data-label members against the installed `@syncfusion/ej2-pptx` typings before generating code for them.

---

## Removing a chart

A chart is a shape. Remove it with `slide.shapes.remove`. Unshared chart parts are removed from the package.

```typescript
import { Presentation, Chart } from '@syncfusion/ej2-pptx';

const pptxDoc = await Presentation.open(data);
const slide = pptxDoc.slides[0];
const chart = slide.shapes[0] as Chart;

slide.shapes.remove(chart);

const bytes = await pptxDoc.save();
```

A chart created in the same session can be removed by passing the handle returned by `addChart` to `shapes.remove`.

---

## Supported chart types

Pass an `OfficeChartType` member as `type` to `addChart`, or assign it to `chart.chartType` or `series.seriesType`.

| Chart type | Members |
|---|---|
| Column | `ColumnClustered`, `ColumnStacked`, `ColumnPercentStacked`, `Column3D`, `ColumnClustered3D`, `ColumnStacked3D`, `ColumnPercentStacked3D` |
| Bar | `BarClustered`, `BarStacked`, `BarPercentStacked`, `BarClustered3D`, `BarStacked3D`, `BarPercentStacked3D` |
| Line | `Line`, `LineStacked`, `LinePercentStacked`, `LineMarkers`, `LineStackedMarkers`, `LinePercentStackedMarkers`, `Line3D` |
| Pie | `Pie`, `PieExploded`, `Pie3D`, `PieExploded3D`, `PieOfPie`, `BarOfPie` |
| Doughnut | `Doughnut`, `DoughnutExploded` |
| Scatter | `ScatterMarkers`, `ScatterLine`, `ScatterLineMarkers`, `ScatterSmooth`, `ScatterSmoothMarkers` |
| Bubble | `Bubble`, `Bubble3D` |
| Area | `Area`, `AreaStacked`, `AreaPercentStacked`, `Area3D`, `AreaStacked3D`, `AreaPercentStacked3D` |
| Surface | `Surface3D` |

Deprecated aliases `Column`, `Bar`, `Scatter`, and `Bar3D` map to a primary classic value.

---

## Common Gotchas

| Issue | Cause | Fix |
|---|---|---|
| `slide.addChart` is not a function | Older API | Use `slide.shapes.addChart({ type, bounds })` |
| Type given as a string such as `'ColumnClustered'` | Older style | Pass `OfficeChartType.ColumnClustered` |
| ChartEx type rejected | Funnel, waterfall, sunburst, treemap, Pareto, box-and-whisker unsupported | Use a type from the table above |
| Edited cells do not show | `refresh()` was not called | Call `chart.refresh()` after `setValue` edits on an opened file |
| `refresh()` throws | `hasEmbeddedPackage` is `false` | External-only charts cannot be refreshed or edited |
| Cell index off by one | `chartData` is 1-based | Row 1 / column 1 is the first cell |
| `from.range` fails | Not a single two-column area | Use a range such as `A2:B5` |
