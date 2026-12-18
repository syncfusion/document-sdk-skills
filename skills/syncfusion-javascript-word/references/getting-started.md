# Getting started

Install, license, create, open, and save Word documents with `@syncfusion/ej2-docx`.

## Table of contents

- [Prerequisites](#prerequisites)
- [Install](#install)
- [License registration](#license-registration)
- [Create a document](#create-a-document)
- [Open and edit a document](#open-and-edit-a-document)
- [Save a document](#save-a-document)
- [CDN (global script) usage](#cdn-global-script-usage)
- [Framework guides](#framework-guides)

## Prerequisites

- Node.js 18 or later and npm 9 or later (or Yarn 1.22 or later).
- A modern browser for browser hosts (latest Edge, Chrome, Firefox; Safari for the CDN guide).
- TypeScript 4.5 or later when using TypeScript; React 18+, Angular 20+, Vue 2.7+/3.4+ for those guides.

## Install

```bash
npm install @syncfusion/ej2-docx --save
```

`@syncfusion/ej2-base` is a required companion (it provides `registerLicense`). Import from the package root:

```ts
import { WordDocument } from '@syncfusion/ej2-docx';
```

The npm package does **not** expose a global `ej` namespace. Using `ej.docx.WordDocument` in a bundler/CRA/Vite build without an import throws `ReferenceError: ej is not defined`.

## License registration

A valid Syncfusion license is required for commercial use. If the license is not registered, generated documents include a watermark and an evaluation notice.

```ts
import { registerLicense } from '@syncfusion/ej2-base';
registerLicense('YOUR_LICENSE_KEY'); // read from configuration; never hard-code or log it
```

Node.js (CommonJS), before other Syncfusion imports:

```js
require('@syncfusion/ej2-base').registerLicense('YOUR_LICENSE_KEY');
```

When loading the library from the Syncfusion CDN the guide states no client-side `registerLicense` call is required; with npm packages add the call.

## Create a document

A new document has one section with one empty paragraph.

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

// Creates a Word document.
const document = WordDocument.create();
const section = document.sections[0];

// Get the paragraph from the section body.
const paragraph = section.body.paragraphs[0];

// Add a text range and format it.
const run = paragraph.appendTextRange();
run.text = 'Hello World!!';
run.characterFormat.bold = true;
run.characterFormat.fontSize = 24;

// Browser: saves and downloads the document.
await document.save('Output.docx');
```

`paragraph.appendText('Hello World!!!')` also works and returns the created `TextRange`.

Shortcuts shown in the documentation: `document.lastSection`, `document.lastParagraph`.

## Open and edit a document

`open` / `load` take bytes, a Base64 string, or (with `openAsync`) a browser `File`/`Blob`. They do not read a file path. Details: [browser-and-node-io.md](browser-and-node-io.md).

```ts
const document = WordDocument.open(data); // data: Uint8Array | ArrayBuffer
const paragraph = document.sections[0].body.paragraphs[0];
paragraph.appendText('Appended after opening the document.');
```

## Save a document

| Goal | Call |
|---|---|
| Bytes in memory (sync) | `document.saveSync()` → `Uint8Array` |
| Bytes in memory (async) | `await document.save()` → `Uint8Array` |
| Base64 string | `document.saveSync({ format: 'base64' })` / `await document.save({ format: 'base64' })` |
| Browser download | `await document.save('Output.docx')` |

In Node.js, write the returned bytes with the host file API; passing a name to `save` does not write to a Node.js filesystem path.

## CDN (global script) usage

The all-in-one `ej2.min.js` bundle exposes the `ej.docx` namespace:

```html
<script src="https://cdn.syncfusion.com/ej2/{Version}/dist/ej2.min.js"></script>
<script>
  document.getElementById('normalButton').onclick = function () {
    var wordDocument = ej.docx.WordDocument.create();
    var paragraph = wordDocument.sections[0].body.paragraphs[0];
    paragraph.appendText('Hello World!!!');
    wordDocument.save('Output.docx');
  };
</script>
```

- Serve the page over `http://`/`https://` (not `file://`).
- Replace `{Version}` with the latest available version; keep it in sync with other Syncfusion packages you load.
- Name the Word instance something other than `document` if the handler still needs the browser `document` object.
- Global-namespace form of every snippet in these references: replace named imports with `ej.docx.<Name>` (for example `ej.docx.WordDocument`, `ej.docx.BreakType.PageBreak`).

## Framework guides

The documentation has the same create-and-download sample for TypeScript (Vite), React (Vite), Angular, Vue, and Node.js (Express). All use `import { WordDocument } from '@syncfusion/ej2-docx'` (Node.js: `require('@syncfusion/ej2-docx')`) and `registerLicense` from `@syncfusion/ej2-base` for npm builds. The TypeScript, React, Angular and Vue samples are browser-only (they call `document.save('Output.docx')` to download).

Node.js server sample (Express) — `save()` returns bytes; send them yourself:

```js
require('@syncfusion/ej2-base').registerLicense('YOUR_LICENSE_KEY');
const express = require('express');
const { WordDocument } = require('@syncfusion/ej2-docx');

const app = express();
app.get('/generate-word', async (req, res) => {
  const document = WordDocument.create();
  document.sections[0].body.paragraphs[0].appendText('Hello World!!!');
  const docxBytes = await document.save(); // Uint8Array
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  res.setHeader('Content-Disposition', 'attachment; filename=Output.docx');
  res.send(Buffer.from(docxBytes));
});
app.listen(3000);
```

For ESM Node projects the documentation uses `import docx from '@syncfusion/ej2-docx'; const { WordDocument } = docx;` (or `createRequire`, see [browser-and-node-io.md](browser-and-node-io.md)).
