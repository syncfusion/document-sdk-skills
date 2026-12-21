---
name: syncfusion-javascript-word
description: Create, open, edit, and save Word (.docx) documents programmatically with the Syncfusion JavaScript Word Library `@syncfusion/ej2-docx` in JavaScript and TypeScript, for Node.js and browser hosts. Supports two modes — generate TypeScript/JavaScript code for the user's project (default), or execute a temporary Node.js script that produces a .docx file. Use for Word/docx file processing — paragraphs, text and paragraph formatting, styles, lists, tables, images, shapes, text boxes, charts, hyperlinks, fields, bookmarks, comments, footnotes and endnotes, content controls, form fields, headers/footers and page setup, watermarks, OLE objects, math equations (Math DOM and LaTeX), mail merge, track changes, encryption and document protection, merge/split, document properties, HTML import, and Word-to-PDF (browser). Not for the EJ2 Document Editor UI component.
metadata:
  author: Syncfusion Inc
  version: "36.1.28"
---

# Syncfusion JavaScript Word (`@syncfusion/ej2-docx`)

Programmatic Word (`.docx`) create / open / edit / save for **Node.js and browsers**. This is a **file-processing library**, not an editor UI. No Microsoft Word or interop is needed.

**Package:** `@syncfusion/ej2-docx`
**Import surface:** `import { … } from '@syncfusion/ej2-docx'` (CDN/global builds expose the same classes under `ej.docx`)
**Word → PDF:** separate packages `@syncfusion/ej2-docx-renderer` + `@syncfusion/ej2-file-utils` (browser only; see [references/word-to-pdf.md](references/word-to-pdf.md))
**Not this skill:** the EJ2 Document Editor UI component

Use this skill for document processing (generated letters, reports, templates, mail merge, updating existing files). For an on-screen editor use the Document Editor component instead.

## Source of truth

Every API in this skill's reference files comes from the Syncfusion JavaScript Word Library documentation (`Document-Processing/Word/Word-Library/javascript/`). **Build code only from those reference files.** Do not invent classes, methods, properties, enum members, or options. If a requested feature is not in the references, say it is not documented — see [references/capability-boundaries.md](references/capability-boundaries.md) — instead of guessing.

## Two modes — choose from the full user intent

Infer intent from the whole request, not from keywords alone.

### Mode 1: Coding Assistant *(default)*

Use when the user wants code, examples, snippets, integration guidance, explanations, API usage, or changes to project code. Example phrases: "show me how", "write code", "snippet", "integrate", "how do I add a table", "download the document in the browser".

1. **Detect the host:** Node.js or browser; TypeScript (`tsconfig.json` or `.ts` sources → prefer TypeScript) or JavaScript; ESM or CommonJS; framework (React, Angular, Vue) when identifiable; CDN/global script (`ej.docx`) vs npm named imports.
2. **Check the dependency:** tell the user to `npm install @syncfusion/ej2-docx` if it is missing from `package.json`.
3. **Generate code from the reference files only** — see the rules below.
4. **Do not** execute code, create temporary scripts, or create document output files.

### Mode 2: Execution *(only on explicit request)*

Use only when the user explicitly asks to run something or to receive a finished document file. Example phrases: "create a Word document", "generate a docx", "update this docx and save a copy", "open this document and replace the heading", "save the result to output/report.docx", "run the script".

- Requires a **Node.js** environment (18+). In a browser-only workflow, stay in Mode 1 and say that execution is unavailable.
- Output and input files are `.docx`. Saving as DOTX/DOCM/DOTM is documented only through the browser `save('name.ext')` call, and Word → PDF is documented only for the browser — stay in Mode 1 for those.
- Full procedure: [references/execution-mode.md](references/execution-mode.md). Summary:
  1. Copy `scripts/template.ts` to `{skill-root}/syncfusion-javascript-word/scripts/temp-{timestamp}.ts` (never the workspace root).
  2. Fill in `buildDocument()` using only APIs from the reference files.
  3. Install dependencies inside `scripts/` (`npm install --no-save --no-package-lock @syncfusion/ej2-docx tsx`) if `scripts/node_modules` is absent.
  4. Run `npx tsx temp-{timestamp}.ts --output <file.docx> [--input <file.docx>]` from the workspace directory that should contain the output.
  5. Verify the output exists and is non-empty, delete the temp script, report SUCCESS/ERROR and the output path.
