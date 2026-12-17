# Pivot tables

Author, open, and edit pivot tables with `workbook.pivotCaches` and `worksheet.pivotTables`. Verified against the `release/36.1.1` branch of `@syncfusion/ej2-xlsx`.

## Table of contents

- [Model and limits](#model-and-limits)
- [Create a pivot table](#create-a-pivot-table)
- [Caches](#caches)
- [Pivot tables collection](#pivot-tables-collection)
- [Fields and axes](#fields-and-axes)
- [Data fields (values)](#data-fields-values)
- [Table options, layout, style](#table-options-layout-style)
- [Open and edit existing pivot tables](#open-and-edit-existing-pivot-tables)
- [Errors](#errors)

## Model and limits

- The library **authors pivot definitions**. It does **not** compute or paint the report body. Caches are written with `refreshOnOpen`, so Excel (and LibreOffice) build the visible values when the file is opened. Do not claim the saved cells already show the summarized numbers.
- Not supported: pivot charts, slicers, timelines, calculated fields/items, field grouping, external/OLAP sources. A pivot table the library cannot describe completely (external or OLAP source, grouped fields) is kept in the file unchanged and is **not listed** in `pivotTables` / `pivotCaches`.
- Source data is read at **save** time, so cells written after `pivotCaches.add(...)` are included.

## Create a pivot table

```ts
import { Workbook } from '@syncfusion/ej2-xlsx';

const wb = Workbook.create();
const data = wb.sheet(0);
data.name = 'Data';
const rows = [
  ['Region', 'Product', 'Units', 'Amount'], // headings first
  ['East', 'Apple', 10, 100.5],
  ['East', 'Pear', 5, 50],
  ['West', 'Apple', 7, 70],
];
rows.forEach((r, i) => r.forEach((v, j) => { data.cell(i + 1, j + 1).value = v; }));

const report = wb.addSheet('Report');
const cache = wb.pivotCaches.add(data.range('A1:D4'));
const table = report.pivotTables.add(cache, { name: 'ByRegion', location: 'A3' });

table.rowFields.add('Region');
table.columnFields.add('Product');
table.dataFields.add(table.fields.get('Amount'), { name: 'Total Amount', function: 'sum', numberFormat: '#,##0.00' });

const bytes = await wb.save();
```

Order: write source cells, add the cache, add the table, place fields, add data fields.

## Caches

`workbook.pivotCaches` (`PivotCaches`):

| Member | Notes |
|---|---|
| `add(source: Range)` | Source is `sheet.range('A1:D100')`; first row = headings, then records. Returns `PivotCache` |
| `count`, `list()`, `get(index)` | 0-based `get` |

`PivotCache`:

| Member | Notes |
|---|---|
| `source` | Read-only, e.g. `Data!A1:D4` (quoted when needed; follows a source-sheet rename) |
| `fieldNames` | Read-only source headings in column order |
| `refreshOnOpen` | Default `true`; leave `true` so Excel fills the report |

A cache can be shared by several tables. Only caches used by a live table are written.

Source rules: at least 2 rows (heading + 1 record), non-blank and unique headings (case-insensitive), range from the same workbook, at most 16384 columns.

## Pivot tables collection

`worksheet.pivotTables` (`PivotTables`):

| Member | Notes |
|---|---|
| `add(cache, { name?, location })` | `location` is the top-left A1 cell (a range uses its top-left). Default name `PivotTable<n>` |
| `count`, `list()` | |
| `get(indexOrName)` | 0-based index or name; throws `InvalidArgumentError` if missing |
| `has(name)` | |
| `remove(table)`, `removeAt(index)`, `clear()` | |

`PivotTable.name` and `PivotTable.location` are writable. Names are unique per worksheet.

## Fields and axes

`table.fields` has one `PivotField` per source column (`count`, `list()`, `get(indexOrName)`; the name lookup is case-insensitive). A new table has **no fields placed**.

Place fields with the axis lists or with `field.axis`:

```ts
table.rowFields.add('Region');            // field, 0-based index, or heading
table.columnFields.add(table.fields.get('Product'));
table.filterFields.add('Units');          // report filter (page field)
table.fields.get('Amount').axis = 'none'; // take it off any axis
```

| Member | Notes |
|---|---|
| `rowFields`, `columnFields`, `filterFields` | `PivotAxisFields`: `count`, `list()`, `get(i)`, `add(field)`, `remove(field)`, `clear()` |
| `field.axis` | `'none' \| 'row' \| 'column' \| 'filter'`. Assigning moves the field to the end of the new axis |
| `field.caption` | Display caption; `undefined` = source heading; must not duplicate another field |
| `field.subtotals` | `PivotFieldSubtotal[]` (`'automatic'` or a `PivotFunction`); default `['automatic']`; `[]` = none |
| `field.sortOrder` | `'manual' \| 'ascending' \| 'descending'` (default `'manual'`) |
| `field.showItemsWithoutData` | Default `false` |
| `field.numberFormat` | Format code for items; `undefined` keeps source format |

Report filters are drawn above `location`, one per row. Leave room: with one filter the table must start at row 3 or lower (`location: 'A3'`); `A2` fails at save with `InvalidPivotTableError`.

## Data fields (values)

`table.dataFields` (`PivotDataFields`): `count`, `list()`, `get(i)`, `add(field, options?)`, `remove(dataField)`, `clear()`.

`add(field, { name?, function?, numberFormat? })`:

- `function`: `'sum'` (default), `'count'`, `'average'`, `'max'`, `'min'`, `'product'`, `'countNumbers'`, `'standardDeviation'`, `'populationStandardDeviation'`, `'variance'`, `'populationVariance'`.
- `name`: caption, default like `Sum of Amount`; must be unique and must not equal a source field name.
- `numberFormat`: e.g. `'#,##0.00'`.

`PivotDataField` exposes `field`, and writable `name`, `function`, `numberFormat`.

## Table options, layout, style

```ts
table.layout = 'tabular';                 // 'compact' (default) | 'outline' | 'tabular'
table.pivotStyle = 'PivotStyleMedium9';   // default 'PivotStyleLight16'; 'none' writes no style
table.options.rowGrand = false;           // hide the total column at the right
table.options.columnGrand = true;         // total row at the bottom
table.options.grandTotalCaption = 'Everything';
table.options.emptyCellCaption = '-';
```

`PivotBuiltInStyle` values are `'none'` and `PivotStyleLight1`..`28`, `PivotStyleMedium1`..`28`, `PivotStyleDark1`..`28`.

`table.options` (`PivotTableOptions`, all writable): `rowGrand`, `columnGrand`, `showDrillIndicators`, `showFieldHeaders`, `mergeLabels`, `autoFormat`, `preserveFormatting`, `rowHeaderCaption`, `columnHeaderCaption`, `grandTotalCaption`, `dataCaption` (default `'Values'`), `errorCaption`, `emptyCellCaption`, `showRowHeaders`, `showColumnHeaders`, `showRowStripes`, `showColumnStripes`, `showLastColumn`.

## Open and edit existing pivot tables

Pivot tables in an opened workbook are listed and editable like authored ones:

```ts
const wb = await Workbook.open(bytes);
const table = wb.sheet('Report').pivotTables.get('ByRegion');
table.options.grandTotalCaption = 'All';
table.pivotStyle = 'PivotStyleMedium2';
await wb.save();
```

An untouched, loaded pivot is preserved byte for byte on a no-op save. Removing a table drops its parts; removing the source sheet makes `save` throw `InvalidPivotTableError`.

## Errors

- `InvalidPivotTableError`: blank/duplicate table, field caption or data-field name; bad source range or headings; cache from another workbook; removed source sheet; no room for report filters.
- `InvalidArgumentError`: bad index/name lookups, unknown `function`/`sortOrder`/`layout`/`pivotStyle`, blank number format.
- `InvalidAddressError`: invalid `location`.
