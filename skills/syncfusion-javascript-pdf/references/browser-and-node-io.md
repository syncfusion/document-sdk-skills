# Browser and Node.js I/O

Single source of truth for how PDFs enter and leave `@syncfusion/ej2-pdf`. Document-building code (`buildDocument()`) is host-neutral; only the I/O wrappers around it differ between hosts.

## Table of contents

- [Support matrix](#support-matrix)
- [Node.js](#nodejs)
- [Browser](#browser)

## Support matrix

| Operation | Node.js | Browser |
|---|---|---|
| `new PdfDocument()` | Yes | Yes |
| `new PdfDocument(bytes)` | Yes | Yes |
| `document.save()` → `Uint8Array` | Yes | Yes |
| `document.save('output.pdf')` (browser download) | No | Yes |
| `fs.writeFileSync(path, document.save())` | Yes | No |

`document.save()` returns the PDF bytes synchronously and is host-agnostic. `destroy()` must be called on every host to release internal handles.

## Node.js

```ts
import * as fs from 'node:fs';
import { PdfDocument } from '@syncfusion/ej2-pdf';

const pdf = new PdfDocument(new Uint8Array(fs.readFileSync('in.pdf'))); // bytes overload
fs.writeFileSync('out.pdf', pdf.save()); // write a copy, not the input
pdf.destroy();
```

A new document needs no input: `new PdfDocument()`.

Mode 2 (the temporary script in `scripts/template.ts`) wraps this with the standard CLI: `--output`, optional `--input`, optional `--force`. See [references/execution-mode.md](references/execution-mode.md).

## Browser

Do not use file paths, `fs`, `Buffer`-only APIs, or `process`. Use bytes.

```ts
import { PdfDocument, PdfStandardFont, PdfFontFamily, PdfBrush } from '@syncfusion/ej2-pdf';

export async function openFromInput(file: File): Promise<PdfDocument> {
  return new PdfDocument(new Uint8Array(await file.arrayBuffer()));
}

export function downloadPdf(pdf: PdfDocument, fileName: string): void {
  pdf.save(fileName); // browser download — synchronous in this build
  pdf.destroy();
}

// Example document
export function buildSamplePdf(): PdfDocument {
  const pdf = new PdfDocument();
  const page = pdf.addPage();
  const font = new PdfStandardFont(PdfFontFamily.helvetica, 12);
  page.graphics.drawString('Hello from Syncfusion EJ2 PDF!', font,
    { x: 40, y: 40, width: 400, height: 20 }, new PdfBrush({ r: 0, g: 0, b: 0 }));
  return pdf;
}
```

Server endpoints should return the bytes (`Uint8Array`) with `Content-Type: application/pdf` and a `Content-Disposition: attachment` header.

**Note:** Mode 2 is Node-only. Browser environments cannot execute the temporary script — fall back to Mode 1 code and trigger the browser download via `document.save('output.pdf')`.
