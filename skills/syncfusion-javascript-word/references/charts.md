# Charts

Create charts in a paragraph, set data and series, format the title, chart area, plot area, and legend, and modify or remove charts.

## Table of contents

- [Create a chart](#create-a-chart)
- [Modify chart data](#modify-chart-data)
- [Remove a chart](#remove-a-chart)
- [Chart title](#chart-title)
- [Chart area](#chart-area)
- [Plot area](#plot-area)
- [Legend](#legend)
- [Supported chart kinds](#supported-chart-kinds)

## Create a chart

`paragraph.appendChart(ChartType, width, height)` creates and appends a chart (size in points). Data goes in `chart.chartData` (1-based row and column); series reference ranges with `getRange(firstRow, firstColumn, lastRow, lastColumn)`.

```ts
import { WordDocument, ChartType } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const section = document.lastSection;
const paragraph = section.body.paragraphs[0];

const chart = paragraph.appendChart(ChartType.Pie, 446, 270);
chart.chartTitle = 'Best Selling Products';
chart.chartTitleArea.fontName = 'Calibri';
chart.chartTitleArea.size = 14;

// Data
chart.chartData.setValue(1, 1, '');
chart.chartData.setValue(1, 2, 'Sales');
chart.chartData.setValue(2, 1, 'Phyllis Lapin');
chart.chartData.setValue(2, 2, 141.396);
chart.chartData.setValue(3, 1, 'Stanley Hudson');
chart.chartData.setValue(3, 2, 80.368);
chart.chartData.setValue(4, 1, 'Bernard Shah');
chart.chartData.setValue(4, 2, 71.155);

// Series named "Sales"
const pieSeries = chart.addSeries('Sales');
pieSeries.categoryLabels = chart.chartData.getRange(2, 1, 4, 1);
pieSeries.values = chart.chartData.getRange(2, 2, 4, 2);

// Background colors
chart.chartArea.fill.foreColor = '#D3D3D3';
chart.plotArea.fill.foreColor = '#D3D3D3';

await document.save('Chart.docx');
```

To place a chart in a group shape, create it with `new Chart(document)` and set `chartType`, `width`, `height` ([shapes-and-text-boxes.md](shapes-and-text-boxes.md)).

## Modify chart data

```ts
import { WordDocument, Chart } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const paragraph = document.lastParagraph;
const chart = paragraph.items[0] as Chart;

chart.chartData.setValue(2, 2, 120);
chart.chartData.setValue(3, 2, 60);
chart.chartData.setValue(4, 2, 70);
```

## Remove a chart

```ts
import { WordDocument, Chart } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const paragraph = document.lastParagraph;
for (const item of paragraph.items) {
  if (item instanceof Chart) {
    paragraph.items.remove(item);
    break;
  }
}
```

## Chart title

```ts
chart.chartTitle = 'Purchase Details';          // set
chart.chartTitle = '';                           // remove the title

// Title area
chart.chartTitleArea.fontName = 'Calibri';
chart.chartTitleArea.size = 14;
chart.chartTitleArea.bold = true;
chart.chartTitleArea.color = '#FF0000';
```

## Chart area

```ts
chart.height = 300;
chart.width = 500;

chart.chartArea.line.color = '#0000FF';          // border
chart.chartArea.fill.type = 'solid';
chart.chartArea.fill.foreColor = '#D3D3D3';
chart.chartArea.fill.transparency = 0.5;
```

## Plot area

```ts
chart.plotArea.line.color = '#0000FF';           // border
chart.plotArea.fill.type = 'solid';
chart.plotArea.fill.foreColor = '#D3D3D3';
chart.plotArea.fill.transparency = 0.5;
```

## Legend

```ts
import { LegendPosition } from '@syncfusion/ej2-docx';

chart.hasLegend = true;
chart.legend.position = LegendPosition.Right;

// Border and text
chart.legend.frameFormat.line.color = '#000000';
chart.legend.textArea.bold = true;
chart.legend.textArea.color = '#FF69B4';
chart.legend.textArea.fontName = 'Times New Roman';
chart.legend.textArea.size = 10;
```

## Supported chart kinds

The documentation lists: column, bar, line, pie, doughnut, scatter, bubble, area, and 3D charts. The only `ChartType` member the documentation uses in code is `ChartType.Pie`; for other kinds read the exported `ChartType` enum in the installed typings rather than guessing member names.
