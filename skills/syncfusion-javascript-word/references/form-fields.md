# Form fields

Legacy form fields for templates: check box (`CheckBoxFormField`), drop-down (`DropDownFormField`), and text input (`TextFormField`). You can create a template with form fields, or open a template and fill/modify its fields.

For modern structured controls see [content-controls.md](content-controls.md).

## Table of contents

- [Check box](#check-box)
- [Drop-down](#drop-down)
- [Text form field](#text-form-field)
- [Find form fields in a section](#find-form-fields-in-a-section)

## Check box

`paragraph.appendCheckBoxFormField()`:

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const paragraph = document.lastSection.body.paragraphs[0];
paragraph.appendText('Gender\t');

let checkBox = paragraph.appendCheckBoxFormField();
checkBox.checked = false;
checkBox.checkBoxSize = 10;
checkBox.calculateOnExit = true;
checkBox.help = 'Help text';
paragraph.appendText('Male\t');

checkBox = paragraph.appendCheckBoxFormField();
checkBox.checked = false;
checkBox.checkBoxSize = 10;
checkBox.calculateOnExit = true;
paragraph.appendText('Female');
```

Modify existing check boxes:

```ts
import { WordDocument, CheckBoxFormField, CheckBoxSizeType } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
for (const item of document.lastParagraph.items) {
  if (item instanceof CheckBoxFormField) {
    if (item.checked) {
      item.checked = false;
    }
    item.sizeType = CheckBoxSizeType.Exactly;
  }
}
```

## Drop-down

`paragraph.appendDropDownFormField()`; items in `dropDownItems`:

```ts
const paragraph = document.lastSection.body.paragraphs[0];
paragraph.appendText('Educational Qualification\t');

const dropDownField = paragraph.appendDropDownFormField();
dropDownField.dropDownItems.add('Higher');
dropDownField.dropDownItems.add('Vocational');
dropDownField.dropDownItems.add('Universal');
dropDownField.enabled = true;
dropDownField.selectedIndex = 1;
dropDownField.calculateOnExit = true;
```

Modify:

```ts
import { DropDownFormField } from '@syncfusion/ej2-docx';

for (const item of document.lastParagraph.items) {
  if (item instanceof DropDownFormField) {
    item.dropDownItems.removeAt(1);
    item.selectedIndex = 0;
  }
}
```

## Text form field

`paragraph.appendTextFormField()` or `paragraph.appendTextFormField(name, defaultText)`:

```ts
import { WordDocument, TextFormFieldType } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const section = document.lastSection;

let paragraph = section.body.appendParagraph();
paragraph.appendText('Name\t').characterFormat.bold = true;

let textField = paragraph.appendTextFormField();
textField.type = TextFormFieldType.RegularText;
textField.characterFormat.fontName = 'Calibri';
textField.calculateOnExit = true;

// Date form field
paragraph = section.body.appendParagraph();
paragraph.appendText('Date of Birth\t').characterFormat.bold = true;
textField = paragraph.appendTextFormField('Date field', new Date().toLocaleDateString('en-US'));
textField.stringFormat = 'MM/DD/YY';
textField.type = TextFormFieldType.DateText;
textField.calculateOnExit = true;
```

Modify text form fields found through the section body:

```ts
import { TextFormField, TextFormFieldType } from '@syncfusion/ej2-docx';

for (const section of document.sections) {
  for (const formField of section.body.formFields) {
    switch (formField.formFieldType) {
      case 'textInput': {
        const textField = formField as TextFormField;
        if (textField.type === TextFormFieldType.DateText) {
          textField.type = TextFormFieldType.RegularText;
          textField.stringFormat = '';
          textField.defaultText = 'Default text';
          textField.text = 'Default text';
          textField.calculateOnExit = false;
        }
        break;
      }
    }
  }
}
```

## Find form fields in a section

`section.body.formFields` enumerates the form fields; `formField.formFieldType` is a string (`'textInput'` for text fields in the documentation sample). To lock a document so only form fields can be edited, use `document.protect(ProtectionType.AllowOnlyFormFields, 'password')` ([encryption-and-protection.md](encryption-and-protection.md)).
