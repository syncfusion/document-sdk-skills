# OLE objects

Object Linking and Embedding embeds content from another application (Excel worksheet, Word document, PDF) in a Word document. An embedded object is an `OleObject`. You can add, extract, and remove them.

## Table of contents

- [Add an OLE object](#add-an-ole-object)
- [Extract OLE objects](#extract-ole-objects)
- [Remove OLE objects](#remove-ole-objects)

## Add an OLE object

`paragraph.appendOleObject(bytes, picture, OleObjectType)` — `picture` is the image that represents the object in the document.

```ts
import { WordDocument, Picture, OleObjectType } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const paragraph = document.lastSection.body.appendParagraph();

const excelBytes = new Uint8Array(await (await fetch('Book.xlsx')).arrayBuffer());
const imageBytes = new Uint8Array(await (await fetch('Image.png')).arrayBuffer());

const picture = new Picture(document);
picture.loadImage(imageBytes);
picture.width = 80;
picture.height = 80;

const oleObject = paragraph.appendOleObject(excelBytes, picture, OleObjectType.ExcelWorksheet);
await document.save('Output.docx');
```

## Extract OLE objects

`nativeData` holds the embedded bytes; `objectType` (a string) and `oleStorageName` identify the type and storage.

```ts
import { WordDocument, OleObject } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
for (const section of document.sections) {
  for (const paragraph of section.body.paragraphs) {
    for (const entity of paragraph.items) {
      if (entity instanceof OleObject) {
        const oleType = entity.objectType;
        const storageName = entity.oleStorageName;
        const nativeData = entity.nativeData;       // Uint8Array
        if (oleType.includes('Excel Worksheet') || oleType.startsWith('Excel.Sheet.12')) {
          // write nativeData as Workbook<storageName>.xlsx
        } else if (oleType.includes('Word.Document.12')) {
          // .docx
        } else if (oleType.includes('Acrobat Document') || oleType.startsWith('AcroExch.Document.DC')) {
          // .pdf
        }
      }
    }
  }
}
```

The documentation maps these type strings: Excel (`Excel 2003 Worksheet`, `Excel.Sheet.8` → `.xls`; `Excel Worksheet`, `Excel.Sheet.12` → `.xlsx`), Word (`Word.Document` → `.doc`, `Word.Document.12` → `.docx`), PDF (`Acrobat Document`, `Acrobat.Document.DC`, `AcroExch.Document.7`, `AcroExch.Document.11`, `AcroExch.Document.DC`). In the browser, download the bytes via a `Blob` and an anchor; in Node.js use `fs.writeFileSync`.

## Remove OLE objects

An OLE object is followed by the items of its field. Remove the `OleObject` and every item after it up to and including the end `FieldMark`.

```ts
import { WordDocument, OleObject, FieldMark, FieldMarkType } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
let isFieldStart = false;
for (const section of document.sections) {
  for (const paragraph of section.body.paragraphs) {
    for (let i = 0; i < paragraph.items.count; i++) {
      const entity = paragraph.items[i];
      if (entity instanceof OleObject) {
        paragraph.items.remove(entity);
        isFieldStart = true;
        i--;
      } else if (isFieldStart && entity instanceof FieldMark && entity.fieldMarkType === FieldMarkType.End) {
        paragraph.items.remove(entity);
        isFieldStart = false;
        i--;
      } else if (isFieldStart) {
        paragraph.items.remove(entity);
        i--;
      }
    }
  }
}
await document.save('RemoveOLEObjects.docx');
```
