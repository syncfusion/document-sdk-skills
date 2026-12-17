# CSV export

Save one worksheet as UTF-8 CSV through `Worksheet.save` / `Workbook.save`. Export only; there is no CSV import. Verified against the `release/36.1.1` branch of `@syncfusion/ej2-xlsx`.

## Table of contents

- [API](#api)
- [Bytes (browser and Node)](#bytes-browser-and-node)
- [File path (Node)](#file-path-node)
- [What is written](#what-is-written)
- [Errors](#errors)

## API

Exported option types: `WorkbookSaveOptions` (`format?: 'xlsx' | 'csv'`, `delimiter?`) and `WorksheetSaveOptions` (`delimiter?`). Error: `InvalidCsvExportError`.

| Call | Result |
|---|---|
| `await sheet.save()` | `Uint8Array` of CSV for that sheet |
| `await sheet.save({ delimiter: ';' })` | same with a custom delimiter |
| `await sheet.save('./out/sheet.csv', opts?)` | Node: writes a `.csv` file (path must end in `.csv`) |
| `await wb.save({ format: 'csv', delimiter? })` | CSV bytes of the **active** sheet (`wb.activeSheet`) |
| `await wb.save('./out/active.csv', opts?)` | Node: `.csv` path saves the **active** sheet as CSV |
| `await wb.save()` / `wb.save('x.xlsx')` | Normal XLSX (unchanged) |

The path extension chooses the format (case-insensitive); any non-`.csv` path saves XLSX. A `format` that disagrees with the extension throws `InvalidArgumentError`. `delimiter` is CSV-only.

## Bytes (browser and Node)

```ts
const csv = await wb.sheet('Data').save({ delimiter: ';' });
const blob = new Blob([csv as BlobPart], { type: 'text/csv;charset=utf-8' });
// or the active sheet: await wb.save({ format: 'csv' })
```

## File path (Node)

```ts
await wb.save('./out/active-sheet.csv');       // active sheet
await wb.sheet('Data').save('./out/data.csv'); // a specific sheet
```

The parent directory must already exist. In a browser use the bytes form (path save needs Node `fs`).

## What is written

- Output is UTF-8 **without** a byte order mark; records end with CRLF.
- Delimiter: one character, default `,`. Fields containing the delimiter, `"`, CR, or LF are quoted; quotes are doubled.
- Range: the bounds of cells that hold a value or a formula (styled empty cells do not count). Empty rows inside the bounds become empty records.
- Values use the cell's number format (dates use their date format, honoring `date1904`); booleans are `True`/`False`; errors are their code (for example `#N/A`); numbers without a format use General rules.
- Formula cells: the cached value is written; a formula with no cached result is an empty field. Formulas are not calculated on save or export, so they export empty unless you call `wb.calculateAllValues()` (or `sheet.calculate()`) first, which stores results in the cells (verified: `=A1*2` exports `4`, `=NA()` exports `#N/A`).
- Merged cells: only the top-left value. Hidden rows and columns **are** written.
- Only values: styles, merges, images, charts, and other sheets are not saved.
- Export is read-only; it does not change or dirty the workbook.
- Without a valid Syncfusion license, a trial notice line is written before and after the data.

## Errors

| Error | When |
|---|---|
| `InvalidCsvExportError` | Delimiter is empty, longer than one character, CR/LF, or `"`; exported area is over 25,000,000 cells |
| `InvalidArgumentError` | Empty path; `Worksheet.save` with a non-`.csv` path; `delimiter` with XLSX; `format` not `'xlsx'`/`'csv'` or disagreeing with the path |
| `InvalidWorksheetError` | Active sheet is not a worksheet |
| `IoError` | File cannot be written, or no Node.js file system |
