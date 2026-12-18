# Mail merge

Mail merge fills a template that contains merge fields (`FieldType.MergeField`) with data. All members live on `document.mailMerge`. Execution methods: `execute` (simple), `executeGroup` (repeating group), `executeNestedGroup` (hierarchical data).

## Table of contents

- [Create a template](#create-a-template)
- [Simple merge](#simple-merge)
- [Group merge](#group-merge)
- [Nested group merge](#nested-group-merge)
- [Options](#options)
- [Events](#events)
- [Not documented](#not-documented)

## Create a template

```ts
import { WordDocument, FieldType } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
document.lastSection.pageSetup.margins.all = 72;
document.lastParagraph.appendText('EmployeeId: ');
document.lastParagraph.appendField('EmployeeId', FieldType.MergeField);
document.lastParagraph.appendText('\nName: ');
document.lastParagraph.appendField('Name', FieldType.MergeField);
await document.save('Template.docx');
```

## Simple merge

Arrays of names and values:

```ts
const document = WordDocument.open(data);
const fieldNames: string[] = ['EmployeeId', 'Name', 'Phone', 'City'];
const fieldValues: string[] = ['1001', 'Peter', '+122-2222222', 'London'];
document.mailMerge.execute(fieldNames, fieldValues);
await document.save('Result.docx');
```

A collection of objects (property names match merge-field names):

```ts
class Recipient {
  constructor(public FirstName: string, public LastName: string, public City: string) {}
}
document.mailMerge.execute([new Recipient('Nancy', 'Davolio', 'Seattle'), new Recipient('Andrew', 'Fuller', 'Tacoma')]);
```

## Group merge

`MailMergeDataTable(groupName, records)` + `executeGroup`:

```ts
import { WordDocument, MailMergeDataTable } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const dataTable = new MailMergeDataTable('Employees', employeeList);   // employeeList: object[]
document.mailMerge.executeGroup(dataTable);
await document.save('Result.docx');
```

Image merge fields in a group are supplied through the `mergeImageField` event ([Events](#events)).

## Nested group merge

The data table holds objects whose properties are arrays of child objects (`Organizations` → `Departments` → `Employees`):

```ts
const dataTable = new MailMergeDataTable('Organizations', organizationList);
document.mailMerge.executeNestedGroup(dataTable);
```

## Options

| Option | Usage |
|---|---|
| Field mapping | `document.mailMerge.mappedFields.add('NameInDocument', 'NameInDataSource')` before `execute` |
| Merge field names | `document.mailMerge.getMergeFieldNames()` (all) / `getMergeFieldNames(groupName)` |
| Group names | `document.mailMerge.getMergeGroupNames()` |
| Remove empty paragraphs | `document.mailMerge.removeEmptyParagraphs = true` |
| Keep unmerged fields | `document.mailMerge.clearFields = false` |
| Remove empty groups (nested) | `document.mailMerge.removeEmptyGroup = true` |
| One table row per record | `document.mailMerge.insertAsNewRow = true` |
| Each group record on a new page | `document.mailMerge.startAtNewPage = true` |

```ts
document.mailMerge.mappedFields.add('Employee_Id_InDocument', 'Employee_Id_InDataSource');
document.mailMerge.execute(['Employee_Id_InDataSource'], ['101']);

const groupNames = document.mailMerge.getMergeGroupNames();
const fieldsInGroup = document.mailMerge.getMergeFieldNames(groupNames[1]);
```

List numbering restarts for each record automatically when the template group contains a numbered list (documented "Restart numbering" sample uses plain `executeGroup`).

## Events

Assign handlers before executing:

```ts
// Per merge field: alternate colour by row
document.mailMerge.mergeField = (sender, args) => {
  if (args.rowIndex % 2 === 0) {
    args.characterFormat.textColor = Color.Yellow;   // import Color
  }
};

// Image merge fields: supply bytes and resize
document.mailMerge.mergeImageField = (sender, args) => {
  if (args.fieldName === 'Logo') {
    args.imageStream = logoBytes;           // Uint8Array, e.g. fs.readFileSync(args.fieldValue)
    args.picture.height = 50;
    args.picture.width = 150;
  }
};
document.mailMerge.execute(['Logo'], ['Logo.png']);

// Unmerged field (use with clearFields = false)
document.mailMerge.clearFields = false;
document.mailMerge.beforeClearField = (sender, args) => {
  if (args.hasMappedFieldInDataSource) {
    if (args.fieldValue === null || args.fieldValue === undefined) {
      args.fieldValue = `Error! ${args.fieldName} of group ${args.groupName} is null.`;
    } else {
      args.clearField = true;
    }
  } else {
    args.fieldValue = `Error! ${args.fieldName} not found in the data source.`;
  }
};

// Unmerged group (nested merge)
document.mailMerge.beforeClearGroupField = (sender, args) => {
  if (!args.hasMappedGroupInDataSource) {
    const parts = args.groupName.split(':');
    if (parts[parts.length - 1] === 'Orders') {
      args.alternateValues = getOrders();
    } else {
      args.clearGroup = true;
    }
  }
};
```

`args` members shown in the documentation: `mergeField` — `rowIndex`, `characterFormat`; `mergeImageField` — `fieldName`, `fieldValue`, `imageStream`, `picture`; `beforeClearField` — `hasMappedFieldInDataSource`, `fieldValue`, `fieldName`, `groupName`, `clearField`; `beforeClearGroupField` — `hasMappedGroupInDataSource`, `groupName`, `alternateValues`, `clearGroup`.

## Not documented

The JavaScript documentation does not show how group start/end merge fields are authored in a template (the group-template field naming); create group templates in Word, or inspect the template with `getMergeGroupNames()` / `getMergeFieldNames(group)`, rather than inventing a naming convention.
