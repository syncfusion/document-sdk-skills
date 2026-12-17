# Working with Headers and Footers

## Table of Contents

- [Overview](#overview)
- [Add a footer to a slide](#add-a-footer-to-a-slide)
- [Add date and time](#add-date-and-time)
- [Add a slide number](#add-a-slide-number)
- [Add a footer to master and layout slides](#add-a-footer-to-master-and-layout-slides)
- [Add headers and footers to a notes slide](#add-headers-and-footers-to-a-notes-slide)
- [Modify existing headers and footers](#modify-existing-headers-and-footers)
- [Hide headers and footers on title slides](#hide-headers-and-footers-on-title-slides)
- [Common Gotchas](#common-gotchas)

---

## Overview

Headers and footers show repeated content: footer text, date and time, and slide number. Access them through `headersFooters` on a slide, layout slide, master slide, or notes slide.

| Entry | Members |
|---|---|
| `footer` | `visible`, `text` |
| `dateAndTime` | `visible`, `format` (`DateTimeFormatType`) |
| `slideNumber` | `visible` |
| `header` (notes slide only) | `visible`, `text` |

Set `visible` before setting text or a format. A hidden entry does not keep a later text or format assignment. Setting `header` on a slide, layout slide, or master slide throws.

```typescript
import { Presentation, SlideLayoutType, DateTimeFormatType } from '@syncfusion/ej2-pptx';
```

`save()` returns a `Uint8Array`. See [Loading and Saving](./loading-and-saving.md).

---

## Add a footer to a slide

```typescript
const pptxDoc = Presentation.create();
const slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });

slide.headersFooters.footer.visible = true;
slide.headersFooters.footer.text = 'Footer content';

const textboxShape = slide.shapes.addTextBox({
  bounds: { x: 0, y: 0, width: 500, height: 500 },
});
textboxShape.textBody.addParagraph('AdventureWorks Cycles is a large, multinational manufacturing company.');

const bytes = await pptxDoc.save();
```

---

## Add date and time

Turning date and time on without a format defaults to `M/d/yyyy`.

```typescript
slide.headersFooters.dateAndTime.visible = true;
slide.headersFooters.dateAndTime.format = DateTimeFormatType.DateTimehmmssAMPM;
```

Other formats used in the UG include `DateTimeMMddyyhmmAMPM`, `DateTimeMMMyy`, and `DateTimeddddMMMMddyyyy`.

---

## Add a slide number

When no text is assigned, the displayed value is the 1-based slide index.

```typescript
slide.headersFooters.slideNumber.visible = true;
```

---

## Add a footer to master and layout slides

```typescript
const pptxDoc = await Presentation.open(data);
const masterSlide = pptxDoc.slideMasters[0];

masterSlide.headersFooters.footer.visible = true;
masterSlide.headersFooters.footer.text = 'Master Slide Footer';
masterSlide.headersFooters.dateAndTime.visible = true;
masterSlide.headersFooters.dateAndTime.format = DateTimeFormatType.DateTimehmmssAMPM;

for (const layoutSlide of masterSlide.layouts) {
  layoutSlide.headersFooters.footer.visible = true;
  layoutSlide.headersFooters.footer.text = 'Layout slide Footer';
  layoutSlide.headersFooters.dateAndTime.visible = true;
  layoutSlide.headersFooters.dateAndTime.format = DateTimeFormatType.DateTimeMMddyyhmmAMPM;
}
```

The Master and Layout UG page reaches layouts with `masterSlide.layoutSlides`; this page uses `masterSlide.layouts`. Use whichever member the installed typings expose.

---

## Add headers and footers to a notes slide

`slide.addNotesSlide()` returns the existing notes slide when one is already present.

```typescript
const notesSlide = slide.addNotesSlide();

notesSlide.headersFooters.header.visible = true;
notesSlide.headersFooters.header.text = 'Header is added to Notes slide';

notesSlide.headersFooters.dateAndTime.visible = true;
notesSlide.headersFooters.dateAndTime.format = DateTimeFormatType.DateTimeMMMyy;

notesSlide.headersFooters.footer.visible = true;
notesSlide.headersFooters.footer.text = 'Notes slide Footer';
```

---

## Modify existing headers and footers

The footer must already be visible or the text assignment is ignored. Date and time must already be visible or the format assignment is ignored.

```typescript
const pptxDoc = await Presentation.open(data);
const slide = pptxDoc.slides[0];

slide.headersFooters.footer.text = 'Footer content modified';
slide.headersFooters.dateAndTime.format = DateTimeFormatType.DateTimeddddMMMMddyyyy;

// Header text on an existing notes slide.
const notesSlide = slide.addNotesSlide();
notesSlide.headersFooters.header.text = 'Header content is modified';

const bytes = await pptxDoc.save();
```

---

## Hide headers and footers on title slides

`slide.layout.type` is the layout type of the slide.

```typescript
for (const slide of pptxDoc.slides) {
  if (slide.layout.type === SlideLayoutType.Title) {
    slide.headersFooters.dateAndTime.visible = false;
    slide.headersFooters.footer.visible = false;
    slide.headersFooters.slideNumber.visible = false;
  }
}
```

---

## Common Gotchas

| Issue | Cause | Fix |
|---|---|---|
| Footer text does not appear | `visible` was not set first | Set `footer.visible = true` before `footer.text` |
| Format change ignored | Date and time is hidden | Set `dateAndTime.visible = true` first |
| Setting `header` throws | Header exists only on notes slides | Use `notesSlide.headersFooters.header` |
| Slide number shows the wrong value | Text was assigned | Leave text unset to display the 1-based slide index |