- Never delete the output document or the user's input document. Do not modify unrelated project files.

### Examples

| Request | Mode | Result |
|---|---|---|
| "Show me how to create a document with a heading and a table" | 1 | TypeScript snippet only |
| "Open a docx, replace some text, save it" (code) | 1 | Snippet using `WordDocument.open` / `save` |
| "Add a header, footer, and page numbers" | 1 | Snippet from sections-headers-footers |
| "Return the docx bytes so the browser can download it" | 1 | `save()` bytes / `save('name.docx')` snippet |
| "Add a mail merge template and merge data" | 1 | Snippet from mail-merge |
| "Convert this Word document to PDF" | 1 | Browser snippet from word-to-pdf |
| "Create output/letter.docx with a table and a footer" | 2 | File created at the path |
| "Update the uploaded `in.docx` and save a new copy" | 2 | New file; input untouched |
| "Generate a docx with a chart and a bulleted list" | 2 | File created |

## Documentation and navigation guide

### Execution mode
📄 **Read:** [references/execution-mode.md](references/execution-mode.md)
- Mode 2 procedure, `scripts/template.ts`, validation, cleanup

### Getting started
📄 **Read:** [references/getting-started.md](references/getting-started.md)
- Install, license registration, CDN vs npm
- `WordDocument.create` / `open` / `save`; first document

### Browser and Node.js I/O
📄 **Read:** [references/browser-and-node-io.md](references/browser-and-node-io.md)
- Open from `Uint8Array` / `ArrayBuffer` / Base64 / `File`; resource limits
- Save as bytes, Base64, or browser download; Node file read/write

### API conventions
📄 **Read:** [references/api-conventions.md](references/api-conventions.md)
- Object model (document → sections → body → paragraphs/tables → items)
- Collections (`count`, `add`, `insert`, `remove`, `removeAt`, `clear`), imports, enums, units

### Iterating document elements and document properties
📄 **Read:** [references/iterating-and-properties.md](references/iterating-and-properties.md)
- Walk sections, bodies, tables, paragraph items; modify or remove by type/style
- Built-in and custom document properties; `updateAlternateChunks`

### Text, paragraphs, styles, symbols, and breaks
📄 **Read:** [references/text-and-formatting.md](references/text-and-formatting.md)
- Paragraphs, text ranges, character and paragraph formatting, tab stops, RTL
- Styles (access, create, built-in, remove), symbols, line/page/column breaks

### Lists
📄 **Read:** [references/lists.md](references/lists.md)
- Bulleted, numbered, multilevel; custom list styles; list string

### Tables
📄 **Read:** [references/tables.md](references/tables.md)
- Create, nest, format, resize, styles (built-in/custom), merge, header rows, remove

### Images
📄 **Read:** [references/images.md](references/images.md)
- Append, replace, remove, find by title, position/wrap/rotate, captions, SVG

### Shapes, text boxes, and group shapes
📄 **Read:** [references/shapes-and-text-boxes.md](references/shapes-and-text-boxes.md)
- Preset shapes, formatting, rotation; text boxes; group/nested group/ungroup

### Charts
📄 **Read:** [references/charts.md](references/charts.md)
- `appendChart`, chart data, series, title/area/plot area/legend formatting, modify/remove

### Hyperlinks
📄 **Read:** [references/hyperlinks.md](references/hyperlinks.md)
- Web, email, file, bookmark links; modify an existing link

### Fields
📄 **Read:** [references/fields.md](references/fields.md)
- `appendField`, date/page/IF/merge/SEQ fields, field code, formatting results, update fields

### Bookmarks
📄 **Read:** [references/bookmarks.md](references/bookmarks.md)
- Add/find/remove; `BookmarksNavigator` get/insert/replace/delete content; end positioning

### Comments
📄 **Read:** [references/comments.md](references/comments.md)
- Add, modify, insert next to an item, remove, parent comment, commented items

### Footnotes and endnotes
📄 **Read:** [references/footnotes-endnotes.md](references/footnotes-endnotes.md)
- Add, number format/position, separators, modify, remove

### Content controls
📄 **Read:** [references/content-controls.md](references/content-controls.md)
- Block and inline controls; rich text, plain text, check box, date, drop-down, combo box; common properties; edit

