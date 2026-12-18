# Browser and Node.js I/O

Opening and saving Word documents. The library works with Office Open XML packages and **never opens or saves a filesystem path**; read and write files with the host API.

## Table of contents

- [Open inputs](#open-inputs)
- [Open with resource limits](#open-with-resource-limits)
- [Open an encrypted document](#open-an-encrypted-document)
- [Save outputs](#save-outputs)
- [Browser download and upload](#browser-download-and-upload)
- [Node.js read and write](#nodejs-read-and-write)
- [Alias methods](#alias-methods)

## Open inputs

| Input | Call |
|---|---|
| `Uint8Array` | `WordDocument.open(data)` |
| `ArrayBuffer` | `WordDocument.open(data)` |
| Base64 string | `WordDocument.open(data, { format: 'base64' })` (a `data:` URL prefix is optional) |
| Browser `File` / `Blob` | `await WordDocument.openAsync(file)` (reads it with `arrayBuffer()`) |
| Promise-based bytes / Base64 | `await WordDocument.openAsync(data)` / `await WordDocument.openAsync(b64, { format: 'base64' })` |

A string passed without `{ format: 'base64' }` is **not** treated as a file path.

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

// Uint8Array
const response: Response = await fetch('/input.docx');
if (!response.ok) { throw new Error(`Unable to load input.docx (${response.status})`); }
const data: Uint8Array = new Uint8Array(await response.arrayBuffer());
const document: WordDocument = WordDocument.open(data);

// ArrayBuffer
const buffer: ArrayBuffer = await (await fetch('/input.docx')).arrayBuffer();
const fromBuffer: WordDocument = WordDocument.open(buffer);

// Base64
const fromBase64: WordDocument = WordDocument.open('UEsDBBQAAAAI...', { format: 'base64' });

// Asynchronously
const asyncDocument: WordDocument = await WordDocument.openAsync(buffer);
```

Browser file input:

```ts
const input = document.getElementById('file-input') as HTMLInputElement; // <input type="file" accept=".docx" />
input.addEventListener('change', async (): Promise<void> => {
  const file: File | undefined = input.files?.[0];
  if (!file) { return; }
  const wordDocument: WordDocument = await WordDocument.openAsync(file);
});
```

## Open with resource limits

Use `LoadOptions` to override resource limits (total uncompressed package size and uncompressed size of a single part).

```ts
import { WordDocument, type LoadOptions } from '@syncfusion/ej2-docx';

const options: LoadOptions = {
  limits: {
    totalUncompressedSize: 50 * 1024 * 1024,
    singlePartUncompressedSize: 25 * 1024 * 1024,
  },
};
const document: WordDocument = WordDocument.open(data, options);
```

## Open an encrypted document

Pass the password as the second argument (see [encryption-and-protection.md](encryption-and-protection.md)):

```ts
const document = WordDocument.open(data, 'password');
```

## Save outputs

```ts
// Sync bytes
const bytes: Uint8Array = document.saveSync();
// Async bytes
const bytes2: Uint8Array = await document.save();
// Base64 (sync and async)
const b64: string = document.saveSync({ format: 'base64' });
const b64Async: string = await document.save({ format: 'base64' });
```

Use the returned bytes to upload, store, process, or write with the host application's file APIs.

## Browser download and upload

```ts
// Browser only: starts a download. It does not write to a Node.js path.
await document.save('output.docx');
```

Saving with another extension in the browser downloads that format: `document.save('Sample.dotx')` (template), `document.save('Sample.docm')` / `document.save('Sample.dotm')` for macro-enabled documents (see [file-formats-and-html.md](file-formats-and-html.md)).

## Node.js read and write

ESM with `createRequire` (as shown in the documentation):

```ts
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { WordDocument } = require('@syncfusion/ej2-docx');

// Read the DOCX package using the Node.js filesystem API.
const input: Uint8Array = await readFile('./input.docx');
const document = WordDocument.open(input);

// To-Do: Modify the document.

// Serialize and write the DOCX package using the Node.js filesystem API.
const output: Uint8Array = await document.save();
await writeFile('./output.docx', output);
```

CommonJS: `const { WordDocument } = require('@syncfusion/ej2-docx');`. ESM alternative from the Node.js guide: `import docx from '@syncfusion/ej2-docx'; const { WordDocument } = docx;`.

Serving a generated document from Express: send `Buffer.from(await document.save())` with content type `application/vnd.openxmlformats-officedocument.wordprocessingml.document` (see [getting-started.md](getting-started.md)).

## Alias methods

`load`, `loadSync`, and `loadAsync` are aliases of `open`, `openSync`, and `openAsync` and support the same inputs. Use one naming style consistently within an application.
