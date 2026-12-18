# Track changes

Track changes records the author, date, and type of each insertion, deletion, or modification. Revisions are in `document.revisions`.

## Table of contents

- [Enable track changes](#enable-track-changes)
- [Accept or reject all](#accept-or-reject-all)
- [Accept or reject by reviewer](#accept-or-reject-by-reviewer)
- [Revision information](#revision-information)

## Enable track changes

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const paragraph = document.sections[0].body.appendParagraph();
paragraph.appendText('This sample illustrates how to track the changes made to the word document.');

document.trackChanges = true;
await document.save('Result.docx');
```

## Accept or reject all

Guard with `document.hasChanges`.

```ts
const document = WordDocument.open(data);
if (document.hasChanges) {
  document.revisions.acceptAll();      // or document.revisions.rejectAll();
}
await document.save('Result.docx');
```

## Accept or reject by reviewer

Iterate backward; accepting or rejecting a revision can also process related revisions, so the documented loop resets the index when the count shrinks.

```ts
const document = WordDocument.open(data);
for (let i: number = document.revisions.count - 1; i >= 0; i--) {
  const revision = document.revisions[i];
  if (revision.author === 'Nancy Davolio') {
    revision.accept();                 // or revision.reject();
  }
  if (i > document.revisions.count - 1) {
    i = document.revisions.count;
  }
}
await document.save('Result.docx');
```

## Revision information

```ts
const revision = document.revisions[0];
const author = revision.author;
const date = revision.date;
const revisionType = revision.revisionType;
```