### Form fields
📄 **Read:** [references/form-fields.md](references/form-fields.md)
- Check box, drop-down, and text form fields; modify existing

### Sections, page setup, headers and footers
📄 **Read:** [references/sections-headers-footers.md](references/sections-headers-footers.md)
- Page size/orientation/margins/borders, columns, headers/footers, page numbers, line numbers, remove section

### Watermark
📄 **Read:** [references/watermark.md](references/watermark.md)
- Text and picture watermarks

### OLE objects
📄 **Read:** [references/ole-objects.md](references/ole-objects.md)
- Embed, extract, and remove OLE objects

### Math equations
📄 **Read:** [references/math-equations.md](references/math-equations.md)
- Math DOM (accent, bar, box, fraction, matrix, N-array, radical, scripts, …) and modify an existing equation
📄 **Read:** [references/latex-equations.md](references/latex-equations.md)
- `appendMath('<LaTeX>')`, character styles, justification, read/replace LaTeX

### Mail merge
📄 **Read:** [references/mail-merge.md](references/mail-merge.md)
- Simple, group, and nested-group merge; options; events

### Track changes
📄 **Read:** [references/track-changes.md](references/track-changes.md)
- Enable tracking; accept/reject all or by reviewer; revision info

### Encryption and document protection
📄 **Read:** [references/encryption-and-protection.md](references/encryption-and-protection.md)
- `encryptDocument`, open with password, `removeEncryption`, `protect`, editable ranges

### Merge and split documents
📄 **Read:** [references/merge-and-split.md](references/merge-and-split.md)
- `importContent`; split by section, heading, or bookmark

### File formats and HTML import
📄 **Read:** [references/file-formats-and-html.md](references/file-formats-and-html.md)
- DOCX / DOTX / DOCM / DOTM; HTML → Word; supported conversions matrix

### Word to PDF
📄 **Read:** [references/word-to-pdf.md](references/word-to-pdf.md)
- `DocxRenderer`, `FontManager`, `Save`; browser-only

### Capability boundaries
📄 **Read:** [references/capability-boundaries.md](references/capability-boundaries.md)
- What the documentation covers and what it does **not**
- Feature support matrix; agent do / don't

### Security and troubleshooting
📄 **Read:** [references/security-and-troubleshooting.md](references/security-and-troubleshooting.md)
- Untrusted input, path safety, licensing, common errors

## Quick start

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

// Create a document; every document starts with one section and one empty paragraph.
const document = WordDocument.create();
const section = document.sections[0];

// Add text to the first paragraph and format the returned text range.
const paragraph = section.body.paragraphs[0];
const run = paragraph.appendText('Hello World!!!');
run.characterFormat.bold = true;
run.characterFormat.fontSize = 24;

// Add another paragraph and a table on the section body.
section.body.appendParagraph().appendText('Price details');
const table = section.body.appendTable();
table.resetCells(2, 2);
table.rows[0].cells[0].appendParagraph().appendText('Item');
table.rows[0].cells[1].appendParagraph().appendText('Price($)');

// Bytes (Node and browser)
const bytes: Uint8Array = await document.save();

// Browser only — triggers a download
// await document.save('Output.docx');

