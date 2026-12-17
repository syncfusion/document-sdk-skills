---
name: syncfusion-javascript-powerpoint
description: "Provides comprehensive guidance for implementing the Syncfusion JavaScript PowerPoint library (@syncfusion/ej2-pptx) to create, open, modify, and save PowerPoint presentations programmatically across TypeScript, JavaScript, Angular, React, Vue, and Node.js platforms. Use this when working with PowerPoint creation, loading and saving, document properties, slides, master and layout slides, paragraphs, shapes, images, tables, charts, and speaker notes."
metadata:
  author: "Syncfusion Inc"
  version: "34.1.29"
---

# Processing PowerPoint Presentations

A comprehensive skill for creating, reading, and manipulating PowerPoint presentations programmatically using the Syncfusion JavaScript PowerPoint library. This library provides seamless integration for TypeScript, JavaScript, Angular, React, Vue, and Node.js applications.

## When to Use This Skill

Use this skill when the user needs to:

- **Create PowerPoint presentations** from scratch with slides, text boxes, paragraphs, and formatted text
- **Open existing presentations** from `Uint8Array`, `ArrayBuffer`, Base64 strings, or file paths
- **Modify presentations** by accessing existing slides and adding or updating shapes
- **Save presentations** to file system downloads (browser) or disk (Node.js)
- **Get raw bytes** of a saved presentation as a `Uint8Array` for upload or in-memory use
- **Format text** using font name, size, bold, underline, and alignment options
- **Read and write document properties**, slides, masters, shapes, pictures, tables, charts, and speaker notes
- **Integrate PowerPoint generation** into React, Angular, Vue, or Node.js applications

**Platform Support:** TypeScript, JavaScript, Angular, React, Vue, Node.js

## Library Overview

The Syncfusion JavaScript PowerPoint library (`@syncfusion/ej2-pptx`) is a lightweight, high-performance non-UI library written natively in JavaScript for:

- Creating PowerPoint presentations from scratch
- Opening, modifying, and saving existing `.pptx` presentations
- Adding and formatting slides, master and layout slides, text boxes, paragraphs, shapes, pictures, tables, charts, notes, and document properties
- Running in both **browser** and **Node.js** environments
- No dependency on Microsoft Office or COM libraries

**Supported File Format:** `.PPTX` (Office Open XML) only

**Key Classes and Enums:**

| Class / Enum | Description |
|---|---|
| `Presentation` | Main entry point — `create()` or `open()` presentations |
| `ISlide` | Represents a slide in the presentation |
| `IShape` / `ITextBox` | Shape elements placed on a slide |
| `ITextBody` | Text container within a shape |
| `IParagraph` | A paragraph within a text body |
| `ITextPart` | A run of text with specific formatting |
| `HorizontalAlignmentType` | Enum for paragraph alignment (`Left`, `Center`, `Right`, `Justify`) |
| `SlideLayoutType` | Predefined layout used by `slides.add({ layout })` |
| `FillType` / `ColorObject` | Master and shape fill color |
| `AutoShapeType` | AutoShape geometry for `shapes.addShape` |
| `TextUnderlineType` | Underline style on a text part font |

---

## Documentation and Navigation Guide

### Getting Started

📄 **Read:** [references/getting-started.md](references/getting-started.md)

Use this reference when the user needs to:
- Install the `@syncfusion/ej2-pptx` npm package
- Set up the library for React, TypeScript, JavaScript, Angular, Vue, or Node.js
- Understand prerequisites and environment requirements
- Create their first PowerPoint presentation from scratch
- Learn about the basic presentation creation workflow
- Understand key classes and common import patterns
- Avoid common errors such as `ReferenceError: ej is not defined`

### Loading and Saving Presentations

📄 **Read:** [references/loading-and-saving.md](references/loading-and-saving.md)

Use this reference when the user needs to:
- Open an existing `.pptx` file from a `Uint8Array` or `ArrayBuffer`
- Open a presentation from a browser file input (`<input type="file">`)
- Open a presentation from disk in Node.js using `fs.readFileSync`
- Fetch a remote presentation from a URL using `fetch`
- Save a presentation as a file download in the browser
- Save a presentation to disk in Node.js
- Obtain the raw `Uint8Array` bytes of a saved presentation
- Perform a full open → modify → save round-trip workflow
- Understand supported input formats and their limitations

### Presentation Properties

📄 **Read:** [references/presentation.md](references/presentation.md)

Use this reference when the user needs to:
- Read or write built-in document properties (`title`, `creator`, `subject`, dates, company)
- Add, get, set, or remove custom document properties
- Understand that a missing property is `undefined` and that the extended `Slides` count is refreshed on save

### Slides

📄 **Read:** [references/slides.md](references/slides.md)

Use this reference when the user needs to:
- Add a blank slide or a slide from a predefined `SlideLayoutType`
- Access slides by index
- Remove a slide by instance (`remove`) or index (`removeAt`)

