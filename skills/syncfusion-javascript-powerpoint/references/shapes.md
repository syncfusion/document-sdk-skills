# Working with Shapes

## Table of Contents

- [Overview](#overview)
- [Adding shapes to a slide](#adding-shapes-to-a-slide)
- [Iterating through shapes](#iterating-through-shapes)
- [Removing shapes](#removing-shapes)
- [Common Gotchas](#common-gotchas)

---

## Overview

Every slide has a shape collection (`slide.shapes`). It can hold AutoShapes, pictures, charts, tables, and text boxes.

| Add | Method |
|---|---|
| AutoShape | `shapes.addShape(AutoShapeType, bounds)` |
| Picture | `shapes.addPicture({ data, bounds })` |
| Text box | `shapes.addTextBox({ bounds })` — see [Paragraphs](./paragraphs.md) |
| Table | `shapes.addTable({ rows, columns, bounds })` — see [Tables](./tables.md) |
| Chart | `shapes.addChart({ type, bounds })` — see [Charts](./charts.md) |

```typescript
import { Presentation, SlideLayoutType, AutoShapeType, Picture, Shape } from '@syncfusion/ej2-pptx';
```

Bounds are in points. Detect shape kinds with `instanceof` (`Picture`, `Shape`, `Table`, `Chart`).

---

## Adding shapes to a slide

```typescript
import { Presentation, SlideLayoutType, AutoShapeType } from '@syncfusion/ej2-pptx';

const pptxDoc = Presentation.create();
const slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });

slide.shapes.addShape(AutoShapeType.Rectangle, {
  x: 50,
  y: 200,
  width: 300,
  height: 300,
});

// imageBytes is a base64 string of a PNG, JPEG, or GIF image.
const picture = slide.shapes.addPicture({
  data: imageBytes,
  bounds: { x: 373, y: 83, width: 526, height: 382 },
});

const bytes = await pptxDoc.save();
```

Set a fill on the returned shape with `shape.fill.solidFill.color` (`ColorObject`). See [Master and Layout Slides](./master-and-layout-slides.md).

---

## Iterating through shapes

```typescript
import { Presentation, Picture, Shape } from '@syncfusion/ej2-pptx';

const pptxDoc = await Presentation.open(data);
const slide = pptxDoc.slides[0];

for (const shape of slide.shapes) {
  if (shape instanceof Picture) {
    // Picture shape.
  } else if (shape instanceof Shape) {
    // AutoShape.
  }
}

const bytes = await pptxDoc.save();
```

---

## Removing shapes

Remove by instance (or by index in the collection).

```typescript
import { Presentation, Shape } from '@syncfusion/ej2-pptx';

const pptxDoc = await Presentation.open(data);
const slide = pptxDoc.slides[0];

const shape = slide.shapes[0] as Shape;
slide.shapes.remove(shape);

const bytes = await pptxDoc.save();
```

Pictures, tables, and charts are shapes too, so they use the same `shapes.remove`. Hyperlinks on a shape are covered in [Hyperlinks](./hyperlinks.md).

---

## Common Gotchas

| Issue | Cause | Fix |
|---|---|---|
| Picture fails to appear | `data` is not base64 image text, or bounds are zero | Pass a base64 string and non-zero point bounds |
| `shape.kind === 'picture'` is undefined | Older detection style | Use `instanceof Picture` / `instanceof Shape` |
| Removing a placeholder deletes layout content | The shape is a layout placeholder | Remove only the shapes you added, or check `isPlaceholder` first |
| `instanceof` is false for a table or chart | They are not `Shape` instances | Test `Table` or `Chart` explicitly |
