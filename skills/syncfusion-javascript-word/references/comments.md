# Comments

A comment is a reviewer's note attached to part of a document. All comments are in `document.comments`.

## Table of contents

- [Add a comment](#add-a-comment)
- [Modify comments](#modify-comments)
- [Insert a comment next to an item](#insert-a-comment-next-to-an-item)
- [Remove comments](#remove-comments)
- [Parent comment of a reply](#parent-comment-of-a-reply)
- [Commented items](#commented-items)

## Add a comment

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const paragraph = document.lastParagraph;
paragraph.appendText('AdventureWorks Cycles is a large, multinational manufacturing company.');

const comment = paragraph.appendComment('comment test');
comment.format.user = 'Peter';          // author
comment.format.userInitials = 'St';     // initials
comment.format.dateTime = new Date();
```

## Modify comments

```ts
const document = WordDocument.open(data);
for (const comment of document.comments) {
  if (comment.format.user === 'Peter') {
    // Modify the last paragraph of the comment
    comment.textBody.paragraphs[comment.textBody.paragraphs.count - 1].text = 'Modified Comment Content';
  }
}
```

## Insert a comment next to an item

Insert the comment after a paragraph item and attach that item to it with `addCommentedItem`:

```ts
const document = WordDocument.open(data);
const paragraph = document.lastSection.paragraphs[3];
const textRange = paragraph.items[0];
const textIndex = paragraph.items.indexOf(textRange);

const comment = paragraph.appendComment('comment test_1');
comment.format.user = 'Peter';
comment.format.userInitials = 'St';
comment.format.dateTime = new Date();

paragraph.items.insert(textIndex + 1, comment);
comment.addCommentedItem(textRange);
```

## Remove comments

```ts
document.comments.clear();        // all comments
document.comments.removeAt(1);    // the second comment
```

## Parent comment of a reply

```ts
const ancestorComment = document.comments[1].ancestor;   // parent comment of a reply
```

## Commented items

```ts
for (const comment of document.comments) {
  const commentedItems = comment.commentedItems;          // text or items the comment refers to
}
```
