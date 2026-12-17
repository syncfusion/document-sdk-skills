# Syncfusion JavaScript PowerPoint Library - Skill Documentation

This directory contains skill documentation for working with Syncfusion's JavaScript PowerPoint processing library. The skill provides guidance on creating, opening, modifying, and saving PowerPoint presentations across multiple platforms.

## Directory Structure

```
syncfusion-javascript-powerpoint/
├── README.md           (this file)
├── SKILL.md            (main skill entry point)
└── references/         (detailed feature documentation)
    ├── getting-started.md
    ├── loading-and-saving.md
    ├── presentation.md
    ├── slides.md
    ├── master-and-layout-slides.md
    ├── paragraphs.md
    ├── shapes.md
    ├── images.md
    ├── tables.md
    ├── charts.md
    ├── notes.md
    ├── sections.md
    ├── headers-and-footers.md
    ├── security.md
    ├── find-and-replace.md
    ├── lists.md
    └── hyperlinks.md
```

---

## Overview

**Skill Name:** `syncfusion-javascript-powerpoint`

**Purpose:** Create, open, modify, and save PowerPoint presentations programmatically using the Syncfusion JavaScript PowerPoint library.

**Library:**
- `@syncfusion/ej2-pptx` — JavaScript PowerPoint creation and manipulation

**Platform Support:**
- ✅ JavaScript (ES5+)
- ✅ TypeScript
- ✅ Angular
- ✅ React
- ✅ Vue
- ✅ Node.js

**Supported File Format:** `.PPTX` (Office Open XML) only

---

## Installation

Install the Syncfusion JavaScript PowerPoint library using npm:

```bash
npm install @syncfusion/ej2-pptx --save
```

---

## References

| File | Description |
|---|---|
| [references/getting-started.md](references/getting-started.md) | Installation, platform setup (React, TypeScript, JS, Angular, Vue, Node.js), basic creation workflow, key classes, and common gotchas |
| [references/loading-and-saving.md](references/loading-and-saving.md) | Opening presentations from Uint8Array, file input, Node.js disk, and URLs; saving to file or bytes; open-modify-save round-trip workflow |
| [references/presentation.md](references/presentation.md) | Built-in and custom document properties |
| [references/slides.md](references/slides.md) | Add slides, predefined layouts, and remove slides |
| [references/master-and-layout-slides.md](references/master-and-layout-slides.md) | Master access, background, and custom layout slides |
| [references/paragraphs.md](references/paragraphs.md) | Paragraphs, text parts, and text formatting |
| [references/shapes.md](references/shapes.md) | AutoShapes, iteration with `instanceof`, and removal |
| [references/images.md](references/images.md) | Add, replace, and remove pictures (base64 image data) |
| [references/tables.md](references/tables.md) | Create tables, rows and columns, and remove tables |
| [references/charts.md](references/charts.md) | Classic charts with `OfficeChartType`, chart data, refresh, and formatting |
| [references/notes.md](references/notes.md) | Speaker notes: create, format, lists, remove |
| [references/sections.md](references/sections.md) | Create, move, clone, and remove sections |
| [references/headers-and-footers.md](references/headers-and-footers.md) | Footer, date and time, slide number, notes header |
| [references/security.md](references/security.md) | Encryption and write protection |
| [references/find-and-replace.md](references/find-and-replace.md) | Find, replace, regex, and highlight |
| [references/lists.md](references/lists.md) | Numbered, bulleted, picture, and multilevel lists |
| [references/hyperlinks.md](references/hyperlinks.md) | Slide, web, e-mail, and file hyperlinks |

---

## Quick Usage Example

```typescript
import { Presentation, HorizontalAlignmentType } from '@syncfusion/ej2-pptx';

// Create a new presentation
const pptxDoc = Presentation.create();
const slide = pptxDoc.slides.add();
const shape = slide.shapes.addTextBox({
  bounds: { x: 55, y: 25, width: 850, height: 72 },
});
const paragraph = shape.textBody.addParagraph();
paragraph.horizontalAlignment = HorizontalAlignmentType.Center;
const textPart = paragraph.addTextPart('Hello World!!!');
textPart.font.fontName = 'Calibri';
textPart.font.bold = true;
textPart.font.fontSize = 36;
await pptxDoc.save();
```
