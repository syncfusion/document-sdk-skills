# Watermark

A watermark is text or a picture behind the content of every page. Assign it to `document.watermark`. Text and picture watermarks are supported.

## Table of contents

- [Text watermark](#text-watermark)
- [Picture watermark](#picture-watermark)

## Text watermark

`new TextWatermark(text, fontName, width, height)` — the documentation passes an empty font name.

```ts
import { WordDocument, TextWatermark, WatermarkLayout } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
document.lastParagraph.appendText('AdventureWorks Cycles is a large, multinational manufacturing company.');

const textWatermark = new TextWatermark('TextWatermark', '', 250, 100);
textWatermark.size = 72;
textWatermark.layout = WatermarkLayout.Horizontal;
textWatermark.semitransparent = false;
textWatermark.color = '#000000';

document.watermark = textWatermark;
await document.save('TextWatermark.docx');
```

## Picture watermark

```ts
import { WordDocument, PictureWatermark } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
document.lastParagraph.appendText('AdventureWorks Cycles is a large, multinational manufacturing company.');

const pictureWatermark = new PictureWatermark();
pictureWatermark.scaling = 120;
pictureWatermark.washout = true;
document.watermark = pictureWatermark;

const response = await fetch('Northwind-logo.png');
pictureWatermark.loadPicture(new Uint8Array(await response.arrayBuffer()));

await document.save('PictureWatermark.docx');
```

In Node.js read the image with `fs.readFileSync` instead of `fetch` ([browser-and-node-io.md](browser-and-node-io.md)).
