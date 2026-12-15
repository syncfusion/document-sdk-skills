# Actions in PDF Documents

## Table of Contents

- [Overview](#overview)
- [Supported Action Types](#supported-action-types)
- [Supported Targets and Events](#supported-targets-and-events)
- [Document Actions](#document-actions)
    - [Updating Actions in an Existing Document](#updating-actions-in-an-existing-document)
- [Action Types](#action-types)
    - [Navigation Actions](#navigation-actions)
    - [Form, Media, and Layer Actions](#form-media-and-layer-actions)
    - [Annotation Actions](#annotation-actions)
- [Page, Form Field, Annotation, and Bookmark Actions](#page-form-field-annotation-and-bookmark-actions)
- [Best Practices](#best-practices)
- [Common Gotchas](#common-gotchas)
- [Related References](#related-references)

## Overview

PDF actions run automated operations in response to user interactions and document events. The Syncfusion JavaScript PDF library can create, read, modify, and chain actions for documents, pages, annotations, bookmarks, and form fields. Every action class derives from the base `PdfAction` class and conforms to ISO 32000-1.

## Supported Action Types

| Action type | Class | Description |
|---|---|---|
| JavaScript | `PdfJavaScriptAction` | Executes a client-side JavaScript script in the PDF viewer. |
| GoTo | `PdfGoToAction` | Navigates to a destination or page in the current document. |
| Remote GoTo | `PdfRemoteGoToAction` | Navigates to a destination in an external PDF file. |
| Embedded GoTo | `PdfEmbeddedGoToAction` | Navigates to a destination in an embedded file or a parent/child document. |
| GoTo DPart | `PdfGoToDocumentPartAction` | Navigates to a document part (DPart) destination. |
| GoTo 3D view | `PdfGoTo3DViewAction` | Activates a specified view in a 3D annotation. |
| Named | `PdfNamedAction` | Runs a predefined viewer command: `FirstPage`, `LastPage`, `NextPage`, or `PrevPage`. |
| URI | `PdfUriAction` | Opens a web URL or external hyperlink. |
| Launch | `PdfLaunchAction` | Launches an external application or opens an external file. |
| Submit form | `PdfSubmitFormAction` | Submits interactive form data to a URL. |
| Reset form | `PdfResetFormAction` | Resets form fields to their default values. |
| Import data | `PdfImportDataAction` | Imports form-field data from an external data file. |
| Sound | `PdfSoundAction` | Plays an audio clip or sound stream. |
| Rich-media execute | `PdfRichMediaExecuteAction` | Runs a rich-media command on a rich-media annotation. |
| Set OCG state | `PdfSetOCGStateAction` | Sets optional content groups (layers) to On, Off, or Toggle. |
| Hide | `PdfHideAction` | Shows or hides form fields or annotations. |

Multiple actions can be chained to run in sequence with the `next` property.

## Supported Targets and Events

| Target | Property | Events |
|---|---|---|
| Document | `PdfDocument.actions` | `afterOpen`, `beforeClose`, `beforePrint`, `afterPrint`, `beforeSave`, `afterSave` |
| Page | `PdfPage.actions` | `open`, `close` |
| Form field | `PdfField.actions` | `mouseEnter`, `mouseLeave`, `mouseDown`, `mouseUp`, `gotFocus`, `lostFocus`, `keyPressed`, `format`, `validate`, `calculate` |
| Annotation | `PdfAnnotation.actions` | `mouseEnter`, `mouseLeave`, `mouseDown`, `mouseUp`, `gotFocus`, `lostFocus` |
| Bookmark | `PdfBookmark.action` | A single action performed when the bookmark is selected |

## Document Actions

```typescript
import { PdfActionDestination, PdfDocument, PdfJavaScriptAction, PdfNamedAction } from '@syncfusion/ej2-pdf';

const document: PdfDocument = new PdfDocument();
document.addPage();
document.addPage();
// Jump to the last page when the document opens
document.actions.afterOpen = new PdfNamedAction(PdfActionDestination.LastPage);
// Show an alert before the document closes
document.actions.beforeClose = new PdfJavaScriptAction('app.alert("The document is closing");');
document.save('output.pdf');
document.destroy();
```

### Updating Actions in an Existing Document

Read an event property to inspect the current action, or assign a new action to replace it.

```typescript
import { PdfActionDestination, PdfDocument, PdfNamedAction } from '@syncfusion/ej2-pdf';

const document: PdfDocument = new PdfDocument(data);
// Add or update the existing after-open action
document.actions.afterOpen = new PdfNamedAction(PdfActionDestination.FirstPage);
document.save('output.pdf');
document.destroy();
```

## Action Types

Assign an action to an event of a target, such as a button field's `actions.mouseUp`. The snippets below show only the action creation; `button` is a `PdfButtonField` created with `new PdfButtonField(page, 'name', bounds)` and added with `document.form.add(button)`.

### Navigation Actions

```typescript
import { PdfActionDestination, PdfDestination, PdfDestinationMode, PdfJavaScriptAction, PdfGoToAction, PdfRemoteGoToAction, PdfRemoteDestination, PdfEmbeddedGoToAction, PdfFileSpecification, PdfTargetDictionary, PdfTargetRelation, PdfGoToDocumentPartAction, PdfNamedAction, PdfUriAction, PdfLaunchAction, PdfWindowsLaunchParameters } from '@syncfusion/ej2-pdf';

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

// Named: FirstPage, LastPage, NextPage, PrevPage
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

For PDF JavaScript examples, see the Adobe JavaScript Developer Guide.

### Form, Media, and Layer Actions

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

### Annotation Actions

Actions that act on existing annotations are typically assigned to a page event of a loaded document.

```typescript
import { PdfDocument, PdfPage, Pdf3DAnnotation, PdfGoTo3DViewAction, PdfRichMediaAnnotation, PdfRichMediaCommand, PdfRichMediaExecuteAction } from '@syncfusion/ej2-pdf';

const document: PdfDocument = new PdfDocument(data);
const page: PdfPage = document.getPage(0);

// GoTo 3D view: activate the first view of a 3D annotation
page.actions.open = new PdfGoTo3DViewAction(page.annotations.at(0) as Pdf3DAnnotation, 0);

// Rich-media execute: run a command on a rich-media annotation
const media: PdfRichMediaAnnotation = page.annotations.at(0) as PdfRichMediaAnnotation;
page.actions.open = new PdfRichMediaExecuteAction(media, new PdfRichMediaCommand('play'));
```

## Page, Form Field, Annotation, and Bookmark Actions

```typescript
import { PdfActionDestination, PdfDocument, PdfJavaScriptAction, PdfNamedAction, PdfPage, PdfRectangleAnnotation, PdfTextBoxField, PdfUriAction } from '@syncfusion/ej2-pdf';

const document: PdfDocument = new PdfDocument();
const page: PdfPage = document.addPage();
document.addPage();

// Page: open and close events (also works on an existing document)
page.actions.open = new PdfJavaScriptAction('app.alert("Page opened");');

// Form field: mouse, focus, key, format, validate, and calculate events
const textBox: PdfTextBoxField = new PdfTextBoxField(page, 'Name', { x: 20, y: 100, width: 150, height: 24 });
textBox.actions.gotFocus = new PdfJavaScriptAction('app.alert("Field focused");');
document.form.add(textBox);

// Annotation: mouseEnter, mouseLeave, mouseDown, mouseUp, gotFocus, lostFocus
const annotation: PdfRectangleAnnotation = new PdfRectangleAnnotation({ x: 20, y: 20, width: 150, height: 60 });
annotation.actions.mouseEnter = new PdfJavaScriptAction('app.alert("Pointer entered");');
annotation.actions.mouseUp = new PdfUriAction('https://www.syncfusion.com');
page.annotations.add(annotation);

// Bookmark: action performed when the bookmark is selected
document.bookmarks.add('Go to Last Page').action = new PdfNamedAction(PdfActionDestination.LastPage);

document.save('output.pdf');
document.destroy();
```

## Best Practices

1. **Pick the right target**: Use document events for open, close, print, and save behavior; use field or annotation events for user interaction
2. **Keep scripts short**: `PdfJavaScriptAction` runs in the viewer, so test it in the viewers your users use
3. **Chain with `next`**: Run several actions in sequence instead of one long script
4. **Name fields consistently**: Hide, submit, and reset actions refer to fields by name or by field object

## Common Gotchas

1. **Viewer support**: JavaScript, launch, sound, and rich-media actions depend on the PDF viewer; some viewers disable them
2. **Zero-based pages**: Destinations use 0-based page indexing
3. **Hide action names**: `fieldName` must match the field's name exactly
4. **Launch paths**: `PdfWindowsLaunchParameters` applies to Windows viewers only
5. **Existing annotations**: 3D and rich-media actions need the annotation instance from a loaded page

## Related References

- [Hyperlinks](./hyperlinks.md) - Web, document, and file links
- [Form Fields](./form-fields.md) - Fields that trigger actions
- [Annotations](./annotations.md) - Annotations that expose actions
- [Bookmarks](./bookmarks.md) - Bookmark navigation
- [Layers](./layers.md) - Layers controlled by Set OCG state actions