### Master and Layout Slides

📄 **Read:** [references/master-and-layout-slides.md](references/master-and-layout-slides.md)

Use this reference when the user needs to:
- Access `slideMasters` and their layout slides
- Set a solid fill on the master background
- Add a custom layout slide and place shapes on it
- Create a slide from a layout slide instance

### Paragraphs

📄 **Read:** [references/paragraphs.md](references/paragraphs.md)

Use this reference when the user needs to:
- Add paragraphs and text parts to a text box
- Apply alignment, indent, and paragraph font
- Format individual text runs (bold, color, underline)
- Modify or remove existing paragraph text

### Shapes

📄 **Read:** [references/shapes.md](references/shapes.md)

Use this reference when the user needs to:
- Add an AutoShape, picture, table, or chart through `slide.shapes`
- Iterate shapes and branch with `instanceof` (`Picture`, `Shape`)
- Remove a shape with `slide.shapes.remove`

### Images

📄 **Read:** [references/images.md](references/images.md)

Use this reference when the user needs to:
- Add a picture from a base64 PNG, JPEG, or GIF string
- Replace embedded image data with `replaceImageData`
- Remove a picture with `slide.shapes.remove`

### Tables

📄 **Read:** [references/tables.md](references/tables.md)

Use this reference when the user needs to:
- Create a table with `slide.shapes.addTable`
- Read and write cell text through `rows` and `columns`
- Append rows (`rows.add`) and insert rows or columns
- Remove a table with `slide.shapes.remove`

### Charts

📄 **Read:** [references/charts.md](references/charts.md)

Use this reference when the user needs to:
- Add a classic chart with `slide.shapes.addChart` and `OfficeChartType`
- Fill data with `chartData.setValue`, bind series, or copy a range from Excel bytes
- Build combination and scatter charts, edit data, and `refresh()`
- Format title, chart area, plot area, legend, and axes
- Remove a chart with `slide.shapes.remove`

### Notes

📄 **Read:** [references/notes.md](references/notes.md)

Use this reference when the user needs to:
- Create speaker notes with `slide.addNotesSlide()` and `notesTextBody`
- Format notes text, add numbered lists, and remove notes with `removeNotesSlide`

### Sections

📄 **Read:** [references/sections.md](references/sections.md)

Use this reference when the user needs to:
- Add, name, insert, move, and remove sections
- Add a slide to a section or move a slide between sections
- Clone the slides of a section into another presentation

### Headers and Footers

📄 **Read:** [references/headers-and-footers.md](references/headers-and-footers.md)

Use this reference when the user needs to:
- Show footer text, date and time, or slide number on slides
- Set headers and footers on master, layout, and notes slides
- Hide them on title slides

### Security

📄 **Read:** [references/security.md](references/security.md)

Use this reference when the user needs to:
- Encrypt a presentation, open an encrypted one, or remove encryption
- Set, check, and remove write protection

### Find and Replace

📄 **Read:** [references/find-and-replace.md](references/find-and-replace.md)

Use this reference when the user needs to:
- Find and replace text across a presentation or a single slide
- Match case, whole word, first occurrence, or a regular expression
- Highlight found text

### Lists

📄 **Read:** [references/lists.md](references/lists.md)

Use this reference when the user needs to:
- Create numbered, bulleted, picture, and multilevel lists

### Hyperlinks

📄 **Read:** [references/hyperlinks.md](references/hyperlinks.md)

Use this reference when the user needs to:
- Add slide, web, e-mail, or file hyperlinks to shapes, text, and pictures
- Read hyperlink details and remove hyperlinks

---

## General Rules and Best Practices

1. **Always use named imports** from the npm package:
   ```typescript
   import { Presentation, HorizontalAlignmentType } from '@syncfusion/ej2-pptx';
   ```
   The npm package does **not** expose a global `ej` namespace. Using `ej.pptx.Presentation` without loading the UMD bundle from CDN will throw `ReferenceError: ej is not defined`.

2. **Always `await` async methods:**
   - `await Presentation.open(data)` — opens an existing presentation
   - `await pptxDoc.save()` — saves the presentation

3. **Supported format:** Only `.pptx` (Office Open XML) is supported. Legacy `.ppt` binary format is not supported.

4. **Browser vs. Node.js behavior:**
   - In browsers, `save()` triggers a file download automatically.
   - In Node.js, `save()` return the saved pptx bytes.

5. **Slide access is 0-based:** Use `pptxDoc.slides[0]` or `pptxDoc.slides.get(0)` to access the first slide.

6. **`save()` returns bytes.** `await pptxDoc.save()` returns a `Uint8Array`. In the browser, wrap those bytes in a Blob and trigger a download. In Node.js, write them with `fs`. Do not pass a file name to `save()`.

7. **Bounds are in points.** Shape, picture, table, and chart positions use point units, not pixels or EMUs.
