# Execution mode (Mode 2)

Run a temporary Node.js script to produce or modify a real `.pdf` file. Use only when the user explicitly asks to create/update a PDF file or to run code. Otherwise stay in Mode 1 (code generation only).

## Table of contents

- [Requirements](#requirements)
- [Template format](#template-format)
- [Procedure](#procedure)
- [Template options and safety checks](#template-options-and-safety-checks)
- [Limitations](#limitations)

## Requirements

- Node.js 18+ and `npm`. Browser-only environments cannot run Mode 2; answer with Mode 1 code and say so.
- Network access to install `@syncfusion/ej2-pdf` and `tsx` (a local, non-global install inside `scripts/`).
- For text extraction, image extraction, or content redaction, also install `@syncfusion/ej2-pdf-data-extract` once inside `scripts/` using the same `npm install --no-save --no-package-lock` pattern (or simply add it to the same command on first install).

## Template format

`scripts/template.ts` is **TypeScript**, run with `tsx` (no global install, no build step). It imports only from `@syncfusion/ej2-pdf` (plus `registerLicense` from `@syncfusion/ej2-base`, the package's own dependency, for licensing). Node `fs`/`path` are used because Mode 2 is Node-only.

The template exposes:

```ts
async function buildDocument(inputBytes?: Uint8Array): Promise<PdfDocument>
```

which Mode 2 populates. The harness outside `buildDocument()` parses CLI flags, registers the license, calls `buildDocument()`, persists the bytes via `document.save()`, and verifies the output (`%PDF-` header check).

## Procedure

1. **Create the temp script** — copy `scripts/template.ts` to `{skill-root}/syncfusion-javascript-pdf/scripts/temp-{unix-timestamp}.ts`. Never create it in the workspace root.
2. **Fill `buildDocument()`** using only APIs documented in the other reference files.
   - For a new PDF: `const document = new PdfDocument(); const page = document.addPage(); … return document;`
   - For editing a user PDF: `const document = new PdfDocument(inputBytes); … return document;`
   - Use only `@syncfusion/ej2-pdf` APIs so the body remains host-neutral.
3. **Install dependencies** if `scripts/node_modules` is missing:
   `npm install --no-save --no-package-lock @syncfusion/ej2-pdf tsx` (run inside the skill's `scripts/` directory; `typescript` and `@types/node` are only needed for type-checking).
   Add `@syncfusion/ej2-pdf-data-extract` to the same command when the task is extraction or redaction.
4. **Execute** from the directory that should contain the output (paths are relative to it):
   `{skill-root}/syncfusion-javascript-pdf/scripts/node_modules/.bin/tsx {skill-root}/syncfusion-javascript-pdf/scripts/temp-{timestamp}.ts --output output/report.pdf`
   For edits add `--input path/in.pdf` (output must be a different file).
5. **Verify** the script printed `SUCCESS: <path>`; the template already checks that the file exists, is non-empty, and begins with `%PDF-`.
6. **Clean up** — delete `temp-{timestamp}.ts`. Never delete the output PDF, the user's input PDF, or `scripts/node_modules`.
7. **Report** SUCCESS or ERROR with the final output path and any fix.

## Template options and safety checks

| Behavior | Detail |
|---|---|
| `--output <file.pdf>` | Required; must stay inside the working directory and end in `.pdf` |
| `--input <file.pdf>` | Optional; must exist; never overwritten by `--output` |
| `--force` | Allows replacing an existing output; pass only if the user asked to overwrite |
| Parent directories | Created automatically for the output |
| Exit code | Non-zero on any error; message printed as `ERROR: …` |
| PDF header check | Output must begin with `%PDF-`; otherwise the script exits non-zero |
| Licensing | Registers `SYNCFUSION_LICENSE_KEY` or `SyncfusionLicense.txt` (workspace root) if present; never printed |
| Logging | Prints only the output path — no PDF contents |

## Limitations

- The template was verified with Node 20 and `tsx`; other runners are not covered.
- Mode 2 is Node-only; execution of browser download/upload flows is not possible.
- Text extraction, image extraction, and content redaction also require `@syncfusion/ej2-pdf-data-extract` to be installed alongside `@syncfusion/ej2-pdf` inside `scripts/node_modules`.

## Lessons from testing

- Run the temp script from the directory that owns the `assets/` inputs and `output/` folder (usually the repository root); module resolution still uses `scripts/node_modules` because the script lives there.
- If the requested output file already exists the template exits with `output already exists`. When the user named that exact path, re-run with `--force`; otherwise pick a new name.
- If the script throws, fix the cause in the temp script and re-run; always delete the temp script and confirm `scripts/node_modules` afterward.
- Always check the `%PDF-` header on the produced file; the harness already does this and exits non-zero when the header is missing.
- Verify output by inspecting the PDF (page count, content streams, etc.) with a viewer; the library does not render the document.
