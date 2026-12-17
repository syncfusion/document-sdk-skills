# Working with Lists

## Table of Contents

- [Overview](#overview)
- [Numbered list](#numbered-list)
- [Bulleted list](#bulleted-list)
- [Picture list](#picture-list)
- [Multilevel list](#multilevel-list)
- [Common Gotchas](#common-gotchas)

---

## Overview

List formatting is exposed on each paragraph through `paragraph.listFormat`. The indent level and hanging indent are on the paragraph (`indentLevelNumber`, `firstLineIndent`).

| Setting | Notes |
|---|---|
| `listFormat.type` | `ListType.Numbered`, `ListType.Bulleted`, `ListType.Picture` |
| `listFormat.numberStyle` | `NumberedListStyle` (for example `ArabicPeriod`, `AlphaLcPeriod`, `RomanLcPeriod`) |
| `listFormat.startValue` | First number of a numbered list |
| `listFormat.bulletCharacter` | Bullet glyph (bulleted lists) |
| `listFormat.fontName` | Font of the bullet glyph |
| `listFormat.size` | Bullet size as a percentage of the text, `25` to `400` |
| `listFormat.picture(data)` | Picture bullet; base64 string of a PNG, JPEG, or GIF |
| `paragraph.indentLevelNumber` | `0` to `8` |
| `paragraph.firstLineIndent` | Negative value creates a hanging indent |

```typescript
import {
  Presentation,
  SlideLayoutType,
  ListType,
  NumberedListStyle,
  TextBody,
} from '@syncfusion/ej2-pptx';
```

Bounds are in points. `save()` returns a `Uint8Array`. Lists also work on notes paragraphs. See [Notes](./notes.md).

---

## Numbered list

```typescript
const pptxDoc = Presentation.create();
const slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
const textBoxShape = slide.shapes.addTextBox({
  bounds: { x: 65, y: 140, width: 410, height: 270 },
});
const textBody = textBoxShape.textBody as TextBody;

let paragraph = textBody.addParagraph('AdventureWorks Cycles is a large, multinational manufacturing company.');
paragraph.listFormat.type = ListType.Numbered;
paragraph.listFormat.numberStyle = NumberedListStyle.ArabicPeriod;
paragraph.listFormat.startValue = 1;
paragraph.indentLevelNumber = 1;
paragraph.firstLineIndent = -20;
paragraph.listFormat.size = 100;

paragraph = textBody.addParagraph('The company manufactures and sells bicycles.');
paragraph.listFormat.type = ListType.Numbered;
paragraph.listFormat.numberStyle = NumberedListStyle.ArabicPeriod;
paragraph.indentLevelNumber = 1;
paragraph.firstLineIndent = -20;
paragraph.listFormat.size = 100;

const bytes = await pptxDoc.save();
```

Repeat the list settings on every paragraph that belongs to the list. Set `startValue` only on the first one.

---

## Bulleted list

`ListType.Bulleted` needs a `bulletCharacter` and a `fontName` to render the glyph. `String.fromCharCode(183)` is the middle dot with the `Symbol` font.

```typescript
const paragraph = textBody.addParagraph('The company manufactures and sells bicycles.');
paragraph.listFormat.type = ListType.Bulleted;
paragraph.listFormat.bulletCharacter = String.fromCharCode(183);
paragraph.firstLineIndent = -20;
paragraph.indentLevelNumber = 1;
paragraph.listFormat.fontName = 'Symbol';
paragraph.listFormat.size = 100;
```

---

## Picture list

`ListType.Picture` replaces the bullet glyph with an image. `picture(data)` takes a base64 string of a PNG, JPEG, or GIF image. A URL is never fetched.

```typescript
const paragraph = textBody.addParagraph('The company manufactures and sells bicycles.');
paragraph.listFormat.type = ListType.Picture;
paragraph.listFormat.picture(bulletImageBase64);
paragraph.listFormat.size = 150;
paragraph.indentLevelNumber = 1;
paragraph.firstLineIndent = -20;
```

---

## Multilevel list

Set deeper `indentLevelNumber` values (`0` to `8`) and a different `numberStyle` per level. When a paragraph jumps to a deeper level, the previous level's numbering pauses and resumes when the level returns.

```typescript
let paragraph = textBody.addParagraph('Level one.');
paragraph.listFormat.type = ListType.Numbered;
paragraph.listFormat.numberStyle = NumberedListStyle.ArabicPeriod;
paragraph.listFormat.startValue = 1;
paragraph.indentLevelNumber = 1;
paragraph.firstLineIndent = -20;

paragraph = textBody.addParagraph('Level two.');
paragraph.listFormat.type = ListType.Numbered;
paragraph.listFormat.numberStyle = NumberedListStyle.AlphaLcPeriod;
paragraph.indentLevelNumber = 2;
paragraph.firstLineIndent = -20;

paragraph = textBody.addParagraph('Level three.');
paragraph.listFormat.type = ListType.Numbered;
paragraph.listFormat.numberStyle = NumberedListStyle.RomanLcPeriod;
paragraph.indentLevelNumber = 3;
paragraph.firstLineIndent = -20;

paragraph = textBody.addParagraph('Back to level one.');
paragraph.listFormat.type = ListType.Numbered;
paragraph.listFormat.numberStyle = NumberedListStyle.ArabicPeriod;
paragraph.indentLevelNumber = 1;
paragraph.firstLineIndent = -20;
```

---

## Common Gotchas

| Issue | Cause | Fix |
|---|---|---|
| Bullet does not render | No `bulletCharacter` or `fontName` | Set both for `ListType.Bulleted` |
| Text overlaps the number | No hanging indent | Set `firstLineIndent = -20` |
| `indentLevelNumber` rejected | Outside `0` to `8` | Keep it in range |
| Picture bullet is blank | `picture()` got a URL or invalid data | Pass base64 image data |
| `size` has no effect or throws | Outside `25` to `400` | Use a percentage in that range |
