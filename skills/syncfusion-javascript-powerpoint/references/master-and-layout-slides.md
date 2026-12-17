# Master and Layout Slides

## Table of Contents

- [Overview](#overview)
- [Access the master slide](#access-the-master-slide)
- [Change the master slide background](#change-the-master-slide-background)
- [Create a custom layout slide](#create-a-custom-layout-slide)
- [Add a slide from a layout](#add-a-slide-from-a-layout)
- [Common Gotchas](#common-gotchas)

---

## Overview

The master slide is the top slide that controls theme, layout, background, color, fonts, and positioning. Layout slides are the templates under that master. Changes on a master or layout apply to every slide that inherits them.

Supported operations:

1. Access the master slide.
2. Change the master background.
3. Add a layout slide to the master.
4. Customize the layout slide (shapes and background).
5. Add a slide from a predefined or custom layout.
6. Fit layout slides to a specific scenario.

```typescript
import {
  Presentation,
  FillType,
  ColorObject,
  SlideLayoutType,
  AutoShapeType,
} from '@syncfusion/ej2-pptx';
```

`Presentation.create()` already has a default master at `slideMasters[0]`. Bounds are in points. `save()` returns a `Uint8Array`.

---

## Access the master slide

`name` returns the shape name and is used here only to show that master shapes are readable.

```typescript
import { Presentation } from '@syncfusion/ej2-pptx';

const pptxDoc = Presentation.create();
const masterSlide = pptxDoc.slideMasters[0];
const shapeName = masterSlide.shapes[0].name;

const bytes = await pptxDoc.save();
```

---

## Change the master slide background

A solid fill on the master background is inherited by slides that use that master. `FillType` also supports `Gradient`, `Pattern`, and `Picture`.

```typescript
import { Presentation, FillType, ColorObject } from '@syncfusion/ej2-pptx';

const pptxDoc = Presentation.create();
const masterSlide = pptxDoc.slideMasters[0];

const background = masterSlide.background;
background.fill.fillType = FillType.Solid;
background.fill.solidFill.color = ColorObject.green;

// A slide must be added for the inherited background to appear in the file.
pptxDoc.slides.add(masterSlide.layoutSlides[0]);

const bytes = await pptxDoc.save();
```

`ColorObject.fromArgb(r, g, b)` builds a color when a named color is not enough.

---

## Create a custom layout slide

`layoutSlides.add(type, name)` adds a layout under the master. `SlideLayoutType` includes `Blank`, `Title`, `TitleAndContent`, `SectionHeader`, and `TwoContent`.

```typescript
import { Presentation, SlideLayoutType, AutoShapeType, ColorObject } from '@syncfusion/ej2-pptx';

const pptxDoc = Presentation.create();
const layoutSlide = pptxDoc.slideMasters[0].layoutSlides.add(
  SlideLayoutType.Blank,
  'CustomLayout'
);

const shape = layoutSlide.shapes.addShape(AutoShapeType.Diamond, {
  x: 30,
  y: 20,
  width: 400,
  height: 300,
});
shape.fill.solidFill.color = ColorObject.fromArgb(78, 89, 90);
layoutSlide.background.fill.solidFill.color = ColorObject.fromArgb(78, 89, 90);

const bytes = await pptxDoc.save();
```

---

## Add a slide from a layout

Pass a layout slide instance to `slides.add` so the new slide uses that layout (predefined or custom).

```typescript
const masterSlide = pptxDoc.slideMasters[0];
const layoutSlide = masterSlide.layoutSlides[0];
const slide = pptxDoc.slides.add(layoutSlide);
```

For a built-in layout without holding the layout instance, use `slides.add({ layout: SlideLayoutType.Title })`. See [Slides](./slides.md).

---

The Headers and Footers UG iterates layouts with `masterSlide.layouts`. Both `layoutSlides` and `layouts` appear in the UG; use the one the installed typings expose.

---

## Common Gotchas

| Issue | Cause | Fix |
|---|---|---|
| Master background not visible | No slide inherits the master | Add a slide with `slides.add(layoutSlide)` |
| `shapes[0]` throws on a custom blank layout | The new layout has no shapes yet | Add a shape before indexing, or guard `shapes` length |
| Color not applied | Fill type left unset when assigning a solid color on a fresh fill | Set `fill.fillType = FillType.Solid` before `solidFill.color` when the fill is not already solid |
| Layout name collision | A layout with the same name already exists on the master | Choose a unique name for `layoutSlides.add` |
