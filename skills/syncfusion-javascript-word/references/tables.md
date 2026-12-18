# Tables

Create, nest, format, resize, style, merge, and remove tables.

## Table of contents

- [Create a table](#create-a-table)
- [Create a table dynamically](#create-a-table-dynamically)
- [Nested table](#nested-table)
- [Image in a table cell](#image-in-a-table-cell)
- [Format a table and row](#format-a-table-and-row)
- [Resize a table](#resize-a-table)
- [Built-in table styles](#built-in-table-styles)
- [Table style options](#table-style-options)
- [Custom table style](#custom-table-style)
- [Apply a base style](#apply-a-base-style)
- [Merge cells](#merge-cells)
- [Repeat a header row](#repeat-a-header-row)
- [Prevent rows breaking across pages](#prevent-rows-breaking-across-pages)
- [Iterate table elements](#iterate-table-elements)
- [Remove a table or row](#remove-a-table-or-row)

Cell content is added with `cell.appendParagraph().appendText('…')` (a cell is a text body).

## Create a table

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const section = document.sections[0];

// Add a table and create a 3 x 2 grid (rows, columns)
const table = section.body.appendTable();
table.resetCells(3, 2);

table.rows[0].cells[0].appendParagraph().appendText('Item');
table.rows[0].cells[1].appendParagraph().appendText('Price($)');
table.rows[1].cells[0].appendParagraph().appendText('Apple');
table.rows[1].cells[1].appendParagraph().appendText('50');
table.rows[2].cells[0].appendParagraph().appendText('Orange');
table.rows[2].cells[1].appendParagraph().appendText('30');
```

## Create a table dynamically

```ts
const table = section.body.appendTable();
table.resetCells(1, 2);

table.rows[0].cells[0].width = 200;
table.rows[0].cells[0].appendParagraph().appendText('Item');
table.rows[0].cells[1].width = 200;
table.rows[0].cells[1].appendParagraph().appendText('Price($)');

const fruits: Array<[string, string]> = [['Apple', '50'], ['Orange', '30'], ['Banana', '20'], ['Grapes', '70']];
for (const [name, price] of fruits) {
  const row = table.appendRow();
  row.cells[0].width = 200;
  row.cells[0].appendParagraph().appendText(name);
  row.cells[1].width = 200;
  row.cells[1].appendParagraph().appendText(price);
}
```

## Nested table

```ts
const table = section.body.appendTable();
table.resetCells(3, 2);
table.rows[0].cells[0].appendParagraph().appendText('Item');
table.rows[0].cells[1].appendParagraph().appendText('Price($)');
table.rows[1].cells[0].appendParagraph().appendText('Items with same price');

// Add a nested table into a cell
const nestTable = table.rows[1].cells[0].appendTable();
nestTable.resetCells(3, 1);

let nestedCell = nestTable.rows[0].cells[0];
nestedCell.width = 200;
nestedCell.appendParagraph().appendText('Apple');
nestedCell = nestTable.rows[1].cells[0];
nestedCell.width = 200;
nestedCell.appendParagraph().appendText('Orange');
nestedCell = nestTable.rows[2].cells[0];
nestedCell.width = 200;
nestedCell.appendParagraph().appendText('Mango');

table.rows[1].cells[1].appendParagraph().appendText('85');
```

## Image in a table cell

```ts
const response = await fetch('Image.png');
const imageBytes = new Uint8Array(await response.arrayBuffer());
const picture = table.rows[1].cells[1].appendParagraph().appendImage(imageBytes);
picture.height = 75;
picture.width = 60;
```

## Format a table and row

```ts
import {
  WordDocument, BorderStyle, Color, Table, TableCellVerticalAlignment, TableRow, TableRowHeightRule,
} from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const table = document.sections[0].tables[0] as Table;

table.title = 'PriceDetails';
table.description = 'This table shows the price details of various fruits';
table.indentFromLeft = 50;
table.tableFormat.backColor = Color.Red;
table.tableFormat.paddings.all = 10;          // left, right, top, bottom padding of all cells
table.tableFormat.isAutoResized = true;       // auto resize based on content

// Borders
table.tableFormat.borders.lineWidth = 2;
table.tableFormat.borders.horizontal.lineWidth = 2;
table.tableFormat.borders.vertical.lineWidth = 2;
table.tableFormat.borders.color = '#FF0000';
table.tableFormat.borders.horizontal.color = '#FF0000';
table.tableFormat.borders.vertical.color = Color.Red;
table.tableFormat.borders.borderType = BorderStyle.Double;

// Row height and cell vertical alignment
const row = table.rows[0] as TableRow;
row.height = 20;
row.heightType = TableRowHeightRule.AtLeast;
for (const cell of table.rows[0].cells) {
  cell.cellFormat.verticalAlignment = TableCellVerticalAlignment.Center;
}
```

Cell shading: `cell.cellFormat.backColor = '#008000'`.

## Resize a table

```ts
import { AutoFitType, Table, TableRowHeightRule } from '@syncfusion/ej2-docx';

const section = document.sections[0];
(section.tables[0] as Table).autoFit(AutoFitType.FitToContent);       // fit its contents
(section.tables[1] as Table).autoFit(AutoFitType.FitToWindow);        // fit the window/page width
const third = section.tables[2] as Table;
third.autoFit(AutoFitType.FixedColumnWidth);                          // fixed column width
third.rows[0].heightType = TableRowHeightRule.AtLeast;
```

## Built-in table styles

```ts
import { BuiltinTableStyle, Table } from '@syncfusion/ej2-docx';

const table = document.sections[0].tables[0] as Table;
table.applyStyle(BuiltinTableStyle.LightShading);
```

`BuiltinTableStyle.TableGrid` is also used in the documentation (as a base style).

## Table style options

```ts
table.applyStyle(BuiltinTableStyle.LightShading);
table.applyStyleForBandedColumns = true;
table.applyStyleForBandedRows = true;
table.applyStyleForFirstColumn = false;
table.applyStyleForFirstRow = true;
table.applyStyleForLastColumn = true;
table.applyStyleForLastRow = false;
```

## Custom table style

```ts
import { Color, ConditionalFormattingType, Table } from '@syncfusion/ej2-docx';

const table = document.sections[0].tables[0] as Table;
const tableStyle = document.addTableStyle('CustomStyle');

// Whole-table formatting
tableStyle.tableProperties.rowStripe = 1;
tableStyle.tableProperties.columnStripe = 1;
tableStyle.tableProperties.paddings.top = 0;
tableStyle.tableProperties.paddings.bottom = 0;
tableStyle.tableProperties.paddings.left = 5.4;
tableStyle.tableProperties.paddings.right = 5.4;

// Conditional formatting
const firstRowStyle = tableStyle.conditionalFormattingStyles.add(ConditionalFormattingType.FirstRow);
firstRowStyle.characterFormat.bold = true;
firstRowStyle.characterFormat.textColor = Color.White;
firstRowStyle.cellProperties.backgroundColor = Color.Blue;

const firstColumnStyle = tableStyle.conditionalFormattingStyles.add(ConditionalFormattingType.FirstColumn);
firstColumnStyle.characterFormat.bold = true;

const oddRowBandingStyle = tableStyle.conditionalFormattingStyles.add(ConditionalFormattingType.OddRowBand);
oddRowBandingStyle.cellProperties.backgroundColor = Color.WhiteSmoke;

// Apply by name
table.applyStyle('CustomStyle');
```

Conditional formatting entries also expose `paragraphFormat` (for example `firstRowStyle.paragraphFormat.horizontalAlignment = ParagraphAlignment.Center`).

## Apply a base style

A built-in or custom style can be the base style of another custom table style:

```ts
import { BuiltinTableStyle, Color, ConditionalFormattingType } from '@syncfusion/ej2-docx';

const tableStyle = document.addTableStyle('CustomStyle1');
const firstRowStyle = tableStyle.conditionalFormattingStyles.add(ConditionalFormattingType.FirstRow);
firstRowStyle.characterFormat.bold = true;
tableStyle.applyBaseStyle(BuiltinTableStyle.TableGrid);   // built-in base
table.applyStyle('CustomStyle1');

const tableStyle2 = document.addTableStyle('CustomStyle3');
tableStyle2.tableProperties.rowStripe = 1;
const firstRow2 = tableStyle2.conditionalFormattingStyles.add(ConditionalFormattingType.FirstRow);
firstRow2.cellProperties.backgroundColor = Color.Blue;
tableStyle2.applyBaseStyle('CustomStyle2');               // custom base (defined with addTableStyle('CustomStyle2'))
```

## Merge cells

```ts
const table = section.body.appendTable();
table.resetCells(5, 5);

// Horizontal: row index 2, from cell index 1 through 4
table.applyHorizontalMerge(2, 1, 4);

// Vertical: column index 2, from row index 1 through 4
table.applyVerticalMerge(2, 1, 4);
```

## Repeat a header row

```ts
import { TableRowHeightRule } from '@syncfusion/ej2-docx';

const table = section.body.appendTable();
table.resetCells(50, 1);

const headerRow = table.rows[0];
headerRow.isHeader = true;                    // repeats on each page
headerRow.height = 20;
headerRow.heightType = TableRowHeightRule.AtLeast;
headerRow.cells[0].appendParagraph().appendText('Header Row');
```

## Prevent rows breaking across pages

```ts
for (const row of table.rows) {
  row.rowFormat.isBreakAcrossPages = false;
}
```

## Iterate table elements

```ts
for (const row of table.rows) {
  for (const cell of row.cells) {
    for (const paragraph of cell.paragraphs) {
      if (paragraph.text.includes('panda')) {
        cell.cellFormat.backColor = '#008000';
      }
    }
  }
}
```

## Remove a table or row

```ts
// Remove a table from a section body
section.body.items.remove(section.tables[0]);

// Remove the row at index 3
section.tables[0].rows.removeAt(3);
```
