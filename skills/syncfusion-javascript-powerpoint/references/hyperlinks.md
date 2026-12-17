# Working with Hyperlinks

## Table of Contents

- [Overview](#overview)
- [Add a hyperlink to a shape](#add-a-hyperlink-to-a-shape)
- [Add a hyperlink to text](#add-a-hyperlink-to-text)
- [Add a hyperlink to a picture](#add-a-hyperlink-to-a-picture)
- [Get hyperlink details](#get-hyperlink-details)
- [Remove a hyperlink](#remove-a-hyperlink)
- [Common Gotchas](#common-gotchas)

---

## Overview

A hyperlink opens a web page, an e-mail message, a file, or another slide when a shape, picture, or piece of text is clicked.

| Target | Value passed to `setHyperlink` |
|---|---|
| Slide | 1-based slide number as a string (`'2'` = second slide) |
| Web page | URL such as `'http://www.syncfusion.com'` |
| E-mail | `'mailto:name@example.com'` |
| File | A file name, or a `Uint8Array` / base64 string of the document |

An e-mail or web URL is an external address. Any other string is treated as a file name.

`setHyperlink` is available on shapes, pictures, and text parts. The returned hyperlink exposes `action`, `targetSlide`, `url`, and `screenTip`. A shape's or text part's `hyperlink` is `undefined` when none is set. Remove with `removeHyperlink()`.

```typescript
import { Presentation, SlideLayoutType, AutoShapeType } from '@syncfusion/ej2-pptx';
```

`save()` returns a `Uint8Array`.

---

## Add a hyperlink to a shape

```typescript
const pptxDoc = Presentation.create();
const slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
const slide2 = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });

const shape = slide.shapes.addShape(AutoShapeType.Rectangle, {
  x: 100,
  y: 20,
  width: 200,
  height: 100,
});
const hyperlink = shape.setHyperlink('2');
const targetSlide = hyperlink.targetSlide;

const bytes = await pptxDoc.save();
```

---

## Add a hyperlink to text

```typescript
const textBox = slide.shapes.addTextBox({
  bounds: { x: 100, y: 20, width: 200, height: 100 },
});
const paragraph = textBox.textBody.addParagraph();
paragraph.addTextPart('Syncfusion');

const hyperlink = paragraph.textParts[0].setHyperlink('http://www.syncfusion.com');
```

---

## Add a hyperlink to a picture

`pictureBytes` is a base64 string of a PNG, JPEG, or GIF image.

```typescript
const picture = slide.shapes.addPicture({
  data: pictureBytes,
  bounds: { x: 0, y: 0, width: 250, height: 250 },
});

// E-mail link.
picture.setHyperlink('mailto:name@example.com');

// File link: documentData is a Uint8Array or base64 string of the document.
picture.setHyperlink(documentData);
```

---

## Get hyperlink details

```typescript
const pptxDoc = await Presentation.open(data);
const shape = pptxDoc.slides[0].shapes[0];

const shapeLink = shape.hyperlink;
if (shapeLink) {
  const action = shapeLink.action;
  const targetSlide = shapeLink.targetSlide;
  const url = shapeLink.url;
  const screenTip = shapeLink.screenTip;
}

const textPart = shape.textBody.paragraphs[0].textParts[0];
const textLink = textPart.hyperlink;
```

Check for `undefined` before reading members.

---

## Remove a hyperlink

```typescript
const pptxDoc = await Presentation.open(data);
const shape = pptxDoc.slides[0].shapes[0];

shape.removeHyperlink();
shape.textBody.paragraphs[0].textParts[0].removeHyperlink();

const bytes = await pptxDoc.save();
```

---

## Common Gotchas

| Issue | Cause | Fix |
|---|---|---|
| Link jumps to the wrong slide | Slide number is 1-based | `'1'` is the first slide, `'2'` the second |
| Slide link added before the target exists | Target slide not yet created | Add the target slide first |
| Reading `hyperlink.url` throws | Shape has no hyperlink | Check that `hyperlink` is defined |
| E-mail link treated as a file | Missing `mailto:` prefix | Use `mailto:address` |
