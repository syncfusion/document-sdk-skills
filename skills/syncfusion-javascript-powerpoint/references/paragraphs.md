# Working with Paragraphs

## Table of Contents

- [Overview](#overview)
- [Adding a paragraph to a slide](#adding-a-paragraph-to-a-slide)
- [Applying paragraph formatting](#applying-paragraph-formatting)
- [Working with text parts](#working-with-text-parts)
- [Modifying text](#modifying-text)
- [Removing a paragraph](#removing-a-paragraph)
- [Common Gotchas](#common-gotchas)

---

## Overview

All text in a presentation is stored as paragraphs. A text box or shape has a `textBody`. Each `IParagraph` contains one or more `ITextPart` runs that share formatting.

```typescript
import {
  Presentation,
  SlideLayoutType,
  HorizontalAlignmentType,
  TextUnderlineType,
} from '@syncfusion/ej2-pptx';
```

Indent and bounds are in points. Font colors in these APIs are canonical `#RRGGBB` strings.

---

## Adding a paragraph to a slide

```typescript
import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';

const pptxDoc = Presentation.create();
const slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });

const textboxShape = slide.shapes.addTextBox({
  bounds: { x: 0, y: 0, width: 500, height: 500 },
});

// addParagraph() also accepts the paragraph text: textBody.addParagraph('text').
const paragraph = textboxShape.textBody.addParagraph();
const textPart = paragraph.addTextPart(
  'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
);
const paraText = textPart.text;

const bytes = await pptxDoc.save();
```

---

## Applying paragraph formatting

Alignment, indent, and the paragraph font apply to the paragraph. Font and indent only style existing text — a new text box looks blank until a run is added.

`HorizontalAlignmentType` values are `Left`, `Center`, `Right`, and `Justify`.

```typescript
import { Presentation, HorizontalAlignmentType } from '@syncfusion/ej2-pptx';

const pptxDoc = await Presentation.open(data);
const slide = pptxDoc.slides.add();
const textboxShape = slide.shapes.addTextBox();

const paragraph = textboxShape.textBody.paragraphs[0];
paragraph.addTextPart('Paragraph formatting sample');
paragraph.firstLineIndent = 10;
paragraph.horizontalAlignment = HorizontalAlignmentType.Left;
paragraph.leftIndent = 8;
paragraph.font.fontName = 'Times New Roman';

const bytes = await pptxDoc.save();
```

---

## Working with text parts

A paragraph can hold several text parts, each with its own font. `TextUnderlineType` includes `Single` and `WavyDouble`.

```typescript
import { Presentation, SlideLayoutType, TextUnderlineType } from '@syncfusion/ej2-pptx';

const pptxDoc = Presentation.create();
const slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });

const textboxShape = slide.shapes.addTextBox({
  bounds: { x: 500, y: 0, width: 400, height: 500 },
});
const paragraph = textboxShape.textBody.addParagraph();

const first = paragraph.addTextPart('');
first.text = 'In 2000, AdventureWorks Cycles bought a small manufacturing plant, located in Mexico.';
first.font.underlineColor = '#000000';
first.font.underline = TextUnderlineType.Single;
first.font.bold = true;

const second = paragraph.addTextPart('');
second.text = 'In 2001, the plant became the sole manufacturer of the touring bicycle product group.';
second.font.color = '#0000FF';
second.font.underline = TextUnderlineType.WavyDouble;

const bytes = await pptxDoc.save();
```

Other font fields used by this library include `fontName`, `fontSize`, `bold`, `color`, `underline`, and `underlineColor`.

---

## Modifying text

Open a presentation that already has a text-bearing shape, then replace the run text. Not every shape has a text body — narrow to a shape that does before reading `textBody`.

```typescript
import { Presentation } from '@syncfusion/ej2-pptx';

const pptxDoc = await Presentation.open(data);
const slide = pptxDoc.slides[0];
const shape = slide.shapes[0];

const paragraph = shape.textBody.paragraphs[0];
const textPart = paragraph.textParts[0];
textPart.text = 'Hello Presentation';

const bytes = await pptxDoc.save();
```

---

## Removing a paragraph

```typescript
import { Presentation } from '@syncfusion/ej2-pptx';

const pptxDoc = await Presentation.open(data);
const shape = pptxDoc.slides[0].shapes[0];
const paragraph = shape.textBody.paragraphs[0];
shape.textBody.paragraphs.remove(paragraph);

const bytes = await pptxDoc.save();
```

---

See also [Lists](./lists.md), [Hyperlinks](./hyperlinks.md), and [Find and Replace](./find-and-replace.md).

---

## Common Gotchas

| Issue | Cause | Fix |
|---|---|---|
| Text box looks empty after setting font or indent | No text part exists yet | Call `paragraph.addTextPart(...)` before relying on paragraph font |
| `textBody` is missing | Shape is a picture or another non-text shape | Check `shape.kind` and skip shapes without a text body |
| `textParts[0]` throws | Paragraph has no runs | Add a text part, or check length first |
| Underline color ignored | Color not in `#RRGGBB` form | Use a canonical hex color such as `#000000` |
