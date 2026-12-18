# Sections, headers and footers

A section holds a body plus page setup (orientation, margins, page size, borders, columns, numbering, line numbers) and its headers/footers.

## Table of contents

- [Add and remove sections](#add-and-remove-sections)
- [Page setup](#page-setup)
- [Columns](#columns)
- [Page numbering and line numbering](#page-numbering-and-line-numbering)
- [Headers and footers](#headers-and-footers)

## Add and remove sections

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const section = document.addSection();   // append a new section

// Clone an existing section (without body content) and add it
const clone = document.sections[0].clone();
document.sections.add(clone);

// Remove
document.sections.removeAt(1);
```

Section break type: `section.breakCode = SectionBreakCode.NewPage` or `SectionBreakCode.Continuous` ([footnotes-endnotes.md](footnotes-endnotes.md), [merge-and-split.md](merge-and-split.md)).

## Page setup

All settings live in `section.pageSetup`.

```ts
import { WordDocument, PageOrientation, PageSize } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const section = document.sections[0];

section.pageSetup.orientation = PageOrientation.Landscape;
section.pageSetup.margins.all = 72;            // points, all four sides
section.pageSetup.pageSize = PageSize.A4;
```

Page borders (`pageSetup.borders`), paper tray (`firstPageTray`, `otherPagesTray`):

```ts
import { BorderStyle, Color, PrinterPaperTray } from '@syncfusion/ej2-docx';

section.pageSetup.borders.borderType = BorderStyle.Single;
section.pageSetup.borders.color = Color.Blue;
section.pageSetup.borders.lineWidth = 0.75;
section.pageSetup.borders.top.space = 5;      // also bottom / left / right

section.pageSetup.firstPageTray = PrinterPaperTray.EnvelopeFeed;
section.pageSetup.otherPagesTray = PrinterPaperTray.MiddleBin;
```

## Columns

`section.addColumn(width, spacing)` — widths and spacing in points:

```ts
const section = document.sections[0];
section.addColumn(150, 20);
section.addColumn(150, 20);
section.addColumn(150, 20);
```

## Page numbering and line numbering

```ts
import { PageNumberStyle } from '@syncfusion/ej2-docx';

section.pageSetup.pageStartingNumber = 5;
section.pageSetup.restartPageNumbering = true;
section.pageSetup.pageNumberStyle = PageNumberStyle.Arabic;
```

Line numbering:

```ts
import { LineNumberingMode } from '@syncfusion/ej2-docx';

section.pageSetup.lineNumberingDistanceFromText = 10;
section.pageSetup.lineNumberingMode = LineNumberingMode.Continuous;
section.pageSetup.lineNumberingStartValue = 1;
section.pageSetup.lineNumberingStep = 2;
```

## Headers and footers

`section.headersFooters` has `oddHeader`, `oddFooter`, `firstPageHeader`, `firstPageFooter`, `evenHeader`, `evenFooter`. Use `appendParagraph()` to add content; `items.clear()` removes it.

```ts
import { WordDocument, FieldType, ParagraphAlignment } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const section = document.sections[0];

const header = section.headersFooters.oddHeader.appendParagraph();
header.appendText('Document title');
header.paragraphFormat.horizontalAlignment = ParagraphAlignment.Center;

const footer = section.headersFooters.oddFooter.appendParagraph();
footer.appendText('Page ');
footer.appendField('Page', FieldType.Page);
```

Remove existing header content:

```ts
section.headersFooters.oddHeader.items.clear();
section.headersFooters.firstPageHeader.items.clear();
section.headersFooters.evenHeader.items.clear();
```