// Round-trip: open from bytes (a file path string is NOT read by the library)
const reopened = WordDocument.open(bytes);
console.log(reopened.sections[0].body.paragraphs[0].text);
```

Node: write the bytes yourself (`await writeFile('./output.docx', bytes)`); the library does not write a filesystem path. See [references/browser-and-node-io.md](references/browser-and-node-io.md).

## Core rules (always apply)

1. **Add blocks on the section body.** Use `section.body.appendParagraph()` / `appendTable()`; `document.lastParagraph` and `document.lastSection` are the documented shortcuts. Table cells, headers/footers, text boxes, and block content controls are bodies too.
2. **Text goes through `appendText`.** `paragraph.appendText(text)` returns a `TextRange`; format it with `characterFormat`. Paragraph-level formatting is `paragraph.paragraphFormat`.
3. **No file paths.** `WordDocument.open` / `load` take bytes (`Uint8Array`, `ArrayBuffer`), Base64 with `{ format: 'base64' }`, or a browser `File`/`Blob` via `openAsync`. `save('name.docx')` is a **browser download**, not a Node file write.
4. **Public API only.** Import from `@syncfusion/ej2-docx`; do not import subpaths or internal modules.
5. **Enums are exported symbols.** Use the exported enums and classes shown in the references (for example `BreakType`, `FieldType`, `Color`). Import every symbol you use — some documentation snippets omit imports; the references add them.
6. **Fields are updated explicitly.** After adding or editing fields call `document.updateDocumentFields()` when a computed result is needed.
7. **Word → PDF is a browser feature** of separate packages; do not present it as part of `WordDocument` and do not offer it in Mode 2.
8. **HTML is import-only.** HTML can be imported and saved as Word; exporting to HTML is not supported.
9. **Unsupported means unsupported.** Do not offer formats or features that the references list as not documented (see capability-boundaries).
10. **Licensing.** Register the key once at startup with `registerLicense` from `@syncfusion/ej2-base` for npm builds; read it from configuration and never hard-code or log it.

## Safety and file-handling rules

- Never overwrite the input document unless explicitly asked; default to a separate output file. Never delete the user's input or output document.
- Validate/sanitize user-supplied paths (the template keeps them inside the working directory and requires `.docx`).
- Do not log document text, comments, or passwords unless the request requires it.
- For untrusted files, keep the default resource limits on `open`; raise them only for trusted large files.
- Encryption (`encryptDocument`) and editing protection (`protect`) are different features; never present `protect` as encryption. Read passwords from configuration; never hard-code or log them.
- Macros in DOCM/DOTM are **preserved**, not executed.
- Never use docx, officegen, mammoth, python-docx, or any other Word library when this skill is selected.

## Common patterns

### Heading-style paragraph, then body text

```ts
const section = document.sections[0];
const heading = section.body.appendParagraph();
heading.appendText('Quarterly Report');
heading.applyStyle('Heading1');

section.body.appendParagraph().appendText('Body text.');
```

### Header and footer with a page number

```ts
import { FieldType } from '@syncfusion/ej2-docx';

const section = document.sections[0];
section.headersFooters.oddHeader.appendParagraph().appendText('[ Default Page Header ]');

const footer = section.headersFooters.oddFooter.appendParagraph();
footer.appendText('Page ');
footer.appendField('Page', FieldType.Page);
```

### Open → edit → save (Node)

```ts
import { readFile, writeFile } from 'node:fs/promises';
import { WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.open(await readFile('./in.docx'));
document.lastParagraph.appendText('Appended after opening the document.');
await writeFile('./out.docx', await document.save());
```

## Import checklist

Typical named imports from `@syncfusion/ej2-docx`:

| Need | Import |
|------|--------|
| Document I/O | `WordDocument`, `LoadOptions` (type) |
| Body items | `Paragraph`, `Table`, `TextRange`, `Body`, `BlockContentControl` |
| Formatting | `Color`, `ParagraphAlignment`, `UnderlineStyle`, `SubSuperScript`, `BorderStyle` |
| Styles / lists | `ParagraphStyle`, `BuiltInStyle`, `ListType`, `ListPatternType` |
| Tables | `BuiltinTableStyle`, `AutoFitType`, `TableRowHeightRule`, `ConditionalFormattingType` |
| Images / shapes | `Picture`, `TextWrappingStyle`, `AutoShapeType`, `GroupShape`, `Shape` |
| Charts | `Chart`, `ChartType`, `LegendPosition` |
| Links / fields | `HyperlinkType`, `Hyperlink`, `Field`, `FieldType` |
| Bookmarks / comments | `BookmarksNavigator`, `BookmarkStart`, `BookmarkEnd` |
| Content / form controls | `ContentControlType`, `InlineContentControl`, `CheckBoxFormField`, `TextFormFieldType` |
| Page layout | `PageOrientation`, `PageSize`, `PageNumberStyle`, `BreakType`, `SectionBreakCode` |
| Math | `MathFunctionType`, `OfficeMath*` classes, `Math` |
| Mail merge | `MailMergeDataTable` |
| Security | `ProtectionType`, `EditorType` |
| Merge | `ImportOptions` |
| Word → PDF | `DocxRenderer` (`@syncfusion/ej2-docx-renderer`); `FontManager`, `Save` (`@syncfusion/ej2-file-utils`) |

When unsure which reference to open: start at **getting-started**, then **api-conventions**, then the feature file that matches the user task.
