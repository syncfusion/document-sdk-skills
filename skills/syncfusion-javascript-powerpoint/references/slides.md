# Working with Slides

## Table of Contents

- [Overview](#overview)
- [Adding a slide](#adding-a-slide)
- [Creating a slide with a predefined layout](#creating-a-slide-with-a-predefined-layout)
- [Accessing slides](#accessing-slides)
- [Removing a slide](#removing-a-slide)
- [Common Gotchas](#common-gotchas)

---

## Overview

A slide is the container for shapes, images, charts, tables, and text boxes. Slides inherit formatting and layout from their master and layout slides.

`Presentation.create()` starts with the default master. Add slides through `pptxDoc.slides`. The parameterless `slides.add()` uses the master's default layout.

```typescript
import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';
```

`save()` returns a `Uint8Array`. See [Loading and Saving](./loading-and-saving.md).

---

## Adding a slide

```typescript
import { Presentation } from '@syncfusion/ej2-pptx';

const pptxDoc = Presentation.create();
const slide = pptxDoc.slides.add();

const bytes = await pptxDoc.save();
```

---

## Creating a slide with a predefined layout

`slides.add({ layout })` creates a slide from a built-in layout, equivalent to the layouts in Microsoft PowerPoint.

| `SlideLayoutType` | |
|---|---|
| `Blank` | `Comparison` |
| `ContentWithCaption` | `PictureWithCaption` |
| `SectionHeader` | `Title` |
| `TitleAndContent` | `TitleAndVerticalText` |
| `TitleOnly` | `TwoContent` |
| `VerticalTitleAndText` | |

```typescript
import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';

const pptxDoc = Presentation.create();
const slide = pptxDoc.slides.add({ layout: SlideLayoutType.Title });

const bytes = await pptxDoc.save();
```

To use a layout instance you already have (including a custom layout), pass that instance to `slides.add`. See [Master and Layout Slides](./master-and-layout-slides.md).

---

## Accessing slides

The slide collection is 0-based. Index it directly, or use `get` when you already follow that pattern from an open-modify workflow.

```typescript
const pptxDoc = await Presentation.open(data);

const first = pptxDoc.slides[0];
const count = pptxDoc.slides.count;
```

---

## Removing a slide

Remove a slide by instance with `remove`, or by index with `removeAt`.

```typescript
import { Presentation } from '@syncfusion/ej2-pptx';

const pptxDoc = Presentation.create();
pptxDoc.slides.add();
pptxDoc.slides.add();
pptxDoc.slides.add();

const slide = pptxDoc.slides[0];
pptxDoc.slides.remove(slide);
pptxDoc.slides.removeAt(1);

const bytes = await pptxDoc.save();
```

After `remove(slide)`, later indexes shift. Do not reuse an index captured before the removal.

---

## Common Gotchas

| Issue | Cause | Fix |
|---|---|---|
| Saved file has no visible content | No slide was added | Call `pptxDoc.slides.add()` before `save()` |
| `SlideLayoutType` is undefined | Enum not imported | `import { SlideLayoutType } from '@syncfusion/ej2-pptx'` |
| Wrong slide removed | Index used after a previous `remove` | Remove from the end, or remove by instance |
| `slides(0)` throws | Collection is not a function | Use `slides[0]` or `slides.get(0)` |
