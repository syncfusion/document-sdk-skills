# Content controls

Content controls (structured document tags) are regions that hold specific kinds of content. **Block** content controls sit in a text body; **inline** content controls sit inside a paragraph.

## Table of contents

- [Block content control](#block-content-control)
- [Inline content control](#inline-content-control)
- [Common properties](#common-properties)
- [Types](#types)
- [Edit a content control](#edit-a-content-control)

Types (`ContentControlType`): `RichText`, `Text` (plain text), `CheckBox`, `Date`, `DropDownList`, `ComboBox`.

## Block content control

`section.body.addBlockContentControl(ContentControlType)`; content goes into `blockContentControl.body`.

```ts
import { WordDocument, ContentControlType } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const section = document.sections[0];

const blockContentControl = section.body.addBlockContentControl(ContentControlType.RichText);
blockContentControl.body.appendParagraph().appendText('Block content control');

const table = blockContentControl.body.appendTable();
table.resetCells(2, 3);

const imageParagraph = blockContentControl.body.appendParagraph();
const response = await fetch('Image.png');
imageParagraph.appendImage(new Uint8Array(await response.arrayBuffer()), { width: 200, height: 100 });
```

## Inline content control

`paragraph.appendInlineContentControl(ContentControlType)`; add content to `paragraphItems`.

```ts
import { WordDocument, ContentControlType, TextRange } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const paragraph = document.sections[0].body.paragraphs[0];
paragraph.appendText('A new text is added to the paragraph. ');

const inlineContentControl = paragraph.appendInlineContentControl(ContentControlType.RichText);
const textRange = new TextRange(document);
textRange.text = 'Inline content control';
inlineContentControl.paragraphItems.add(textRange);
```

## Common properties

Exposed through `contentControlProperties`:

| Property | Meaning |
|---|---|
| `title` | Human-readable title |
| `tag` | Programmatic identifier |
| `appearance` | `ContentControlAppearance` — `BoundingBox`, `Tags`, or `Hidden` |
| `color` | Accent color of the bounding box or tag |
| `lockContents` | When `true`, the content cannot be edited |
| `lockContentControl` | When `true`, the control cannot be deleted |
| `type` | The resolved content control type (read) |

```ts
import { Color, ContentControlAppearance } from '@syncfusion/ej2-docx';

contentControl.contentControlProperties.appearance = ContentControlAppearance.Tags;
contentControl.contentControlProperties.tag = 'Rich Text';
contentControl.contentControlProperties.title = 'Text';
contentControl.contentControlProperties.color = Color.Magenta;
const controlType = contentControl.contentControlProperties.type;
contentControl.contentControlProperties.lockContentControl = true;
contentControl.contentControlProperties.lockContents = true;
```

## Types

### Rich text and plain text

```ts
const richTextControl = paragraph.appendInlineContentControl(ContentControlType.RichText);
const plainTextControl = paragraph.appendInlineContentControl(ContentControlType.Text);

const textRange = new TextRange(document);
textRange.text = 'Plain text content control.';
plainTextControl.paragraphItems.add(textRange);
```

### Check box

```ts
const checkBox = paragraph.appendInlineContentControl(ContentControlType.CheckBox);
checkBox.contentControlProperties.isChecked = true;
```

### Date picker

```ts
import { CalendarType, ContentControlType, LocaleIDs, TextRange } from '@syncfusion/ej2-docx';

paragraph.appendText('Select Date: ');
const datePicker = paragraph.appendInlineContentControl(ContentControlType.Date);

const dateText = new TextRange(document);
dateText.text = new Date().toLocaleDateString('en-US');
datePicker.paragraphItems.add(dateText);

datePicker.contentControlProperties.dateCalendarType = CalendarType.Gregorian;
datePicker.contentControlProperties.dateDisplayFormat = 'M/d/yyyy';
datePicker.contentControlProperties.dateDisplayLocale = LocaleIDs.en_US;
```

### Drop-down list and combo box

Add placeholder text and list items (`ContentControlListItem` with `displayText` and `value`):

```ts
import { ContentControlListItem, ContentControlType, TextRange } from '@syncfusion/ej2-docx';

const dropdown = paragraph.appendInlineContentControl(ContentControlType.DropDownList);
const placeholder = new TextRange(document);
placeholder.text = 'Choose an item';
dropdown.paragraphItems.add(placeholder);

const item1 = new ContentControlListItem();
item1.displayText = 'ASP.NET MVC';
item1.value = '1';
dropdown.contentControlProperties.contentControlListItems.add(item1);

const item2 = new ContentControlListItem();
item2.displayText = 'Windows Forms';
item2.value = '2';
dropdown.contentControlProperties.contentControlListItems.add(item2);

// Combo box: same, with ContentControlType.ComboBox
const comboBox = document.sections[0].body.appendParagraph().appendInlineContentControl(ContentControlType.ComboBox);
const comboItem = new ContentControlListItem();
comboItem.displayText = 'Word to PDF';
comboItem.value = '3';
comboBox.contentControlProperties.contentControlListItems.add(comboItem);
```

## Edit a content control

Walk the document and replace the content of an inline control matched by `contentControlProperties.title` (the traversal pattern is in [iterating-and-properties.md](iterating-and-properties.md)):

```ts
import {
  BlockContentControl, BodyItemCollection, CharacterFormat, InlineContentControl,
  Paragraph, ParagraphItemCollection, Table, TextRange,
} from '@syncfusion/ej2-docx';

function iterateBodyItems(items: BodyItemCollection): void {
  for (const item of items) {
    if (item instanceof Paragraph) {
      iterateParagraphItems(item.items);
    } else if (item instanceof Table) {
      for (const row of item.rows) {
        for (const cell of row.cells) {
          iterateBodyItems(cell.items);
        }
      }
    } else if (item instanceof BlockContentControl) {
      iterateBodyItems(item.body.items);
    }
  }
}

function iterateParagraphItems(items: ParagraphItemCollection): void {
  for (const item of items) {
    if (item instanceof InlineContentControl && item.contentControlProperties.title === 'ReplaceText') {
      replaceTextWithInlineContentControl('Hello World', item);
    }
  }
}

function replaceTextWithInlineContentControl(text: string, inlineContentControl: InlineContentControl): void {
  let characterFormat: CharacterFormat | undefined;
  // Capture the character format from the first text range
  for (const item of inlineContentControl.paragraphItems) {
    if (item instanceof TextRange) {
      characterFormat = item.characterFormat;
      break;
    }
  }
  inlineContentControl.paragraphItems.clear();

  const textRange = new TextRange(inlineContentControl.document);
  textRange.text = text;
  if (characterFormat) {
    textRange.applyCharacterFormat(characterFormat);
  }
  inlineContentControl.paragraphItems.add(textRange);
}

// Entry point
for (const section of document.sections) {
  iterateBodyItems(section.body.items);
}
```
