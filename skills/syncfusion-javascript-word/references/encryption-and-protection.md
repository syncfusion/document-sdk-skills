# Encryption and protection

Password-encrypt a document, open or decrypt an encrypted one, restrict editing, and define editable ranges.

Never hard-code real passwords in code you deliver; read them from configuration or user input. The values below are placeholders.

## Table of contents

- [Encrypt](#encrypt)
- [Open an encrypted document](#open-an-encrypted-document)
- [Remove encryption](#remove-encryption)
- [Protect from editing](#protect-from-editing)
- [Editable ranges](#editable-ranges)

## Encrypt

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
document.encryptDocument(password);
await document.save('Output.docx');
```

## Open an encrypted document

The second argument of `open` is the password.

```ts
const document = WordDocument.open(data, password);
```

## Remove encryption

```ts
const document = WordDocument.open(data, password);
document.removeEncryption();
await document.save('Output.docx');
```

## Protect from editing

`document.protect(ProtectionType, password)` — documented values: `ProtectionType.AllowOnlyFormFields` (only form fields editable, see [form-fields.md](form-fields.md)) and `ProtectionType.AllowOnlyReading` (read-only except editable ranges).

```ts
import { WordDocument, ProtectionType } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
document.protect(ProtectionType.AllowOnlyFormFields, password);
await document.save('Result.docx');
```

## Editable ranges

An editable range starts with `EditableRangeStart` and ends with `EditableRangeEnd`; it marks a region users can edit in a protected document.

```ts
import { WordDocument, ProtectionType, EditorType } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const paragraph = document.lastParagraph;
paragraph.appendText('Read-only text. ');

const editableRangeStart = paragraph.appendEditableRangeStart();
paragraph.appendText('Editable text.');
paragraph.appendEditableRangeEnd(editableRangeStart);

const editableRangeId: string = editableRangeStart.id;          // retrieve the id
document.protect(ProtectionType.AllowOnlyReading, password);
await document.save('EditableRange.docx');
```

Find and remove:

```ts
const editableRange = document.editableRanges.findById('0')!;
document.editableRanges.remove(editableRange);   // by instance
document.editableRanges.removeAt(1);             // by index
```

Permissions on the start item:

```ts
editableRangeStart.editorGroup = EditorType.Everyone;     // group permission
editableRangeStart.singleUser = 'user@domain.com';        // single user
```

Editable range inside a table (single column):

```ts
import { Table, Paragraph, EditableRangeStart, EditorType, ProtectionType } from '@syncfusion/ej2-docx';

const table = document.sections[0].tables[0] as Table;
let paragraph = table.rows[2].cells[2].items[0] as Paragraph;
const start = new EditableRangeStart(document);
paragraph.items.insert(0, start);
start.editorGroup = EditorType.Everyone;
start.firstColumn = 1;
start.lastColumn = 1;

paragraph = table.rows[5].cells[2].items[0] as Paragraph;
paragraph.appendEditableRangeEnd();
document.protect(ProtectionType.AllowOnlyReading, password);
```
