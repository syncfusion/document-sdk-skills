# Fields

Fields are placeholders for dynamic values (page numbers, dates, conditional text, merge data, sequence numbers). A field is a `Field` (or a specialized `IfField`, `MergeField`, `SeqField`) with field marks separating the code from the result.

For hyperlinks see [hyperlinks.md](hyperlinks.md); for mail merge see [mail-merge.md](mail-merge.md).

## Table of contents

- [Add a field](#add-a-field)
- [Update fields](#update-fields)
- [Format a field result](#format-a-field-result)
- [Get a field code](#get-a-field-code)
- [IF field](#if-field)
- [Merge field](#merge-field)
- [Sequence field](#sequence-field)
- [FieldType members in the documentation](#fieldtype-members-in-the-documentation)

## Add a field

`paragraph.appendField(fieldName, FieldType)` returns the field; set `field.fieldCode` for fields that need a code.

```ts
import { WordDocument, FieldType } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const paragraph = document.sections[0].body.appendParagraph();
paragraph.appendText("Today's Date: ");

const field = paragraph.appendField('Date', FieldType.FieldDate);
field.fieldCode = 'DATE \\@ "M/d/yyyy" ';
document.updateDocumentFields();
```

Page number (used in footers, see [sections-headers-footers.md](sections-headers-footers.md)):

```ts
paragraph.appendText('Page ');
paragraph.appendField('Page', FieldType.Page);
```

## Update fields

The field-update engine calculates the result from the field code and updates the field result.

```ts
const document = WordDocument.open(data);
document.updateDocumentFields();
await document.save('Output.docx');
```

## Format a field result

Paragraph items between the field begin mark and the end mark are the result runs; format them (for example, a smaller font on a page number).

```ts
import { WordDocument, FieldMark, FieldMarkType, FieldType, TextRange } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const paragraph = document.lastParagraph;

const field = paragraph.appendField('Page', FieldType.Page);
const fieldIndex = paragraph.items.indexOf(field);
for (let i = fieldIndex + 1; i < paragraph.items.count - 1; i++) {
  const currentParaItem = paragraph.items[i];
  if (currentParaItem instanceof TextRange) {
    currentParaItem.characterFormat.fontSize = 6;
  } else if (currentParaItem instanceof FieldMark && currentParaItem.fieldMarkType === FieldMarkType.End) {
    break;
  }
}
```

## Get a field code

```ts
import { WordDocument, Field } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const field = document.sections[0]!.paragraphs[0]!.items[2] as Field;
console.log(field.fieldCode);
```

## IF field

```ts
import { WordDocument, FieldType } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const section = document.lastSection;
let paragraph = document.lastParagraph;
paragraph.appendText('If field which uses string of characters in expression');

paragraph = section.body.appendParagraph();
let field = paragraph.appendField('If', FieldType.If);
field.fieldCode = 'IF "True" = "True" "The given statement is Correct" "The given statement is Wrong"';

paragraph = section.body.appendParagraph();
paragraph.appendText('If field which uses numbers in expression');
paragraph = section.body.appendParagraph();
field = paragraph.appendField('If', FieldType.If);
field.fieldCode = 'IF 100 >= 1000 "The given statement is Correct" "The given statement is Wrong"';
```

## Merge field

Merge fields are replaced with data during mail merge ([mail-merge.md](mail-merge.md)).

```ts
let paragraph = document.lastParagraph;
paragraph.appendText('Merge fields:');
paragraph = document.lastSection.body.appendParagraph();
paragraph.appendField('Name', FieldType.MergeField);
paragraph = document.lastSection.body.appendParagraph();
paragraph.appendField('Address', FieldType.MergeField);
```

## Sequence field

A SEQ field numbers chapters, tables, figures, and other items. Add it with `FieldType.FieldSequence` and cast to `SeqField` to use its properties.

```ts
import { WordDocument, CaptionNumberingFormat, FieldType, Paragraph, SeqField } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const section = document.sections[0];

let paragraph = section.body.appendParagraph();
let field = paragraph.appendField('List', FieldType.FieldSequence);
field.fieldCode = 'SEQ items';
paragraph.appendText('.Item1');

// Number format
const seqField = (document.sections[0].body.items[1] as Paragraph).items[0] as SeqField;
seqField.numberFormat = CaptionNumberingFormat.UpperCaseRoman;

document.updateDocumentFields();
```

`SeqField` properties shown in the documentation:

| Property | Effect |
|---|---|
| `numberFormat` | Number format (`CaptionNumberingFormat.UpperCaseRoman`, `Arabic`, …) |
| `repeatNearestNumber = true` | Repeats the closest preceding sequence number (for example a header showing the total count) |
| `hideResult = true` | Hides the field result |
| `insertNextNumber = true` | Inserts the next sequence number |

Named sequences use a quoted name as the field name (for example `paragraph.appendField('"Product count"', FieldType.FieldSequence)`); call `document.updateDocumentFields()` after configuring.

```ts
// Repeat nearest number in a header
const headerParagraph = section.headersFooters.oddHeader.appendParagraph();
headerParagraph.appendText('Total No. of Products: ');
headerParagraph.appendField('"Product count"', FieldType.FieldSequence);
const headerField = (section.headersFooters.oddHeader.items[0] as Paragraph).items[1] as SeqField;
headerField.repeatNearestNumber = true;
document.updateDocumentFields();

// Hide the result of a sequence field in a table cell
const cellField = (table.rows[2].cells[1].items[0] as Paragraph).items[0] as SeqField;
cellField.hideResult = true;

// Insert the next number
const opened = WordDocument.open(data);
const para = opened.sections[0].body.items[4] as Paragraph;
(para.items[1] as SeqField).insertNextNumber = true;
opened.updateDocumentFields();
```

## FieldType members in the documentation

`FieldType.Page`, `FieldType.If`, `FieldType.MergeField`, `FieldType.FieldDate`, `FieldType.FieldSequence`. For any other field type, read the exported `FieldType` enum in the installed typings; do not assume members that are not documented here (for example a total-pages field is not shown in the documentation).

`TextFormFieldType.DateText` / `RegularText` belong to form fields, not `FieldType` ([form-fields.md](form-fields.md)).
