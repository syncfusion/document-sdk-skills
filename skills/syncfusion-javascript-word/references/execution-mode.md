# Execution mode (Mode 2)

Run a temporary Node.js script to produce or modify a real `.docx` file. Use only when the user explicitly asks to create/update a document file or to run code. Otherwise stay in Mode 1 (code generation only).

## Table of contents

- [Requirements](#requirements)
- [Template format](#template-format)
- [Procedure](#procedure)
- [Template options and safety checks](#template-options-and-safety-checks)
- [Limitations](#limitations)

## Requirements

- Node.js 18+ and `npm`. Browser-only environments cannot run Mode 2; answer with Mode 1 code and say so.
- Network access to install `@syncfusion/ej2-docx` and `tsx` (a local, non-global install inside `scripts/`).

## Template format

`scripts/template.ts` is **TypeScript**, run with `tsx` (no global install, no build step). It imports `WordDocument` from `@syncfusion/ej2-docx` plus `registerLicense` from `@syncfusion/ej2-base` (a dependency of the package) for licensing. Node `fs`/`path` are used because Mode 2 is Node-only. The library never touches paths: the template reads input with `fs.readFileSync`, opens the bytes with `WordDocument.open`, and writes `await document.save()` bytes with `fs.writeFileSync`.

## Procedure

1. **Create the temp script** — copy `scripts/template.ts` to `{skill-root}/syncfusion-javascript-word/scripts/temp-{unix-timestamp}.ts`. Never create it in the workspace root.
2. **Fill `buildDocument()`** using only APIs documented in the other reference files (add imports from `@syncfusion/ej2-docx` as needed; make the function `async` and `await` it in `main` if you need `await`).
3. **Install dependencies** if `scripts/node_modules` is missing:
   `npm install --no-save --no-package-lock @syncfusion/ej2-docx tsx` (run inside the skill's `scripts/` directory; `typescript` and `@types/node` are only needed for type-checking).
4. **Execute** from the directory that should contain the output (paths are relative to it):
   `{skill-root}/syncfusion-javascript-word/scripts/node_modules/.bin/tsx {skill-root}/syncfusion-javascript-word/scripts/temp-{timestamp}.ts --output output/report.docx`
   For edits add `--input path/in.docx` (output must be a different file).
5. **Verify** the script printed `SUCCESS: <path>`; the template already checks that the file exists and is non-empty.
6. **Clean up** — delete `temp-{timestamp}.ts`. Never delete the output or input document.
7. **Report** SUCCESS or ERROR with the final output path and any fix.

## Template options and safety checks

| Behavior | Detail |
|---|---|
| `--output <file.docx>` | Required; must stay inside the working directory and end in `.docx` |
| `--input <file.docx>` | Optional; must exist; never overwritten |
| `--force` | Allows replacing an existing output; pass only if the user asked to overwrite |
| Parent directories | Created automatically for the output |
| Exit code | Non-zero on any error; message printed as `ERROR: …` |
| Licensing | Registers `SYNCFUSION_LICENSE_KEY` or `SyncfusionLicense.txt` (workspace root) if present; never printed |
| Logging | Prints only the output path — no document text |

## Limitations

- Output is `.docx` only. DOTX/DOCM/DOTM saving is documented through the browser `save('name.ext')`, and Word → PDF only for the browser; use Mode 1 for those.
- Browser download/upload flows cannot run; only the Node bytes flow runs.
- Fields are not calculated until `document.updateDocumentFields()` is called.
- The template was verified with Node 20, `tsx`, and `@syncfusion/ej2-docx` 35.2.17 (create, open-and-save, path guard, overwrite guard). That npm version lacks some symbols the documentation uses (see [security-and-troubleshooting.md](security-and-troubleshooting.md#version-note)); install the version the documentation targets when a script needs them.

## Lessons from testing

- Run the temp script from the directory that owns the input files and the `output/` folder; module resolution still uses `scripts/node_modules` because the script lives there.
- If the requested output already exists the template exits with `output already exists`. When the user named that exact path, re-run with `--force`; otherwise pick a new name.
- If the script throws, fix the cause in the temp script and re-run; always delete the temp script and test `node_modules` afterward.
- Verify output by unzipping and inspecting `word/document.xml`; the library cannot render the document to check layout.
