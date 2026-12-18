# Bookmarks

A bookmark names a location or a selection in a document. It is a `Bookmark` instance made of a `BookmarkStart` and a `BookmarkEnd`. `BookmarksNavigator` moves a virtual cursor to a bookmark to read, insert, replace, or delete its content.

## Table of contents

- [Add a bookmark](#add-a-bookmark)
- [Get or remove a bookmark](#get-or-remove-a-bookmark)
- [Retrieve bookmark content](#retrieve-bookmark-content)
- [Retrieve content within a table](#retrieve-content-within-a-table)
- [Insert content into a bookmark](#insert-content-into-a-bookmark)
- [Delete bookmark content](#delete-bookmark-content)
- [Replace bookmark content](#replace-bookmark-content)
- [Bookmark end positioning](#bookmark-end-positioning)

## Add a bookmark

Two documented ways: create `BookmarkStart`/`BookmarkEnd` items, or use the paragraph helpers.

```ts
import { WordDocument, BookmarkStart, BookmarkEnd } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const paragraph = document.lastParagraph;

// Items
const bookmarkStart = new BookmarkStart('Northwind');
paragraph.items.add(bookmarkStart);
paragraph.appendText('The Northwind sample database is included with all versions of Access.');
const bookmarkEnd = new BookmarkEnd('Northwind');
paragraph.items.add(bookmarkEnd);

// Paragraph helpers
const second = document.sections[0].body.appendParagraph();
const start = second.appendBookmarkStart('Introduction');
second.appendText('Hyperlink');
second.appendBookmarkEnd(start);
```

## Get or remove a bookmark

```ts
import { WordDocument, Color } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const bookmark = document.bookmarks.findByName('Northwind');
if (bookmark) {
  // Change paragraph background color
  bookmark.bookmarkStart.ownerParagraph.paragraphFormat.backColor = Color.AliceBlue;
  // Remove the bookmark
  document.bookmarks.remove(bookmark);
}
```

## Retrieve bookmark content

`getBookmarkContent()` returns a `TextBodyPart`; `getContent()` returns a `WordDocumentPart`.

```ts
import { WordDocument, BookmarksNavigator } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const bookmarkNavigator = new BookmarksNavigator(document);
bookmarkNavigator.moveToBookmark('Northwind');

// As TextBodyPart → add to a new section
const part = bookmarkNavigator.getBookmarkContent();
const section = document.addSection();
for (let i = 0; i < part.bodyItems.count; i++) {
  section.body.items.add(part.bodyItems[i]);
}

// As WordDocumentPart → save as a separate document
const wordDocumentPart = bookmarkNavigator.getContent();
const newDocument = wordDocumentPart.getAsWordDocument();
await newDocument.save('Result.docx');
```

## Retrieve content within a table

Set `firstColumn` and `lastColumn` on `currentBookmark` to restrict the retrieved columns of a bookmark that spans table rows.

```ts
const bookmarkNavigator = new BookmarksNavigator(document);
bookmarkNavigator.moveToBookmark('BkmkInTable');
bookmarkNavigator.currentBookmark.firstColumn = 1;   // start column index
bookmarkNavigator.currentBookmark.lastColumn = 4;    // end column index
const part = bookmarkNavigator.getBookmarkContent();
```

The bookmark itself spans cells with `paragraph.appendBookmarkStart('BkmkInTable')` in one cell and `paragraph.appendBookmarkEnd('BkmkInTable')` in a cell of a later row.

## Insert content into a bookmark

```ts
import { WordDocument, BookmarksNavigator, ParagraphItemType, Paragraph, Picture, Table } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const bookmarkNavigator = new BookmarksNavigator(document);
bookmarkNavigator.moveToBookmark('Northwind');

// Text — inserted before the bookmark end
bookmarkNavigator.insertText(' Northwind Database is a set of tables containing data fitted into predefined categories.');

// Image
const picture = bookmarkNavigator.insertParagraphItem(ParagraphItemType.Image) as Picture;
picture.loadImage(imageBytes);
picture.width = 40;
picture.height = 30;

// Paragraph — inserted before the bookmark start
const paragraph = new Paragraph(document);
paragraph.appendText('Northwind Database Contains the following tables:');
bookmarkNavigator.insertParagraph(paragraph);

// Table — inserted before the bookmark end
const table = new Table(document);
table.resetCells(3, 2);
table.rows[0].cells[0].appendParagraph().appendText('Suppliers');
table.rows[0].cells[1].appendParagraph().appendText('2');
bookmarkNavigator.insertTable(table);
```

Insert a `TextBodyPart`:

```ts
const part = bookmarkNavigator.getBookmarkContent();
document.addSection();
const target = document.lastSection.body.appendParagraph();
target.appendBookmarkStart('bookmark_empty');
target.appendBookmarkEnd('bookmark_empty');

// Move to the location after the start of the bookmark "bookmark_empty"
bookmarkNavigator.moveToBookmark('bookmark_empty', true, true);
bookmarkNavigator.insertTextBodyPart(part);
```

## Delete bookmark content

```ts
bookmarkNavigator.moveToBookmark('Northwind');
// Deletes bookmark content without deleting the format in the target document
bookmarkNavigator.deleteBookmarkContent(true);
```

## Replace bookmark content

`replaceBookmarkContent(TextBodyPart)` or `replaceContent(WordDocumentPart)`:

```ts
// With a TextBodyPart (see "Insert a TextBodyPart" for creating the empty bookmark)
bookmarkNavigator.moveToBookmark('bookmark_empty', true, true);
bookmarkNavigator.replaceBookmarkContent(part);

// With a WordDocumentPart from another document
const templateDocument = WordDocument.open(templateData);
const templateNavigator = new BookmarksNavigator(templateDocument);
templateNavigator.moveToBookmark('Northwind');
const wordDocumentPart = templateNavigator.getContent();

const target = WordDocument.open(data);
const targetNavigator = new BookmarksNavigator(target);
targetNavigator.moveToBookmark('NorthwindDB');
targetNavigator.replaceContent(wordDocumentPart);
```

## Bookmark end positioning

Control the end position relative to paragraph, cell, row, or table marks with `isAfterParagraphMark`, `isAfterCellMark`, `isAfterRowMark`, and `isAfterTableMark` on the `BookmarkEnd` returned by `appendBookmarkEnd`.

```ts
const paragraph = document.lastParagraph;
paragraph.appendBookmarkStart('ParagraphBookmark');
paragraph.appendText('Paragraph content');
let bookmarkEnd = paragraph.appendBookmarkEnd('ParagraphBookmark');
bookmarkEnd.isAfterParagraphMark = true;

// Cell / row / table: set isAfterCellMark / isAfterRowMark / isAfterTableMark on the BookmarkEnd
// created in the cell paragraph of the first cell / final cell of a row / final cell of the table.
bookmarkEnd = cellParagraph.appendBookmarkEnd('CellBookmark');
bookmarkEnd.isAfterCellMark = true;
```
