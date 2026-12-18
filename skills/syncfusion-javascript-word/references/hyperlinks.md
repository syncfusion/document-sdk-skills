# Hyperlinks

A hyperlink has an address and display content. Supported types: web, email, file, and bookmark.

## Table of contents

- [Append a hyperlink](#append-a-hyperlink)
- [Web hyperlink](#web-hyperlink)
- [Email hyperlink](#email-hyperlink)
- [File hyperlink](#file-hyperlink)
- [Bookmark hyperlink](#bookmark-hyperlink)
- [Read or modify an existing hyperlink](#read-or-modify-an-existing-hyperlink)

## Append a hyperlink

`paragraph.appendHyperlink(address, displayText, HyperlinkType)`

| Type | Address argument |
|---|---|
| `HyperlinkType.WebLink` | URL (`'http://www.syncfusion.com'`) |
| `HyperlinkType.EmailLink` | `'mailto:sales@syncfusion.com'` |
| `HyperlinkType.FileLink` | file name/path (`'Template.docx'`) |
| `HyperlinkType.Bookmark` | bookmark name (`'Introduction'`) |

## Web hyperlink

```ts
import { WordDocument, HyperlinkType } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const section = document.sections[0];
section.body.paragraphs[0].appendText('Web hyperlink:  ');

const paragraph = section.body.appendParagraph();
paragraph.appendHyperlink('http://www.syncfusion.com', 'Syncfusion', HyperlinkType.WebLink);
```

## Email hyperlink

```ts
paragraph.appendHyperlink('mailto:sales@syncfusion.com', 'Sales', HyperlinkType.EmailLink);
```

## File hyperlink

```ts
paragraph.appendHyperlink('Template.docx', 'File', HyperlinkType.FileLink);
```

## Bookmark hyperlink

Create the bookmark first (see [bookmarks.md](bookmarks.md)), then link to it by name:

```ts
const paragraph = section.body.paragraphs[0];
const bookmarkStart = paragraph.appendBookmarkStart('Introduction');
paragraph.appendText('Hyperlink');
paragraph.appendBookmarkEnd(bookmarkStart);

const linkParagraph = section.body.appendParagraph();
linkParagraph.appendHyperlink('Introduction', 'Bookmark', HyperlinkType.Bookmark);
```

## Read or modify an existing hyperlink

A hyperlink in a paragraph is a `Field`; wrap it with the `Hyperlink` facade to read `type`, `textToDisplay`, and `uri`.

```ts
import { Field, Hyperlink, HyperlinkType } from '@syncfusion/ej2-docx';

for (const child of paragraph.items) {
  if (child instanceof Field) {
    const link = new Hyperlink(child);
    if (link.type === HyperlinkType.WebLink && link.textToDisplay === 'HTML') {
      link.uri = 'http://www.google.com';
    }
  }
}
```

See [iterating-and-properties.md](iterating-and-properties.md) to find hyperlinks across the whole document.
