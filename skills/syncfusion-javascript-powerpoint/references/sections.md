# Working with Sections

## Table of Contents

- [Overview](#overview)
- [Creating a section](#creating-a-section)
- [Adding an existing slide to a section](#adding-an-existing-slide-to-a-section)
- [Inserting a section](#inserting-a-section)
- [Moving a section](#moving-a-section)
- [Moving a slide between sections](#moving-a-slide-between-sections)
- [Cloning slides from a section](#cloning-slides-from-a-section)
- [Removing sections](#removing-sections)
- [Common Gotchas](#common-gotchas)

---

## Overview

A section groups slides without changing slide order. A slide belongs to at most one section. Removing a section removes only the section definition; the slides stay.

Access sections with `presentation.sections`. Use `sections.at(index)` and `sections.count`. A new section is named `Untitled` until you set `section.name`.

```typescript
import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';
```

`save()` returns a `Uint8Array`. See [Loading and Saving](./loading-and-saving.md).

---

## Creating a section

`section.addSlide(layout)` appends a new slide to that section.

```typescript
const pptxDoc = Presentation.create();
const section = pptxDoc.sections.add();
section.name = 'SectionDemo';

const slide = section.addSlide(SlideLayoutType.Blank);
slide.shapes.addTextBox({
  bounds: { x: 10, y: 10, width: 100, height: 100 },
  text: 'Slide in SectionDemo',
});

const bytes = await pptxDoc.save();
```

---

## Adding an existing slide to a section

`slide.moveToSection(sectionIndex)` assigns a slide to a section. The slide keeps its index in the presentation. If it belonged to another section, that section loses it.

```typescript
const pptxDoc = Presentation.create();
const firstSlide = pptxDoc.slides.add();
const existingSlide = pptxDoc.slides.add();

const firstSection = pptxDoc.sections.add();
firstSection.name = 'ExistingSlides';
firstSlide.moveToSection(0);

const section = pptxDoc.sections.add();
section.name = 'MovedSlide';
existingSlide.moveToSection(1);
```

---

## Inserting a section

`sections.add()` always appends. `sections.insert(index, section)` moves a section already in the presentation to a new index; it does not copy. The index must be from `0` to `sections.count - 1`.

```typescript
const pptxDoc = await Presentation.open(data);
const section = pptxDoc.sections.add();
section.name = 'InsertedSection';

pptxDoc.sections.insert(1, section);
// Remove the section left at the end.
pptxDoc.sections.removeAt(pptxDoc.sections.count - 1);
```

---

## Moving a section

`section.move(index)` moves it to a new index. The section at the destination shifts right.

```typescript
pptxDoc.sections.at(2).move(3);
```

---

## Moving a slide between sections

```typescript
const slide = pptxDoc.sections.at(1).slides[0];
slide.moveToSection(0);
```

---

## Cloning slides from a section

`section.clone()` returns detached copies of the section's slides, in order. Add each copy to a destination presentation with `slides.add(slide)`.

```typescript
const slides = pptxDoc.sections.at(2).clone();
const destination = Presentation.create();
for (const slide of slides) {
  destination.slides.add(slide);
}
const bytes = await destination.save();
```

---

## Removing sections

```typescript
// Remove one section by instance.
pptxDoc.sections.remove(pptxDoc.sections.at(1));
// Or by index.
pptxDoc.sections.removeAt(1);
// Remove every section definition. Slides stay.
pptxDoc.sections.clear();
```

---

## Common Gotchas

| Issue | Cause | Fix |
|---|---|---|
| `insert` throws | Index is outside `0..count-1`, or the section is not in the presentation | Call `sections.add()` first, then insert the returned section |
| Slides vanish after removing a section | They did not; only the grouping is removed | Slides stay in `presentation.slides` |
| Section shows as `Untitled` | `name` was never set | Assign `section.name` |
| Cloned slides are missing from the source | `clone()` returns detached copies | Add them to a presentation with `slides.add` |
