# Images

Inline and absolute-positioned images; replace, remove, find, format, caption, and SVG.

## Table of contents

- [Append an image](#append-an-image)
- [Replace an image](#replace-an-image)
- [Remove an image](#remove-an-image)
- [Find an image by title](#find-an-image-by-title)
- [Format, position, and rotate](#format-position-and-rotate)
- [Add an image caption](#add-an-image-caption)
- [Add an SVG image](#add-an-svg-image)
- [Images in other containers](#images-in-other-containers)

- **Inline** images are constrained to the lines of text. **Absolute-positioned** images are placed using wrapping, origin, and position settings. Layout properties (position, wrap format, alignment) do not apply when the text wrapping style is inline.
- Image bytes come from the host (`fetch` in the browser, `readFile` in Node); the library does not read paths.

## Append an image

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const firstParagraph = document.sections[0].body.paragraphs[0];

const response = await fetch('Image.png');
const imageBytes = new Uint8Array(await response.arrayBuffer());
const picture = firstParagraph.appendImage(imageBytes, {
  width: 200,
  height: 100,
});
```

Size is in points; you can also set `picture.width` / `picture.height` after appending.

## Replace an image

`picture.loadImage(bytes)` replaces the image data. To identify a picture by `title`, the `title` must already be set in the source document (for example Word **Alt Text**) or set via `picture.title` when created.

```ts
import { WordDocument, Picture } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const textBody = document.sections[0].body;

for (const paragraph of textBody.paragraphs) {
  for (const paraItem of paragraph.items) {
    if (paraItem instanceof Picture) {
      const picture = paraItem as Picture;
      if (picture.title === 'Bookmark') {
        picture.width = 150;
        picture.height = 100;
        const response = await fetch('Image.png');
        picture.loadImage(new Uint8Array(await response.arrayBuffer()));
      }
    }
  }
}
```

## Remove an image

Delete the picture from the paragraph items collection:

```ts
import { WordDocument, Picture } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
for (const paragraph of document.sections[0].body.paragraphs) {
  for (const paraItem of paragraph.items) {
    if (paraItem instanceof Picture) {
      paragraph.items.remove(paraItem);
    }
  }
}
```

## Find an image by title

```ts
for (const paragraph of document.sections[0].body.paragraphs) {
  for (const paraItem of paragraph.items) {
    if (paraItem instanceof Picture && paraItem.title === 'Bookmark') {
      paraItem.width = 150;
      paraItem.height = 100;
    }
  }
}
```

## Format, position, and rotate

```ts
import {
  WordDocument, HorizontalAlignment, HorizontalOrigin, TextWrappingStyle, VerticalAlignment, VerticalOrigin,
} from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const paragraph = document.sections[0].body.paragraphs[0];
paragraph.appendText('This paragraph has picture. ');

const response = await fetch('Image.png');
const picture = paragraph.appendImage(new Uint8Array(await response.arrayBuffer()));

picture.textWrappingStyle = TextWrappingStyle.Square;        // inline images are not absolutely positioned
picture.horizontalOrigin = HorizontalOrigin.Page;
picture.verticalOrigin = VerticalOrigin.Paragraph;
picture.width = 150;
picture.height = 100;
picture.horizontalPosition = 200;
picture.verticalPosition = 150;
picture.lockAspectRatio = true;
picture.name = 'PictureName';
picture.horizontalAlignment = HorizontalAlignment.Center;
picture.verticalAlignment = VerticalAlignment.Bottom;
picture.rotation = 90;
picture.flipHorizontal = true;
```

## Add an image caption

`picture.addCaption(captionName, numberingFormat, position)`:

- `captionName` — label such as `'Figure'` or `'Table'`.
- `numberingFormat` — `CaptionNumberingFormat` (for example `Arabic`, `UpperCaseRoman`).
- `position` — `CaptionPosition` (`Above` or `Below`).

```ts
import { CaptionNumberingFormat, CaptionPosition } from '@syncfusion/ej2-docx';

const picture = firstParagraph.appendImage(imageBytes, { width: 200, height: 100 });
picture.addCaption('Figure', CaptionNumberingFormat.Arabic, CaptionPosition.Above);
```

## Add an SVG image

An SVG is appended like a raster image. The documentation passes the SVG bytes, then PNG bytes (fallback raster), then the options. (The published snippet is missing a comma and reuses one `response` variable for both files; this is the corrected form.)

```ts
const svgResponse = await fetch('Image.svg');
const svgBytes = new Uint8Array(await svgResponse.arrayBuffer());
const pngResponse = await fetch('Image.png');
const pngBytes = new Uint8Array(await pngResponse.arrayBuffer());

const picture = firstParagraph.appendImage(svgBytes, pngBytes, {
  width: 200,
  height: 100,
});
```

## Images in other containers

`appendImage` works on any paragraph, including paragraphs in table cells ([tables.md](tables.md)), text boxes ([shapes-and-text-boxes.md](shapes-and-text-boxes.md)), and block content controls ([content-controls.md](content-controls.md)). A standalone picture is created with `new Picture(document)` followed by `picture.loadImage(bytes)` (used for OLE objects, group shapes, and bookmark insertion).
