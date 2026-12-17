# Working with Notes

## Table of Contents

- [Overview](#overview)
- [Adding notes to a slide](#adding-notes-to-a-slide)
- [Adding formatted text to notes](#adding-formatted-text-to-notes)
- [Adding a numbered list to notes](#adding-a-numbered-list-to-notes)
- [Removing notes from a slide](#removing-notes-from-a-slide)
- [Headers and footers on notes](#headers-and-footers-on-notes)
- [Common Gotchas](#common-gotchas)

---

## Overview

Notes are the speaker notes for a slide. They are visible to the presenter in Presenter View. Create, modify, and remove them through the slide's notes slide.

| API | Behavior |
|---|---|
| `slide.addNotesSlide()` | Returns the notes slide. Creates one when none exists, otherwise returns the existing notes slide. |
| `notesSlide.notesTextBody` | The notes text body. Use `addParagraph()` and `addTextPart()` like any other text body. |
| `slide.removeNotesSlide()` | Removes the notes slide from the slide. |
| `notesSlide.headersFooters` | Header, date and time, and footer of the notes page. See [Headers and Footers](./headers-and-footers.md). |

```typescript
import { Presentation, SlideLayoutType, ListType, NumberedListStyle } from '@syncfusion/ej2-pptx';
```

`save()` returns a `Uint8Array`. See [Loading and Saving](./loading-and-saving.md).

---

## Adding notes to a slide

```typescript
import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';

const pptxDoc = Presentation.create();
const slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });

const notesSlide = slide.addNotesSlide();
notesSlide.notesTextBody.addParagraph('Notes content');

const bytes = await pptxDoc.save();
```

---

## Adding formatted text to notes

Add a paragraph, then a text part, and format the text part font.

```typescript
const notesSlide = slide.addNotesSlide();
const paragraph = notesSlide.notesTextBody.addParagraph();

const textpart = paragraph.addTextPart();
textpart.text =
  'The notes slide represents the contents and key notes of the corresponding slide.';
textpart.font.bold = true;
textpart.font.fontName = 'Times New Roman';
textpart.font.fontSize = 20;
```

Rich text formatting (font name, size, bold, italic, and so on) is supported on notes text parts.

---

## Adding a numbered list to notes

Notes paragraphs support list formatting. See [Lists](./lists.md) for bullets, picture lists, and multilevel lists.

```typescript
const notesSlide = slide.addNotesSlide();

const paragraph = notesSlide.notesTextBody.addParagraph(
  'The Northwind sample database (Northwind.mdb) is included with all versions of Access.'
);
paragraph.listFormat.type = ListType.Numbered;
paragraph.listFormat.numberStyle = NumberedListStyle.ArabicPeriod;
paragraph.listFormat.startValue = 1;
paragraph.indentLevelNumber = 1;
paragraph.firstLineIndent = -20;
paragraph.listFormat.size = 100;
```

Repeat the same list settings on each following paragraph (without `startValue`) to continue numbering.

---

## Removing notes from a slide

```typescript
import { Presentation } from '@syncfusion/ej2-pptx';

const pptxDoc = await Presentation.open(data);
const slide = pptxDoc.slides[0];

slide.removeNotesSlide();

const bytes = await pptxDoc.save();
```

---

## Headers and footers on notes

Header text exists only on a notes slide.

```typescript
const notesSlide = slide.addNotesSlide();
notesSlide.headersFooters.header.visible = true;
notesSlide.headersFooters.header.text = 'Header is added to Notes slide';
```

---

## Common Gotchas

| Issue | Cause | Fix |
|---|---|---|
| `ensureNotes` / `getNotes` / `setBodyText` not found | Older helper API | Use `slide.addNotesSlide()` and `notesSlide.notesTextBody` |
| A second notes slide is expected | `addNotesSlide()` returns the existing one | Treat it as get-or-create |
| Notes text appears unformatted | Text added with `addParagraph(text)` only | Use `addTextPart()` and set `font` for formatting |
| Notes remain after `removeNotesSlide` call on the wrong slide | Removed from a different slide index | Call it on the slide that owns the notes |
