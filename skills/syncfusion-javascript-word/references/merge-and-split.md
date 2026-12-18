# Merge and split documents

## Table of contents

- [Merge documents](#merge-documents)
- [Split by section](#split-by-section)
- [Split by heading](#split-by-heading)
- [Split by bookmark](#split-by-bookmark)

## Merge documents

`destDocument.importContent(srcDocument, ImportOptions)` appends the source content at the end of the destination. By default imported content starts on a new page.

```ts
import { WordDocument, ImportOptions } from '@syncfusion/ej2-docx';

const destDocument = WordDocument.open(data1);
const srcDocument = WordDocument.open(data2);
destDocument.importContent(srcDocument, ImportOptions.UseDestinationStyles);
await destDocument.save('Result.docx');
```

Same page — make the source's first section break continuous:

```ts
import { SectionBreakCode } from '@syncfusion/ej2-docx';

srcDocument.sections[0].breakCode = SectionBreakCode.Continuous;
destDocument.importContent(srcDocument, ImportOptions.UseDestinationStyles);
```

Merge the first source section into the last destination section — pass `true` as the third argument:

```ts
destDocument.importContent(srcDocument, ImportOptions.UseDestinationStyles, true);
```

## Split by section

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
for (let i = 0; i < document.sections.count; i++) {
  const newDocument = WordDocument.create();
  newDocument.sections.add(document.sections[i].clone());
  await newDocument.save(`Section${i}.docx`);
}
```

## Split by heading

Start a new document at each paragraph whose `styleId` is `'Heading1'`; clone body items into cloned (emptied) sections.

```ts
import { WordDocument, Section, Paragraph } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
let newDocument: WordDocument | undefined;
let newSection: Section | undefined;
let headingIndex = 0;

for (const section of document.sections) {
  if (newDocument) {
    newSection = addSection(newDocument, section);
  }
  for (const item of section.body.items) {
    if (item instanceof Paragraph) {
      if (item.styleId === 'Heading1') {
        if (newDocument) {
          await newDocument.save(`Document${headingIndex + 1}.docx`);
          headingIndex++;
        }
        newDocument = WordDocument.create();
        newSection = addSection(newDocument, section);
        addEntity(newSection, item);
      } else if (newDocument && newSection) {
        addEntity(newSection, item);
      }
    } else if (newDocument && newSection) {
      addEntity(newSection, item);
    }
  }
}
if (newDocument) {
  await newDocument.save(`Document${headingIndex + 1}.docx`);
}

function addSection(target: WordDocument, section: Section): Section {
  const clone = section.clone() as Section;
  clone.body.items.clear();
  clone.headersFooters.firstPageHeader.items.clear();
  clone.headersFooters.firstPageFooter.items.clear();
  clone.headersFooters.oddHeader.items.clear();
  clone.headersFooters.oddFooter.items.clear();
  clone.headersFooters.evenHeader.items.clear();
  clone.headersFooters.evenFooter.items.clear();
  target.sections.add(clone);
  return clone;
}
function addEntity(section: Section, entity: any): void {
  section.body.items.add(entity.clone());
}
```

## Split by bookmark

```ts
import { WordDocument, BookmarksNavigator, Bookmark, BookmarkCollection } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const navigator = new BookmarksNavigator(document);
const bookmarks: BookmarkCollection = document.bookmarks;
for (let i = 0; i < bookmarks.count; i++) {
  const bookmark: Bookmark = bookmarks[i];
  navigator.moveToBookmark(bookmark.name);
  const newDocument = navigator.getContent().getAsWordDocument();
  await newDocument.save(`${bookmark.name}.docx`);
}
```

Bookmark names become file names here; sanitize them if they can contain path characters.
