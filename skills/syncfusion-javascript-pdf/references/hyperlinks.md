# Hyperlinks in PDF Documents

## Table of Contents

- [Overview](#overview)
- [Web Navigation](#web-navigation)
    - [Creating Web Links](#creating-web-links)
- [Internal Navigation](#internal-navigation)
    - [Document Links](#document-links)
- [External File Links](#external-file-links)
    - [File Link Annotation](#file-link-annotation)
- [Modifying Hyperlinks](#modifying-hyperlinks)
    - [Updating URLs](#updating-urls)
- [Removing Hyperlinks](#removing-hyperlinks)
- [Link Appearance](#link-appearance)
    - [Color Customization](#color-customization)
- [Actions](#actions)
    - [Action Types](#action-types)
    - [Actions on Pages, Annotations, and Bookmarks](#actions-on-pages-annotations-and-bookmarks)
- [Best Practices](#best-practices)
- [Common Gotchas](#common-gotchas)
- [Related References](#related-references)

## Overview

Hyperlinks in PDF documents enable navigation to web pages, document locations, and external files. The Syncfusion JavaScript PDF library supports creating, modifying, and removing web links, document links, and file links with customizable appearance.

## Web Navigation

### Creating Web Links

Add clickable links to URLs:

```typescript
import { PdfDocument, PdfPage, PdfStringFormat, PdfStandardFont, PdfFontFamily, PdfTextWebLinkAnnotation, PdfFontStyle, Size } from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument();
let page: PdfPage = document.addPage();
let font: PdfStandardFont = document.embedFont(PdfFontFamily.helvetica, 36, PdfFontStyle.regular);
let size: Size = font.measureString('Syncfusion');
let annotation: PdfTextWebLinkAnnotation = new PdfTextWebLinkAnnotation(
    { x: 50, y: 40, width: size.width, height: size.height }, 
    { r: 0, g: 0, b: 0}, 
    { r: 165, g: 42, b: 42 }, 
    1
);
annotation.url = 'http://www.syncfusion.com';
page.annotations.add(annotation);
document.save('Output.pdf');
document.destroy();
```

## Internal Navigation

### Document Links

Navigate within the same PDF:

```typescript
import { PdfDocument, PdfPage, PdfDocumentLinkAnnotation, PdfDestination, PdfDestinationMode, Size } from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument();
let page: PdfPage = document.addPage();
let font: PdfStandardFont = document.embedFont(PdfFontFamily.helvetica, 10, PdfFontStyle.regular);
let size: Size = font.measureString('Syncfusion');
let destination: PdfDestination = new PdfDestination(
    page,
    { x: 20, y: 20, width: 100, height: 50 },
    { zoom: 20, mode: PdfDestinationMode.fitToPage }
);
let annotation: PdfDocumentLinkAnnotation = new PdfDocumentLinkAnnotation(
    { x: 50, y: 40, width: size.width, height: size.height },
    destination,
    { color: { r: 0, g: 0, b: 0 }, innerColor: { r: 165, g: 42, b: 42 }, opacity: 1 }
);
page.annotations.add(annotation);
document.save('Output.pdf');
document.destroy();
```

## External File Links

### File Link Annotation

Link to external files:

```typescript
import { PdfDocument, PdfPage, PdfFileLinkAnnotation } from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument();
let page: PdfPage = document.addPage();
let annotation: PdfFileLinkAnnotation = new PdfFileLinkAnnotation(
    { x: 10, y: 40, width: 30, height: 30 }, 
    'image.png'
);
page.annotations.add(annotation);
document.save('Output.pdf');
document.destroy();
```

## Modifying Hyperlinks

### Updating URLs

Change existing hyperlinks:

```typescript
import { PdfDocument, PdfPage, PdfTextWebLinkAnnotation } from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument(data);
let page: PdfPage = document.getPage(0);
let annotation: PdfAnnotation = page.annotations.at(0);
if (annotation instanceof PdfTextWebLinkAnnotation) {
    annotation.url = 'https://www.google.co.in/';
}
document.save('Output.pdf');
document.destroy();
```

## Removing Hyperlinks

### Delete Operations

Remove hyperlinks from documents:

```typescript
import { PdfDocument, PdfPage, PdfTextWebLinkAnnotation } from '@syncfusion/ej2-pdf';

let document: PdfDocument = new PdfDocument(data);
let page: PdfPage = document.getPage(0);
let annotation: PdfTextWebLinkAnnotation = page.annotations.at(0) as PdfTextWebLinkAnnotation;
page.annotations.remove(annotation);
page.annotations.removeAt(1);
document.save('output.pdf');
document.destroy();
```

## Link Appearance

### Color Customization

Customize link colors:

```typescript
let annotation: PdfTextWebLinkAnnotation = new PdfTextWebLinkAnnotation(
    bounds,
    { r: 0, g: 0, b: 255},      // Text color (blue)
    { r: 255, g: 0, b: 0 },     // Hover color (red)
    1                            // Border width
);
```

## Actions

See [Actions](./actions.md) for the full reference. Summary:

Actions derive from `PdfAction` and can be chained with the `next` property. Supported types: `PdfJavaScriptAction`, `PdfGoToAction`, `PdfRemoteGoToAction`, `PdfEmbeddedGoToAction`, `PdfGoToDocumentPartAction`, `PdfGoTo3DViewAction`, `PdfNamedAction`, `PdfUriAction`, `PdfLaunchAction`, `PdfSubmitFormAction`, `PdfResetFormAction`, `PdfImportDataAction`, `PdfSoundAction`, `PdfRichMediaExecuteAction`, `PdfSetOCGStateAction`, and `PdfHideAction`.

Targets and events:
- Document (`document.actions`): `afterOpen`, `beforeClose`, `beforePrint`, `afterPrint`, `beforeSave`, `afterSave`
- Page (`page.actions`): `open`, `close`
- Form field (`field.actions`): `mouseEnter`, `mouseLeave`, `mouseDown`, `mouseUp`, `gotFocus`, `lostFocus`, `keyPressed`, `format`, `validate`, `calculate`
- Annotations and bookmarks expose an action property

```typescript
import { PdfActionDestination, PdfDocument, PdfJavaScriptAction, PdfNamedAction } from '@syncfusion/ej2-pdf';

const document: PdfDocument = new PdfDocument();
document.addPage();
document.addPage();
document.actions.afterOpen = new PdfNamedAction(PdfActionDestination.LastPage);
document.actions.beforeClose = new PdfJavaScriptAction('app.alert("The document is closing");');
document.save('output.pdf');
document.destroy();
```

Document-level events: `afterOpen`, `beforeClose`, `beforePrint`, `afterPrint`, `beforeSave`, `afterSave`. In a loaded PDF, read an event property to inspect the current action, or assign a new action to replace it:

```typescript
import { PdfActionDestination, PdfDocument, PdfNamedAction } from '@syncfusion/ej2-pdf';

const document: PdfDocument = new PdfDocument(data);
// Add or update the existing after-open action
document.actions.afterOpen = new PdfNamedAction(PdfActionDestination.FirstPage);
document.save('output.pdf');
document.destroy();
```

### Action Types

Assign an action to an event of a target, for example a button field's `actions.mouseUp`. Each snippet shows only the action creation; `button` is a `PdfButtonField` added to `document.form`.

```typescript
import { PdfActionDestination, PdfDestination, PdfDestinationMode, PdfDocument, PdfPage, PdfJavaScriptAction, PdfGoToAction, PdfRemoteGoToAction, PdfRemoteDestination, PdfEmbeddedGoToAction, PdfFileSpecification, PdfTargetDictionary, PdfTargetRelation, PdfGoToDocumentPartAction, PdfNamedAction, PdfUriAction, PdfLaunchAction, PdfWindowsLaunchParameters } from '@syncfusion/ej2-pdf';

// JavaScript
button.actions.mouseUp = new PdfJavaScriptAction('app.alert("Button clicked");');

// GoTo: page, location, and zoom in the current document
const destination: PdfDestination = new PdfDestination(page2, { x: 0, y: 100 }, { zoom: 1.5, mode: PdfDestinationMode.location });
button.actions.mouseUp = new PdfGoToAction(destination);

// Remote GoTo: destination in another PDF
const remote: PdfRemoteDestination = new PdfRemoteDestination();
remote.pageNumber = 1;
remote.mode = PdfDestinationMode.fitToPage;
const remoteAction: PdfRemoteGoToAction = new PdfRemoteGoToAction('target.pdf', remote);
remoteAction.isNewWindow = true;
button.actions.mouseUp = remoteAction;

// Embedded GoTo: destination in an embedded or child document
const fileSpec: PdfFileSpecification = new PdfFileSpecification('embedded.pdf');
const target: PdfTargetDictionary = new PdfTargetDictionary(PdfTargetRelation.Child, 'embedded.pdf');
button.actions.mouseUp = new PdfEmbeddedGoToAction(remote, fileSpec, target);

// GoTo DPart: document part destination
button.actions.mouseUp = new PdfGoToDocumentPartAction(new PdfDestination(page));

// Named: viewer navigation command (FirstPage, LastPage, NextPage, PrevPage)
button.actions.mouseUp = new PdfNamedAction(PdfActionDestination.LastPage);

// URI
button.actions.mouseUp = new PdfUriAction('https://www.syncfusion.com');

// Launch an external file or application
const launchFile: PdfFileSpecification = new PdfFileSpecification('sample.txt');
const winParams: PdfWindowsLaunchParameters = new PdfWindowsLaunchParameters();
winParams.fileName = 'notepad.exe';
winParams.operation = 'open';
winParams.directory = 'C:\\';
button.actions.mouseUp = new PdfLaunchAction(launchFile, winParams);
```

Form, media, and layer actions:

```typescript
import { HttpMethod, PdfSubmitFormAction, PdfSubmitDataFormat, PdfResetFormAction, PdfImportDataAction, PdfFileSpecification, PdfSound, PdfSoundAction, PdfSoundChannels, PdfSoundEncoding, PdfHideAction, PdfLayerState, PdfLayerStateOperation, PdfSetOCGStateAction } from '@syncfusion/ej2-pdf';

// Submit form: send the listed fields to an endpoint
const submit: PdfSubmitFormAction = new PdfSubmitFormAction('https://example.com/submit');
submit.httpMethod = HttpMethod.Post;
submit.dataFormat = PdfSubmitDataFormat.Html;
submit.fields = [textBox];
submitButton.actions.mouseUp = submit;

// Reset form: restore the listed fields to their defaults
const reset: PdfResetFormAction = new PdfResetFormAction();
reset.fields = [textBox];
resetButton.actions.mouseUp = reset;

// Import data from an external data file
importButton.actions.mouseUp = new PdfImportDataAction(new PdfFileSpecification('data.fdf'));

// Sound
const sound: PdfSound = new PdfSound(soundData); // Uint8Array
sound.rate = 8000;
sound.bits = 8;
sound.channels = PdfSoundChannels.Mono;
sound.encoding = PdfSoundEncoding.Raw;
const soundAction: PdfSoundAction = new PdfSoundAction(sound);
soundAction.volume = 1;
soundButton.actions.mouseUp = soundAction;

// Hide (true) or show (false) fields by name
hideButton.actions.mouseUp = new PdfHideAction(true, [{ fieldName: 'CustomerName' }]);

// Set OCG state: turn a layer off and toggle another
const states: PdfLayerState[] = [
  new PdfLayerState(PdfLayerStateOperation.Off, layerA),
  new PdfLayerState(PdfLayerStateOperation.Toggle, layerB)
];
layerButton.actions.mouseUp = new PdfSetOCGStateAction(states, false);
```

Actions that act on existing annotations are typically assigned to a page event of a loaded document:

```typescript
import { Pdf3DAnnotation, PdfGoTo3DViewAction, PdfRichMediaAnnotation, PdfRichMediaCommand, PdfRichMediaExecuteAction } from '@syncfusion/ej2-pdf';

// GoTo 3D view: activate the first view of a 3D annotation
const page: PdfPage = document.getPage(0);
page.actions.open = new PdfGoTo3DViewAction(page.annotations.at(0) as Pdf3DAnnotation, 0);

// Rich-media execute: run a command on a rich-media annotation
const media: PdfRichMediaAnnotation = page.annotations.at(0) as PdfRichMediaAnnotation;
page.actions.open = new PdfRichMediaExecuteAction(media, new PdfRichMediaCommand('play'));
```

### Actions on Pages, Annotations, and Bookmarks

```typescript
import { PdfJavaScriptAction, PdfNamedAction, PdfActionDestination, PdfRectangleAnnotation, PdfUriAction } from '@syncfusion/ej2-pdf';

// Page: open and close events (also works on an existing document)
document.getPage(0).actions.open = new PdfJavaScriptAction('app.alert("Page opened");');

// Annotation: mouseEnter, mouseLeave, mouseDown, mouseUp, gotFocus, lostFocus
const annotation: PdfRectangleAnnotation = new PdfRectangleAnnotation({ x: 20, y: 20, width: 150, height: 60 });
annotation.actions.mouseEnter = new PdfJavaScriptAction('app.alert("Pointer entered");');
annotation.actions.mouseUp = new PdfUriAction('https://www.syncfusion.com');
page.annotations.add(annotation);

// Bookmark: action performed when the bookmark is selected
document.bookmarks.add('Go to Last Page').action = new PdfNamedAction(PdfActionDestination.LastPage);
```

> **Note:** Use `PdfJavaScriptAction` for client-side scripts; see the Adobe JavaScript Developer Guide for the PDF JavaScript API. Chain actions with the `next` property.

## Best Practices

1. **Visibility**: Use contrasting colors for links
2. **Bounds**: Ensure clickable area covers entire link text
3. **Testing**: Verify links work in target PDF viewers
4. **URI Encoding**: Properly encode URLs with special characters
5. **Destinations**: Validate internal destinations exist
6. **Accessibility**: Include meaningful link text for screen readers

## Common Gotchas

1. **Coordinate System**: PDF uses bottom-left origin
2. **Bounds Accuracy**: Incorrect bounds lead to non-clickable areas
3. **URL Format**: Must include protocol (http://, https://)
4. **Page Index**: Internal links use 0-based page indexing
5. **Annotation Order**: Later annotations may overlay earlier ones
6. **Color Values**: RGB values range from 0-255

## Related References

- [Bookmarks](./bookmarks.md) - Document navigation
- [Annotations](./annotations.md) - Interactive elements
- [Form Fields](./form-fields.md) - Interactive fields
- [Actions](./actions.md) - Document, page, field, annotation, and bookmark actions
