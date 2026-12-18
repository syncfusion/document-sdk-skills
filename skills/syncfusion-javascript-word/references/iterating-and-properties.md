# Iterating document elements and document properties

Walk every section, body, table, and paragraph item; read or edit document properties; update alternate chunks.

## Table of contents

- [Element types](#element-types)
- [Iterate and remove paragraphs by style](#iterate-and-remove-paragraphs-by-style)
- [Replace text and modify hyperlink URIs](#replace-text-and-modify-hyperlink-uris)
- [Built-in document properties](#built-in-document-properties)
- [Custom document properties](#custom-document-properties)
- [Update alternate chunks](#update-alternate-chunks)

## Element types

A Word document is a tree of text bodies:

- **Section** — top-level container (`body`, `headersFooters`).
- **Body** (text body) — holds paragraphs, tables, block content controls. A section body, header/footer, table cell, and block content control are all text bodies.
- **Paragraph** — holds ordered paragraph items.
- **Table** — rows and cells; each cell is a text body.
- **BlockContentControl** — a structured document tag that wraps a text body (`.body`).
- **Paragraph items** — `TextRange`, `Field` (with the `Hyperlink` facade), `Shape` (`.textBody`), `InlineContentControl` (`.paragraphItems`).

## Iterate and remove paragraphs by style

Walk every section body, odd header, and odd footer; forward table cells and block content controls to the same traversal. Iterate in reverse when removing.

```ts
import { WordDocument, BlockContentControl, Body, Paragraph, Table } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);

for (const section of document.sections) {
  iterateTextBody(section.body);
  const hf = section.headersFooters;
  if (hf.oddHeader) iterateTextBody(hf.oddHeader);
  if (hf.oddFooter) iterateTextBody(hf.oddFooter);
}
await document.save('Result.docx');

function iterateTextBody(body: Body): void {
  for (let i = body.items.count - 1; i >= 0; i--) {
    const item = body.items[i];
    if (item instanceof Paragraph) {
      // Remove paragraphs that use a particular style id.
      if (item.styleId === 'Heading1') {
        body.items.removeAt(i);
        continue;
      }
      continue;
    }
    if (item instanceof Table) {
      for (const row of item.rows) {
        for (const cell of row.cells) {
          iterateTextBody(cell); // a table cell is a text body
        }
      }
      continue;
    }
    if (item instanceof BlockContentControl) {
      iterateTextBody(item.body);
    }
  }
}
```

## Replace text and modify hyperlink URIs

Expand the paragraph-item handling to cover `TextRange`, `Field` (hyperlink), `Shape`, and `InlineContentControl`:

```ts
import {
  Field, Hyperlink, HyperlinkType, InlineContentControl, ParagraphItemCollection, Shape, TextRange,
} from '@syncfusion/ej2-docx';

function iterateParagraph(paraItems: ParagraphItemCollection): void {
  for (const child of paraItems) {
    if (child instanceof TextRange) {
      if (child.text === 'Andrew') {
        child.text = 'Fuller';
      }
      continue;
    }
    if (child instanceof Field) {
      // Hyperlink facade over the field
      const link = new Hyperlink(child);
      if (link.type === HyperlinkType.WebLink && link.textToDisplay === 'HTML') {
        link.uri = 'http://www.google.com';
      }
      continue;
    }
    if (child instanceof Shape) {
      try {
        iterateTextBody(child.textBody); // shapes and text boxes
      } catch {
        // Ignores shapes that do not expose a text body.
      }
      continue;
    }
    if (child instanceof InlineContentControl) {
      iterateParagraph(child.paragraphItems);
    }
  }
}
```

Call `iterateParagraph(item.items)` from the `Paragraph` branch of `iterateTextBody` above.

## Built-in document properties

`document.builtinDocumentProperties` (lower-case `in`):

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);

console.log(document.builtinDocumentProperties.title);
console.log(document.builtinDocumentProperties.author);

document.builtinDocumentProperties.author = 'Andrew';
document.builtinDocumentProperties.lastAuthor = 'Steven';
document.builtinDocumentProperties.createDate = new Date(1900, 12, 31, 12, 0, 0);
document.builtinDocumentProperties.lastSaveDate = new Date(1900, 12, 31, 12, 0, 0);
document.builtinDocumentProperties.lastPrinted = new Date(1900, 12, 31, 12, 0, 0);
document.builtinDocumentProperties.title = 'Sample Document';
document.builtinDocumentProperties.subject = 'Adventure Works Cycle';
document.builtinDocumentProperties.category = 'Technical documentation';
document.builtinDocumentProperties.comments = 'This is sample document.';
document.builtinDocumentProperties.revisionNumber = '2';
document.builtinDocumentProperties.company = 'Adventure Works Cycle';

await document.save('Result.docx');
```

## Custom document properties

```ts
// Add properties of various data types
document.customDocumentProperties.add('PropertyA', 'Value of A');
document.customDocumentProperties.add('PropertyB', 12.5);
document.customDocumentProperties.add('PropertyC', true);
document.customDocumentProperties.add('PropertyD', new Date(2015, 7, 20));

// Access and modify an existing one
const property = document.customDocumentProperties.get('PropertyA');
if (property) {
  property.value = 'Hello world';
}
```

## Update alternate chunks

```ts
const document = WordDocument.open(data);
document.updateAlternateChunks();
await document.save('Result.docx');
```
