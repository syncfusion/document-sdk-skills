# Text, paragraphs, styles, symbols, and breaks

Paragraphs, text ranges, character and paragraph formatting, tab stops, RTL, styles, symbols, and breaks.

## Table of contents

- [Add and modify paragraphs](#add-and-modify-paragraphs)
- [Paragraph formatting](#paragraph-formatting)
- [Tab stops](#tab-stops)
- [RTL paragraph](#rtl-paragraph)
- [Text and character formatting](#text-and-character-formatting)
- [Styles](#styles)
- [Symbols](#symbols)
- [Breaks](#breaks)
- [Text wrapping break](#text-wrapping-break)
- [Reading text](#reading-text)

## Add and modify paragraphs

```ts
import { WordDocument, TextRange } from '@syncfusion/ej2-docx';

// Add: use the first paragraph or append more on the section body
const document = WordDocument.create();
const section = document.sections[0];
const paragraph = section.body.paragraphs[0];
paragraph.appendText('Adding new paragraph to the document');
const second = section.body.appendParagraph();
second.appendText('Second paragraph');
await document.save('Sample.docx');

// Modify: bold the first text range of an existing paragraph
const opened = WordDocument.open(data);
const existing = opened.sections[0].body.paragraphs[0];
for (const item of existing.items) {
  if (item instanceof TextRange) {
    item.characterFormat.bold = true;
    break;
  }
}
await opened.save('Sample.docx');
```

Replace the text of a text range by iterating paragraph items:

```ts
import { Paragraph, TextRange } from '@syncfusion/ej2-docx';

const block = document.sections[0].body.items[3];
if (block instanceof Paragraph) {
  for (const item of block.items) {
    if (item instanceof TextRange) {
      item.text = 'First text range of the last paragraph is replaced';
      item.characterFormat.fontSize = 14;
      break;
    }
  }
}
```

## Paragraph formatting

Via `paragraph.paragraphFormat`. Documented properties: `beforeSpacing`, `afterSpacing`, `lineSpacing`, `firstLineIndent`, `backColor`, `horizontalAlignment`, `keepFollow`, `keepLines`, `pageBreakAfter`, `bidi`, `tabs`.

```ts
import { WordDocument, Color, Paragraph, ParagraphAlignment } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const bodyItems = document.sections[0].body.items;

const paragraph5 = bodyItems[4];
if (paragraph5 instanceof Paragraph) {
  paragraph5.paragraphFormat.beforeSpacing = 18;
  paragraph5.paragraphFormat.afterSpacing = 18;
  paragraph5.paragraphFormat.lineSpacing = 10;
  paragraph5.paragraphFormat.firstLineIndent = 10;
  paragraph5.paragraphFormat.backColor = Color.LightGray;
  paragraph5.paragraphFormat.horizontalAlignment = ParagraphAlignment.Right;
}

const paragraph7 = bodyItems[6];
if (paragraph7 instanceof Paragraph) {
  paragraph7.paragraphFormat.keepFollow = true;   // keep with next paragraph
}
const paragraph8 = bodyItems[7];
if (paragraph8 instanceof Paragraph) {
  paragraph8.paragraphFormat.keepLines = true;    // keep lines together
}
```

`paragraphFormat.pageBreakAfter = true` ends the page after the paragraph (used in [sections-headers-footers.md](sections-headers-footers.md)).

## Tab stops

Each paragraph has its own tab stop collection.

```ts
import { WordDocument, TabJustification, TabLeader } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const paragraph = document.sections[0].body.paragraphs[0];

paragraph.paragraphFormat.tabs.addTab(11, TabJustification.Left, TabLeader.Dot);
paragraph.paragraphFormat.tabs.addTab(62, TabJustification.Left, TabLeader.Single);

paragraph.appendText('This sample\t illustrates the use of tabs in the paragraph. Tabs\t can be inserted or removed from the paragraph.');

// Remove a tab stop by position
paragraph.paragraphFormat.tabs.removeByTabPosition(11);
```

The page-number sample in the documentation also shows string literals: `addTab(523, 'right', 'none')`.

## RTL paragraph

```ts
import { WordDocument, Paragraph } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const paragraph = document.sections[0].body.items[1];
if (paragraph instanceof Paragraph) {
  if (!paragraph.paragraphFormat.bidi) {
    paragraph.paragraphFormat.bidi = true;
  }
}
```

For RTL text in a run, set `textRange.characterFormat.bidi = true`.

## Text and character formatting

`appendText(text)` returns the created `TextRange`; format it through `characterFormat`. Documented character formatting: `fontName`, `fontSize`, `bold`, `italic`, `textColor`, `highlightColor`, `underlineStyle`, `shadow`, `smallCaps`, `subSuperScript`, `bidi`.

```ts
import { WordDocument, Color, SubSuperScript, UnderlineStyle } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const firstParagraph = document.sections[0].body.paragraphs[0];

const firstText = firstParagraph.appendText('This is the first text range. ');
firstText.characterFormat.bold = true;
firstText.characterFormat.fontSize = 14;
firstText.characterFormat.shadow = true;
firstText.characterFormat.smallCaps = true;

const secondText = firstParagraph.appendText('This is the second text range');
secondText.characterFormat.highlightColor = Color.Green;
secondText.characterFormat.underlineStyle = UnderlineStyle.DotDash;
secondText.characterFormat.italic = true;
secondText.characterFormat.fontName = 'Times New Roman';
secondText.characterFormat.textColor = Color.Green;

// RTL text
const secondParagraph = document.sections[0].body.appendParagraph();
const thirdText = secondParagraph.appendText('שלום עולם');
thirdText.characterFormat.bidi = true;

// Superscript: X²
const thirdParagraph = document.sections[0].body.appendParagraph();
thirdParagraph.appendText('X');
thirdParagraph.appendText('2').characterFormat.subSuperScript = SubSuperScript.SuperScript;

// Subscript: m₃
const fourthParagraph = document.sections[0].body.appendParagraph();
fourthParagraph.appendText('m');
fourthParagraph.appendText('3').characterFormat.subSuperScript = SubSuperScript.SubScript;
```

`paragraph.appendTextRange()` adds a text range whose `text` you set afterward (see [getting-started.md](getting-started.md)).

## Styles

Styles define reusable character and paragraph formatting.

```ts
import { WordDocument, Color, ParagraphAlignment, ParagraphStyle, BuiltInStyle } from '@syncfusion/ej2-docx';

// Access a style and modify its formatting
const document = WordDocument.open(data);
const style = document.styles.findByName('Heading1');
if (style instanceof ParagraphStyle) {
  style.characterFormat.textColor = Color.DarkBlue;
  style.paragraphFormat.firstLineIndent = 36;
}

// Create a custom paragraph style and apply it
const myStyle = document.styles.addParagraphStyle('MyStyle');
myStyle.characterFormat.fontSize = 16;
myStyle.characterFormat.textColor = Color.DarkBlue;
myStyle.paragraphFormat.horizontalAlignment = ParagraphAlignment.Right;
document.lastParagraph.appendText('AdventureWorks Cycles is a large, multinational manufacturing company.');
document.lastParagraph.applyStyle('MyStyle');

// Apply a built-in style (by name or by BuiltInStyle member)
document.lastParagraph.applyStyle('Heading1');
document.lastParagraph.applyStyle(BuiltInStyle.Emphasis);

// Remove a style
const removable = document.styles.findByName('Style1');
if (removable instanceof ParagraphStyle) {
  removable.remove();
}
```

A paragraph's style id is `paragraph.styleId` (for example `'Heading1'`).

## Symbols

A symbol is a character from a specific font (for example Wingdings).

```ts
import { WordDocument, Symbol } from '@syncfusion/ej2-docx';

// Append
const document = WordDocument.create();
const paragraph = document.sections[0].body.appendParagraph();
paragraph.appendText('Example of adding symbols to the paragraph: ');
paragraph.appendSymbol('Wingdings', 'F0FC');

// Modify existing symbols
const opened = WordDocument.open(data);
for (const p of opened.sections[0].body.paragraphs) {
  for (const item of p.items) {
    if (item instanceof Symbol && item.char === '0064') {
      item.char = '40';
      item.font = 'Wingdings';
    }
  }
}
```

## Breaks

`appendBreak(BreakType)` adds a line, page, or column break. A column break needs a section that has columns.

```ts
import { WordDocument, BreakType } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const section = document.sections[0];

const paragraph = section.body.appendParagraph();
paragraph.appendText('Before line break');
paragraph.appendBreak(BreakType.LineBreak);
paragraph.appendText('After line break');

const pageBreakParagraph = section.body.appendParagraph();
pageBreakParagraph.appendText('Before page break');
pageBreakParagraph.appendBreak(BreakType.PageBreak);
pageBreakParagraph.appendText('After page break');

// Column break in a section with two columns
const secondSection = document.addSection();
secondSection.addColumn(100, 2);
secondSection.addColumn(100, 2);
const columnBreakParagraph = secondSection.body.appendParagraph();
columnBreakParagraph.appendText('Before column break');
columnBreakParagraph.appendBreak(BreakType.ColumnBreak);
columnBreakParagraph.appendText('After column break');
```

## Text wrapping break

Moves the text that follows below a floating object (picture, text box).

```ts
import { WordDocument, Paragraph, Break, BreakType } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const section = document.sections[document.sections.count - 1];
const paragraph = section.body.items[2] as Paragraph;

const textWrappingBreak = new Break(BreakType.TextWrappingBreak);
paragraph.items.insert(1, textWrappingBreak);
```

## Reading text

```ts
for (const p of document.sections[0].body.paragraphs) {
  console.log(p.text);
}
```
