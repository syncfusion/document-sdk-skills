# Working with Images

## Table of Contents

- [Overview](#overview)
- [Adding images](#adding-images)
- [Replacing images](#replacing-images)
- [Removing images](#removing-images)
- [Common Gotchas](#common-gotchas)

---

## Overview

Pictures are shapes (`Picture`). Add them with `slide.shapes.addPicture`. PNG, JPEG, and GIF are supported. The image `data` is a base64 string of the image. Position and size are in points.

```typescript
import { Presentation, SlideLayoutType, Picture } from '@syncfusion/ej2-pptx';
```

To get a base64 string in the browser, read the file with `FileReader.readAsDataURL` and drop the `data:...;base64,` prefix. In Node.js, use `readFileSync('photo.jpg').toString('base64')`.

`save()` returns a `Uint8Array`. See [Loading and Saving](./loading-and-saving.md).

---

## Adding images

```typescript
import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';

// pictureBytes is a base64 string of a PNG, JPEG, or GIF image.
const pictureBytes = '/9j/4AAQSkZJRgABAQEAkACQAAD/4....QB//Z';

const pptxDoc = Presentation.create();
const slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });

const picture = slide.shapes.addPicture({
  data: pictureBytes,
  bounds: { x: 0, y: 0, width: 250, height: 250 },
});

const bytes = await pptxDoc.save();
```

---

## Replacing images

`picture.replaceImageData({ data })` replaces the embedded image. The new image is stored as a new media part.

```typescript
import { Presentation, Picture } from '@syncfusion/ej2-pptx';

// newImageBytes is a base64 string of a PNG, JPEG, or GIF image.
const pptxDoc = await Presentation.open(data);
const slide = pptxDoc.slides[0];

const picture = slide.shapes[4] as Picture;
picture.replaceImageData({ data: newImageBytes });

const bytes = await pptxDoc.save();
```

---

## Removing images

A picture is a shape. Remove it with `slide.shapes.remove`.

```typescript
import { Presentation, Picture } from '@syncfusion/ej2-pptx';

const pptxDoc = await Presentation.open(data);
const slide = pptxDoc.slides[0];

const picture = slide.shapes[4] as Picture;
slide.shapes.remove(picture);

const bytes = await pptxDoc.save();
```

---

## Common Gotchas

| Issue | Cause | Fix |
|---|---|---|
| Image does not appear | `data` is not base64 image text | Pass the base64 string without a `data:` prefix |
| `slide.shapes[4]` is not a picture | The index points at another shape | Test `shape instanceof Picture` before casting |
| `asPicture()` / `removePicture` not found | Older API | Use `instanceof Picture` / a cast and `shapes.remove(picture)` |
| Replacement keeps the old size | Only the image data changes | Adjust the picture bounds if the aspect ratio differs |
