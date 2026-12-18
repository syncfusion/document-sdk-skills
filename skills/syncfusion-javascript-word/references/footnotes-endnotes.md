# Footnotes and endnotes

Both are represented by the `Footnote` class and distinguished by `FootnoteType`. A footnote gives information at the bottom of the page; an endnote at the end of the document or section. They are paragraph items.

## Table of contents

- [Add a footnote](#add-a-footnote)
- [Add an endnote](#add-an-endnote)
- [Number format and position](#number-format-and-position)
- [Separators](#separators)
- [Modify content](#modify-content)
- [Remove footnotes and endnotes](#remove-footnotes-and-endnotes)

## Add a footnote

`paragraph.appendFootnote(FootnoteType.Footnote)`; content goes into `footnote.body`.

```ts
import { WordDocument, Paragraph, FootnoteType, SubSuperScript } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const section = document.sections[0];

let paragraph = section.body.appendParagraph();
paragraph.appendText('Working with footnotes');
paragraph.applyStyle('Heading1');

paragraph = section.body.appendParagraph();
const footnote = paragraph.appendFootnote(FootnoteType.Footnote);
footnote.markerCharacterFormat.subSuperScript = SubSuperScript.SuperScript;   // reference mark

const text = paragraph.appendText('Sample content for footnotes');
text.characterFormat.bold = true;

// Footnote content
const footnoteParagraph = footnote.body.items[0] as Paragraph;
footnoteParagraph.appendText('AdventureWorks Cycles is a large, multinational manufacturing company.');
```

## Add an endnote

Same with `FootnoteType.Endnote`:

```ts
const endnote = paragraph.appendFootnote(FootnoteType.Endnote);
endnote.markerCharacterFormat.subSuperScript = SubSuperScript.SuperScript;
const endnoteParagraph = endnote.body.items[0] as Paragraph;
endnoteParagraph.appendText('Endnote content');
```

## Number format and position

Set on the `WordDocument`:

```ts
import {
  WordDocument, FootEndnoteNumberFormat, FootnotePosition, EndnotePosition, SectionBreakCode,
} from '@syncfusion/ej2-docx';

document.footnoteNumberFormat = FootEndnoteNumberFormat.Arabic;
document.footnotePosition = FootnotePosition.PrintImmediatelyBeneathText;

document.endnoteNumberFormat = FootEndnoteNumberFormat.LowerCaseRoman;
document.endnotePosition = EndnotePosition.DisplayEndOfSection;

// A new section that starts on a new page
const section = document.addSection();
section.breakCode = SectionBreakCode.NewPage;
```

## Separators

The separator is the line that divides body text from footnotes. Replace the default separator content:

```ts
const separator = document.footnotes.separator;
separator.paragraphs[0].text = 'Footnote separator';
```

## Modify content

```ts
import { WordDocument, Footnote, SubSuperScript } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const paragraph = document.sections[0].body.paragraphs[6];
const footnote = paragraph.items[0] as Footnote;

footnote.body.items.clear();                                   // clear existing content
const footnoteParagraph = footnote.body.appendParagraph();
footnote.markerCharacterFormat.subSuperScript = SubSuperScript.SuperScript;
footnoteParagraph.appendText(' Footnote is modified.');
```

The same applies to an endnote (a `Footnote` item whose type is endnote).

## Remove footnotes and endnotes

Iterate every body (including tables and block content controls) and remove each `Footnote` item:

```ts
import {
  WordDocument, Body, Paragraph, Table, BlockContentControl, Footnote, ParagraphItemCollection,
} from '@syncfusion/ej2-docx';

function removeFootnoteEndnote(document: WordDocument): void {
  for (const section of document.sections) {
    removeFromBody(section.body);
  }
}
function removeFromBody(body: Body): void {
  for (let i = body.items.count - 1; i >= 0; i--) {
    const item = body.items[i];
    if (item instanceof Paragraph) {
      removeFromParagraph(item.items);
    } else if (item instanceof Table) {
      for (const row of item.rows) {
        for (const cell of row.cells) {
          removeFromBody(cell);
        }
      }
    } else if (item instanceof BlockContentControl) {
      removeFromBody(item.body);
    }
  }
}
function removeFromParagraph(paraItems: ParagraphItemCollection): void {
  for (let i = paraItems.count - 1; i >= 0; i--) {
    if (paraItems[i] instanceof Footnote) {
      paraItems.removeAt(i);
    }
  }
}
```
