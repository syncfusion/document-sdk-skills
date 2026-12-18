# Syncfusion JavaScript Word Library Skill

Create, open, edit, and save Word documents (`.docx`) using Syncfusion **`@syncfusion/ej2-docx`** in **Node.js and browsers**, with JavaScript or TypeScript. The skill has two modes: **Coding Assistant** (default, generates code) and **Execution** (Node.js only, produces a `.docx` file).

This is a **programmatic file library**, not the EJ2 Document Editor UI component.

See **[SKILL.md](SKILL.md)** for the full intent-routing guide and rules.

---

## Modes

### Mode 1: Coding Assistant *(default)*

For code, examples, snippets, integration guidance, and API explanations. The agent detects the host (Node.js or browser, TypeScript or JavaScript, ESM or CommonJS, React/Angular/Vue), prefers TypeScript when `tsconfig.json` or `.ts` sources exist, and generates code from the reference files only. It does not run code, create temporary scripts, or create document files.

### Mode 2: Execution *(explicit request only)*

For requests such as "create output/letter.docx" or "update this document and save a copy". Runs only in Node.js 18+. The agent copies `scripts/template.ts` to a timestamped temp script inside the skill's `scripts/` folder, runs it with `tsx`, verifies the output file is non-empty, deletes the temp script, and reports the output path. Input documents are never overwritten or deleted. Details: [references/execution-mode.md](references/execution-mode.md). Browser-only workflows stay in Mode 1.

---

## Quick Start

### Install

```bash
npm install @syncfusion/ej2-docx
```

### Minimal create → write → save

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const section = document.sections[0];

const paragraph = section.body.paragraphs[0];
paragraph.appendText('Hello World');

const table = section.body.appendTable();
table.resetCells(2, 2);

// Bytes (Node and browser)
const bytes: Uint8Array = await document.save();

