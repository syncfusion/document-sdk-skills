# Capability boundaries

What the documented `@syncfusion/ej2-docx` API covers, what the documentation does **not** show, and rules agents must respect.

## Table of contents

- [In scope](#in-scope)
- [Not documented or not supported](#not-documented-or-not-supported)
- [Feature support matrix](#feature-support-matrix)
- [Agent do / don't](#agent-do--dont)

## In scope

Everything below has a reference file with documented snippets.

- Create, open (bytes, Base64, `File`), and save Word documents; encrypted documents ([browser-and-node-io.md](browser-and-node-io.md), [encryption-and-protection.md](encryption-and-protection.md))
- Paragraphs, text, character/paragraph formatting, tab stops, styles, symbols, breaks ([text-and-formatting.md](text-and-formatting.md))
- Lists ([lists.md](lists.md)), tables ([tables.md](tables.md))
- Images ([images.md](images.md)), shapes, text boxes, group shapes ([shapes-and-text-boxes.md](shapes-and-text-boxes.md)), charts ([charts.md](charts.md))
- Hyperlinks, fields, bookmarks, comments, footnotes/endnotes, content controls, form fields
- Sections, page setup, columns, headers/footers, page/line numbering ([sections-headers-footers.md](sections-headers-footers.md))
- Watermarks, OLE objects, math equations (DOM and LaTeX)
- Mail merge (simple, group, nested group, options, events)
- Track changes (enable, accept/reject, revision info)
- Document protection and editable ranges
- Merge and split documents
- Document properties ([iterating-and-properties.md](iterating-and-properties.md))
- DOCX/DOTX/DOCM/DOTM save; HTML import
- Word → PDF in the **browser** with `@syncfusion/ej2-docx-renderer` ([word-to-pdf.md](word-to-pdf.md))

## Not documented or not supported

| Capability | Boundary |
|---|---|
| Export to HTML | **Not supported** (HTML is import-only) |
| Non-well-formed HTML | HTML is parsed with XML APIs; input must have proper open/close tags |
| Word → PDF in Node.js | Documented for the browser only; the Node.js guide only serves a browser page |
| Saving DOTX/DOCM/DOTM from Node.js | Documented only as `document.save('name.ext')` (browser). In Node.js the documented flow is `await document.save()` bytes written to a `.docx` path |
| Opening or saving by file path | The library does not read or write paths; use the host file API |
| Chart types other than `ChartType.Pie` | Only Pie appears in documentation code; do not assume others work as shown |
| Group/nested mail-merge template syntax | How group start/end merge fields are authored in a template is not in the JavaScript documentation |
| Line/shape/UI editing | This is a file library, not the EJ2 Document Editor UI |
| Macro execution | Macros are preserved on DOCM/DOTM round-trip; never executed |
| Anything not in a reference file | Say it is not documented; do not guess member names |

## Feature support matrix

| Area | Create | Read/iterate | Modify | Remove |
|---|---|---|---|---|
| Paragraph/text/styles | ✅ | ✅ | ✅ | ✅ |
| Lists | ✅ | ✅ | ✅ | ✅ (reference) |
| Tables | ✅ | ✅ | ✅ | ✅ |
| Images | ✅ | ✅ | ✅ replace | ✅ |
| Shapes / text boxes / groups | ✅ | ✅ | ✅ | ✅ (ungroup) |
| Charts | ✅ | ✅ | ✅ | ✅ |
| Hyperlinks | ✅ | ✅ | ✅ | see reference |
| Fields | ✅ | ✅ | ✅ | — |
| Bookmarks | ✅ | ✅ | ✅ content | ✅ |
| Comments | ✅ | ✅ | ✅ | ✅ |
| Footnotes/endnotes | ✅ | ✅ | ✅ | ✅ |
| Content controls | ✅ | ✅ | ✅ | — |
| Form fields | ✅ | ✅ | ✅ | — |
| Watermark | ✅ | — | ✅ (assign) | — |
| OLE objects | ✅ | ✅ extract | — | ✅ |
| Math | ✅ | ✅ | ✅ | ✅ (functions.remove) |
| Mail merge | ✅ fields | ✅ names | ✅ execute | — |
| Track changes | ✅ enable | ✅ | ✅ accept/reject | — |
| Encryption/protection | ✅ | — | — | ✅ encryption |
| Editable ranges | ✅ | ✅ find | — | ✅ |

A dash means the documentation shows no snippet for that operation; read the reference file before assuming support.

## Agent do / don't

**Do**
- Build code only from the reference files; import every symbol you use.
- Treat the documentation as authoritative. If a symbol is undefined at runtime, check the installed `@syncfusion/ej2-docx` version (see [security-and-troubleshooting.md](security-and-troubleshooting.md)).
- Use bytes (`open(data)`, `await save()`) in Node.js; use `save('name.docx')` only for browser downloads.
- Say plainly when something is not documented.

**Don't**
- Invent classes, members, enum values, or options; or carry over names from other Word libraries (for example `doc.addParagraph`, `cell.text`, `table.insertRow`).
- Hard-code or log license keys or passwords.
- Use other Word libraries (python-docx, docx, officegen, Aspose) when this skill is selected.
- Overwrite or delete the user's input document.
