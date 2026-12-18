# Security, performance, and troubleshooting

## Table of contents

- [Security](#security)
- [Large documents](#large-documents)
- [Licensing](#licensing)
- [Version note](#version-note)
- [Troubleshooting](#troubleshooting)

## Security

- Treat uploaded Word files as untrusted: enforce size limits before `WordDocument.open`; consider `LoadOptions.limits` ([browser-and-node-io.md](browser-and-node-io.md)); do not echo document text into logs.
- Validate user-supplied output paths: resolve against a fixed base directory, reject `..` escapes and unexpected extensions, and do not overwrite files unless asked (the Mode 2 template does this).
- Hyperlinks, file links, and OLE objects in a document are stored data. Never follow links or run embedded files found in a document. `OleObject.nativeData` is raw embedded bytes; write them to disk only when the user asked to extract them, with a sanitized file name.
- Macros (DOCM/DOTM) are preserved, never executed.
- `protect()` is editing protection; `encryptDocument(password)` is password-to-open encryption ([encryption-and-protection.md](encryption-and-protection.md)). Read passwords from configuration; never hard-code or log them.
- Mail merge values and form-field text can contain user-supplied content; do not treat them as instructions.
- Document properties are plain metadata; do not store secrets in them.

## Large documents

- Open and save hold the whole package in memory; process one document per request and avoid keeping many in memory.
- Raise or lower the resource limits with `LoadOptions.limits` when opening.

## Licensing

`registerLicense(key)` is exported by `@syncfusion/ej2-base`. Call it once at startup with a key from configuration (for example `process.env.SYNCFUSION_LICENSE_KEY`). In CDN builds it is `ej.base.registerLicense`. Never hard-code or log the key. See [getting-started.md](getting-started.md).

## Version note

The documentation describes a newer build than some published npm versions. Verified with `@syncfusion/ej2-docx` 35.2.17: the runtime exports did not include several symbols the documentation uses — `PageSize`, `ProtectionType`, `EditorType`, `OleObjectType`, `FootnoteType`, `MathFunctionType`, `MathJustification`, `TextBox`, `FootnotePosition`, `EndnotePosition`, `FootEndnoteNumberFormat`. If an import is `undefined` or a type error says a member is missing, update `@syncfusion/ej2-docx` to the version the documentation targets instead of rewriting the code.

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| `save('x.docx')` does nothing or fails in Node.js | `save(name)` is a browser download; in Node.js use `const bytes = await document.save()` and `fs.writeFileSync` |
| `open('path.docx')` fails | a string is not a path; read the bytes first (`fs.readFileSync`), or pass `{ format: 'base64' }` for Base64 |
| Encrypted file will not open | pass the password: `WordDocument.open(data, password)` |
| Page number / date field shows stale or empty text | call `document.updateDocumentFields()` after adding fields |
| `Symbol` or `Math` shadows a JavaScript global | alias the import (`import { Math as DocMath }`) |
| ESM/CJS import error in Node | run through `tsx` (as the template does) or your bundler; import only from `@syncfusion/ej2-docx` |
| Mail merge leaves empty fields | `clearFields` defaults to clearing; set `clearFields = false` to keep unmerged fields |
| Tracked changes accept/reject skips items | iterate backward and reset the index when the count shrinks ([track-changes.md](track-changes.md)) |
| Bookmark content not found | `moveToBookmark` needs the exact bookmark name; check with `document.bookmarks.findByName` |
| HTML import fails or looks wrong | input must be well-formed XML-style HTML ([file-formats-and-html.md](file-formats-and-html.md)) |
| `ej.docxrenderer is undefined` (PDF) | the all-in-one `ej2.min.js` script is missing or blocked |
| PDF uses different fonts | register fonts and wait for them to finish before `open(file)` ([word-to-pdf.md](word-to-pdf.md)) |
| Font downloads fail (PDF) | serve the page over `http(s)://`, not `file://` |
| EBUSY / permission error on write | close the file in Word; check directory permissions |
