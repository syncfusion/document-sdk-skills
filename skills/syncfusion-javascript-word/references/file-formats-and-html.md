# File formats and HTML import

## Table of contents

- [Supported formats](#supported-formats)
- [DOCX, DOTX, DOCM, DOTM](#docx-dotx-docm-dotm)
- [HTML import](#html-import)

## Supported formats

Sources and destinations documented: DOCX, DOTX, DOCM, DOTM (any → any) and HTML as a **source only** (to DOCX, DOTX, DOCM, DOTM). **Exporting to HTML is not supported.** PDF output is a separate browser-only package: [word-to-pdf.md](word-to-pdf.md). Load/save mechanics: [getting-started.md](getting-started.md) and [browser-and-node-io.md](browser-and-node-io.md).

## DOCX, DOTX, DOCM, DOTM

The target format follows the file name given to `save` in the documented browser samples.

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
document.lastParagraph.appendText('Hello World');
await document.save('Sample.docx');   // 'Sample.dotx' saves a template
```

Macro-enabled files: the library preserves macros when you load and save.

```ts
const document = WordDocument.open(data);
await document.save('Sample.docm');   // or 'Sample.dotm'
```

## HTML import

Open the HTML bytes with `WordDocument.open(data)` and save to a Word format. The library parses the HTML with XML parsing APIs, so the input must be well-formed (every tag opened and closed).

```ts
const document = WordDocument.open(data);   // data: HTML file bytes
await document.save('Output.docx');
```