// Browser only — starts a download
// await document.save('output.docx');
```

Full routing, core rules, and feature map: **[SKILL.md](SKILL.md)** and **[references/getting-started.md](references/getting-started.md)**.

---

## Rules

- **Documented API only** — every API in the references comes from the Syncfusion JavaScript Word Library documentation; never invent classes, members, or enum values
- Import only from `@syncfusion/ej2-docx` (plus `@syncfusion/ej2-base` for `registerLicense`; `@syncfusion/ej2-docx-renderer` and `@syncfusion/ej2-file-utils` for browser Word → PDF)
- Add blocks through a section body (`document.sections[0].body`) or `document.lastParagraph` / `document.lastSection`
- The library never opens or saves file paths: Node.js reads bytes with `fs` and writes `await document.save()` bytes; `save('name.docx')` is a browser download
- Word → PDF is browser-only
- HTML is import-only; exporting to HTML is not supported
- `protect()` is editing protection; `encryptDocument()` is password-to-open encryption
- Never hard-code or log license keys or passwords
- Never use python-docx, docx, officegen, or other Word libraries when this skill applies — use `@syncfusion/ej2-docx`
- Never overwrite or delete the user's input document; write modifications to a separate output file
- Do not log document text unless requested; validate user-supplied output paths

---

## Reference map

| Topic | File |
|-------|------|
| Install, create/open/save, licensing | [references/getting-started.md](references/getting-started.md) |
| Browser and Node.js I/O | [references/browser-and-node-io.md](references/browser-and-node-io.md) |
| API conventions, object model | [references/api-conventions.md](references/api-conventions.md) |
| Iterating elements, document properties | [references/iterating-and-properties.md](references/iterating-and-properties.md) |
| Text, paragraphs, styles, symbols, breaks | [references/text-and-formatting.md](references/text-and-formatting.md) |
| Lists | [references/lists.md](references/lists.md) |
| Tables | [references/tables.md](references/tables.md) |
| Images | [references/images.md](references/images.md) |
| Shapes, text boxes, group shapes | [references/shapes-and-text-boxes.md](references/shapes-and-text-boxes.md) |
| Charts | [references/charts.md](references/charts.md) |
| Hyperlinks | [references/hyperlinks.md](references/hyperlinks.md) |
| Fields | [references/fields.md](references/fields.md) |
| Bookmarks | [references/bookmarks.md](references/bookmarks.md) |
| Comments | [references/comments.md](references/comments.md) |
| Footnotes and endnotes | [references/footnotes-endnotes.md](references/footnotes-endnotes.md) |
| Content controls | [references/content-controls.md](references/content-controls.md) |
| Form fields | [references/form-fields.md](references/form-fields.md) |
| Sections, page setup, headers/footers | [references/sections-headers-footers.md](references/sections-headers-footers.md) |
| Watermark | [references/watermark.md](references/watermark.md) |
| OLE objects | [references/ole-objects.md](references/ole-objects.md) |
| Math equations (DOM) | [references/math-equations.md](references/math-equations.md) |
| Math equations (LaTeX) | [references/latex-equations.md](references/latex-equations.md) |
| Mail merge | [references/mail-merge.md](references/mail-merge.md) |
| Track changes | [references/track-changes.md](references/track-changes.md) |
| Encryption and protection | [references/encryption-and-protection.md](references/encryption-and-protection.md) |
| Merge and split documents | [references/merge-and-split.md](references/merge-and-split.md) |
| File formats and HTML import | [references/file-formats-and-html.md](references/file-formats-and-html.md) |
| Word to PDF (browser) | [references/word-to-pdf.md](references/word-to-pdf.md) |
| Execution mode (Mode 2) | [references/execution-mode.md](references/execution-mode.md) |
| Security and troubleshooting | [references/security-and-troubleshooting.md](references/security-and-troubleshooting.md) |
| Limits and feature support matrix | [references/capability-boundaries.md](references/capability-boundaries.md) |

---

## Integration with GitHub Copilot / Code Studio

This skill is designed for agent hosts (GitHub Copilot, Code Studio, and similar). Place the skill folder where your agent loads skills (for example `.github/skills/` or the product's skills root).

When working with Word files in JS/TS, the agent can:

1. Generate idiomatic `@syncfusion/ej2-docx` code directly into the user's project files (Mode 1)
2. Run a temporary Node.js script to produce a requested `.docx` file (Mode 2)
3. Apply documented patterns without inventing APIs

### Example Prompts

#### Basic Code Generation

- "Show me `@syncfusion/ej2-docx` code to create a document with a heading, a paragraph, and a table."
- "Write Node code using `@syncfusion/ej2-docx` to open a file, replace a heading, and save."
- "How do I add a header, footer, and page numbers?"

#### Features

- "Add a bookmark and a hyperlink that jumps to it."
- "Add a pie chart with three categories."
- "Add a comment and a footnote to a paragraph."
- "Insert a drop-down content control and a date picker."
- "Create a mail merge template and merge a list of employees."
- "Accept all tracked changes by a specific reviewer."
- "Encrypt the document with a password, and show how to open it again."
- "Add a LaTeX equation and a text watermark."
- "Merge two documents, or split one by Heading 1."
- "Convert a Word document to PDF in the browser."

#### Execution (Mode 2)

- "Create output/letter.docx with a title, a table, and a footer."
- "Update the uploaded `input.docx`, change the first heading, and save a new copy as `output/updated.docx`."

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Package not found | `npm install @syncfusion/ej2-docx` |
| `save('x.docx')` does nothing in Node.js | Use `await document.save()` bytes and `fs.writeFileSync` |
| `open('file.docx')` fails | A string is not a path; read bytes first |
| Encrypted file will not open | `WordDocument.open(data, password)` |
| Fields show stale values | Call `document.updateDocumentFields()` |
| An import is `undefined` | The documentation targets a newer build than some npm versions; update the package ([references/security-and-troubleshooting.md](references/security-and-troubleshooting.md)) |
| Mode 2 refuses to overwrite | The output exists; choose a new name, or pass `--force` only if overwriting was requested |
| More issues | See [references/security-and-troubleshooting.md](references/security-and-troubleshooting.md) |

---

## Resources

- Skill entry: [SKILL.md](SKILL.md)
- Getting started: [references/getting-started.md](references/getting-started.md)
- Capability boundaries: [references/capability-boundaries.md](references/capability-boundaries.md)
- Package: [`@syncfusion/ej2-docx`](https://www.npmjs.com/package/@syncfusion/ej2-docx)

---

## License

Syncfusion libraries require a commercial license for production use. A [free community license](https://www.syncfusion.com/products/communitylicense) is available for qualifying individuals and organizations. Follow your product's license registration guidance for EJ2 packages when shipping production apps.
