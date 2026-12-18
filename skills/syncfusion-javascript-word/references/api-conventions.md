# API conventions

Object model, imports, collections, and TypeScript patterns for `@syncfusion/ej2-docx`, as used throughout the documentation.

## Table of contents

- [Package imports](#package-imports)
- [Object model](#object-model)
- [Collections pattern](#collections-pattern)
- [Index bases and units](#index-bases-and-units)
- [Enums and string values](#enums-and-string-values)
- [Async I/O](#async-io)
- [Creating items directly](#creating-items-directly)
- [TypeScript tips](#typescript-tips)
- [Documentation snippet issues](#documentation-snippet-issues)

## Package imports

```ts
import { WordDocument, Paragraph, Table, TextRange, Color, BreakType } from '@syncfusion/ej2-docx';
import { WordDocument, type LoadOptions } from '@syncfusion/ej2-docx';
```

- Single public entry: `@syncfusion/ej2-docx`. All documentation samples import from it.
- Companion packages: `@syncfusion/ej2-base` (`registerLicense`), and for Word → PDF `@syncfusion/ej2-docx-renderer` and `@syncfusion/ej2-file-utils` ([word-to-pdf.md](word-to-pdf.md)).
- CDN/global builds: the same classes live on `ej.docx` (for example `ej.docx.WordDocument`).
- Import every symbol you use. Some documentation snippets omit imports (for example `BuiltInStyle`, `ChartType`, `Picture`); the references list the needed imports.
- `Symbol` and `Math` are exported classes (document symbols and math equations). Importing them shadows the JavaScript globals in that file; alias if needed (`import { Symbol as DocSymbol } from '@syncfusion/ej2-docx'`).

## Object model

```
WordDocument
├─ sections[]                    Section
│   ├─ body                      Body (text body)  → items / paragraphs / tables
│   ├─ headersFooters            oddHeader, oddFooter, firstPageHeader, firstPageFooter, evenHeader, evenFooter
│   ├─ pageSetup                 orientation, margins, borders, page size, numbering, line numbering
│   └─ paragraphs / tables       typed views of the body
├─ styles, bookmarks, comments, revisions, editableRanges, footnotes
├─ mailMerge, watermark, builtinDocumentProperties, customDocumentProperties
└─ lastSection, lastParagraph    shortcuts
```

- A **text body** holds ordered block items: `Paragraph`, `Table`, `BlockContentControl`. A section body, header/footer, table cell, text box body, and block content control are all text bodies (`appendParagraph()`, `appendTable()`, `items`, `paragraphs`).
- A **paragraph** holds ordered paragraph items (`paragraph.items`): `TextRange`, `Field` (a hyperlink is a `Field` read through the `Hyperlink` facade), `Shape`, `Picture`, `InlineContentControl`, `Chart`, `Symbol`, `Break`, `Footnote`, `Comment`, `BookmarkStart`/`BookmarkEnd`, `FieldMark`, `OleObject`, `Math`, form fields, and so on.
- `TextRange.characterFormat` holds run formatting; `Paragraph.paragraphFormat` holds paragraph formatting.
- Paragraph text: `paragraph.text` (read/write) returns/sets plain text.

## Collections pattern

Collections are indexable, iterable with `for…of`, and expose `count`:

| Operation | Example (all appear in the documentation) |
|---|---|
| Read by index | `document.sections[0]`, `table.rows[0].cells[1]`, `paragraph.items[2]` |
| Count | `body.items.count`, `document.sections.count`, `document.revisions.count` |
| Add | `paragraph.items.add(item)`, `document.sections.add(section)`, `body.items.add(item)` |
| Insert at index | `paragraph.items.insert(1, item)` |
| Remove item / by index | `paragraph.items.remove(item)`, `body.items.removeAt(i)`, `table.rows.removeAt(3)`, `document.sections.removeAt(1)` |
| Clear | `header.items.clear()`, `document.comments.clear()` |
| Index of | `paragraph.items.indexOf(textRange)` |
| Named lookup | `document.styles.findByName('Heading1')`, `document.bookmarks.findByName('Northwind')`, `document.editableRanges.findById('0')` |
| `getItem(i)` | list levels (`listStyle.levels.getItem(0)`), matrix rows/columns/arguments |

Iterate **in reverse** when removing while iterating (`for (let i = body.items.count - 1; i >= 0; i--)`).

## Index bases and units

| API | Basis |
|---|---|
| Collection indexes (`sections[0]`, `rows[0]`, `cells[0]`) | 0-based |
| `table.applyHorizontalMerge(rowIndex, startCellIndex, endCellIndex)` | 0-based indexes |
| `table.applyVerticalMerge(columnIndex, startRowIndex, endRowIndex)` | 0-based indexes |
| `chart.chartData.setValue(row, column, value)` / `getRange(r1, c1, r2, c2)` | 1-based (row 1, column 1 is the first cell) |
| Positions, sizes, indents, spacing (shapes, pictures, text boxes, paragraph format, margins) | points |

## Enums and string values

Use the exported enums and classes shown in the references (`BreakType.PageBreak`, `FieldType.Page`, `TextWrappingStyle.Square`, `Color.Green`, …). Colors also accept hex strings in the places the documentation shows them (`'#FF0000'`, `'#90EE90'`). A few documentation samples pass string literals instead of enum members (for example `addTab(523, 'right', 'none')`, `chart.chartArea.fill.type = 'solid'`, `formField.formFieldType === 'textInput'`); copy those exactly from the feature reference rather than generalizing them.

## Async I/O

`open`/`save` have sync and async forms; browser `File`/`Blob` needs `openAsync`. A name passed to `save` triggers a browser download. See [browser-and-node-io.md](browser-and-node-io.md). Many documentation snippets call `document.save('x.docx')` without `await`; prefer `await` in application code.

## Creating items directly

Many items can be created and then added to a collection. Examples from the documentation:

```ts
new BookmarkStart('Northwind');   // then paragraph.items.add(...)
new TextRange(document);          // new text range for a content control / math run
new Picture(document);            // then picture.loadImage(bytes)
new Shape(document);              // then groupShape.add(shape)
new GroupShape(document);         // then paragraph.items.add(groupShape)
new Paragraph(document);          // then bookmarkNavigator.insertParagraph(paragraph)
new Table(document);              // then bookmarkNavigator.insertTable(table)
new ContentControlListItem();
new Break(BreakType.TextWrappingBreak);
new MailMergeDataTable('Employees', employeeList);
new BookmarksNavigator(document);
```

Prefer the `append…` methods on a paragraph/body (`appendText`, `appendImage`, `appendShape`, `appendChart`, `appendField`, …) where the feature reference uses them.

## TypeScript tips

- `body.items[i]` is a union of block types; narrow with `instanceof Paragraph` / `instanceof Table` / `instanceof BlockContentControl`.
- Cast when you know the type: `section.tables[0] as Table`, `paragraph.items[0] as Chart`, `paragraph.items[2] as Field`.
- Paragraph item narrowing: `item instanceof TextRange`, `Field`, `Shape`, `Picture`, `InlineContentControl`, `FieldMark` (check `fieldMarkType === FieldMarkType.End`), `Footnote`, `OleObject`, `Symbol`, `GroupShape`.

## Documentation snippet issues

The documentation snippets contain a few typos that agents must not copy. The references use the corrected form:

| Where | Issue | Reference uses |
|---|---|---|
| Paragraph styles | `BuiltInStyle` used without import | `import { BuiltInStyle }` |
| Chart title | `ChartType` used without import in two snippets | import added |
| Remove image | nested duplicate loop, `Picture` not imported | single loop with import |
| Add SVG image | missing comma and reuses `response` | corrected in [images.md](images.md) |
| Replace text in text range | `WordDocument.open(data));` extra parenthesis | removed |
| RTL paragraph | `body.items[1].paragraphFormat` without narrowing | `instanceof Paragraph` check |
