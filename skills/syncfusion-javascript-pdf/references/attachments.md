# File Attachments in PDF Documents

## Table of Contents

- [Overview](#overview)
- [Adding an Attachment to a New Document](#adding-an-attachment-to-a-new-document)
- [Adding an Attachment to an Existing Document](#adding-an-attachment-to-an-existing-document)
- [Accessing and Extracting Attachments](#accessing-and-extracting-attachments)
- [Removing Attachments](#removing-attachments)
- [Opening an Attachment with a Button Action](#opening-an-attachment-with-a-button-action)
- [Best Practices](#best-practices)
- [Common Gotchas](#common-gotchas)
- [Related References](#related-references)

## Overview

A PDF document can embed files such as text documents, images, and other PDFs. The library supports these operations through the `PdfAttachment` class and the `attachments` collection of `PdfDocument`:

- Add an attachment to a new or an existing PDF document
- Read the attachment count, metadata, and raw byte data
- Extract an embedded file in the browser
- Remove one attachment or all attachments from a loaded document
- Add a button that opens an embedded attachment through a JavaScript action

## Adding an Attachment to a New Document

Create a `PdfAttachment` with the file data and the file name (in that order), and add it with `attachments.add`. The data can be a `Uint8Array` or a Base64-encoded string. The `options` argument is optional.

```typescript
import { PdfDocument, PdfAttachment, PdfAttachmentRelationship } from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument();
document.addPage();
// Create an attachment with the file data (Uint8Array) and the file name
let attachment: PdfAttachment = new PdfAttachment(attachmentData, 'input.txt', {
    mimeType: 'text/plain',
    description: 'Input text file',
    modificationDate: new Date(),
    relationship: PdfAttachmentRelationship.Data
});
// Add the attachment; returns its index
let index: number = document.attachments.add(attachment);
document.save('Output.pdf');
document.destroy();
```

## Adding an Attachment to an Existing Document

The approach is the same. Properties can also be set after construction.

```typescript
import { PdfDocument, PdfAttachment } from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument(pdfData);
let attachment: PdfAttachment = new PdfAttachment(attachmentData, 'input.txt');
attachment.mimeType = 'text/plain';
attachment.description = 'Input text file';
// Add at the end of the attachment collection
document.attachments.add(attachment);
document.save('Output.pdf');
document.destroy();
```

## Accessing and Extracting Attachments

Use `attachments.count` and `attachments.getItem(index)` to read attachments, then build a `Blob` from `data` to download the file in the browser.

```typescript
import { PdfDocument, PdfAttachment } from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument(pdfData);
let count: number = document.attachments.count;
for (let i: number = 0; i < count; i++) {
    let attachment: PdfAttachment = document.attachments.getItem(i);
    let fileName: string = attachment.fileName;
    let mimeType: string = attachment.mimeType || 'application/octet-stream';
    let bytes: Uint8Array = attachment.data;
    let blob: Blob = new Blob([bytes], { type: mimeType });
    let url: string = URL.createObjectURL(blob);
    let link: HTMLAnchorElement = window.document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    // Release the memory held by the Blob
    URL.revokeObjectURL(url);
}
document.destroy();
```

## Removing Attachments

Use `removeAt` for an index, `remove` for an object reference, and `clear` for all attachments.

```typescript
import { PdfDocument, PdfAttachment } from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument(pdfData);
if (document.attachments.count > 1) {
    let attachment: PdfAttachment = document.attachments.getItem(1);
    // Remove by object reference
    document.attachments.remove(attachment);
}
if (document.attachments.count > 0) {
    // Remove by index
    document.attachments.removeAt(0);
}
// Remove all remaining attachments
document.attachments.clear();
document.save('Output.pdf');
document.destroy();
```

## Opening an Attachment with a Button Action

Embed the file, then add a button whose `mouseUp` action is a `PdfJavaScriptAction` that calls the viewer's `exportDataObject` function. The name in the script must match the attachment file name exactly.

```typescript
import { PdfDocument, PdfPage, PdfAttachment, PdfButtonField, PdfJavaScriptAction } from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument();
let page: PdfPage = document.addPage();
let fileName: string = 'input.txt';
document.attachments.add(new PdfAttachment(attachmentData, fileName));
let action: PdfJavaScriptAction = new PdfJavaScriptAction(
    'this.exportDataObject({ cName: "' + fileName + '", nLaunch: 2 });'
);
let button: PdfButtonField = new PdfButtonField(page, 'OpenAttachment', { x: 20, y: 20, width: 140, height: 30 });
button.text = 'Open attachment';
button.actions.mouseUp = action;
document.form.add(button);
document.save('Output.pdf');
document.destroy();
```

## Best Practices

1. **Set `mimeType`**: Provide it so extracted files download with the right type
2. **Check the count first**: Guard `getItem` and `removeAt` with `attachments.count`
3. **Revoke object URLs**: Call `URL.revokeObjectURL` after the download starts
4. **Sanitize names**: Validate `fileName` before using it as a download name when the PDF is from an untrusted source

## Common Gotchas

1. **Zero-based indexes**: A negative, non-integer, or out-of-range index passed to `getItem` throws an error
2. **Argument order**: `PdfAttachment` takes the data first, then the file name
3. **Base64 strings**: String data must be Base64-encoded
4. **`data` is a copy**: Each read returns a new `Uint8Array`, so changing it does not change the attachment
5. **Removed attachments**: Removing by reference throws if the attachment is not in the document; a removed attachment's `data` and `index` can no longer be read
6. **Browser saves**: The browser decides where a downloaded file goes; the library does not write files to disk
7. **`document` name**: In browser code use `window.document` for the DOM, since `document` is the `PdfDocument` in the samples

## Related References

- [Annotations](./annotations.md) - File attachment annotations
- [Actions](./actions.md) - JavaScript actions on buttons
- [Form Fields](./form-fields.md) - Button fields
- [Browser and Node I/O](./browser-and-node-io.md) - Saving and downloading files
