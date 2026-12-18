# Lists

Bulleted and numbered lists with up to nine levels (0–8), custom list styles, and list strings.

## Table of contents

- [Bulleted list](#bulleted-list)
- [Numbered list](#numbered-list)
- [Multilevel lists](#multilevel-lists)
- [Change list levels](#change-list-levels)
- [Number format (pattern types)](#number-format-pattern-types)
- [Customize a numbered list](#customize-a-numbered-list)
- [Custom bulleted list](#custom-bulleted-list)
- [Numbers with previous-level prefixes](#numbers-with-previous-level-prefixes)
- [Get the list value](#get-the-list-value)

All list operations go through `paragraph.listFormat`.

## Bulleted list

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const section = document.sections[0];

// First paragraph at level 0 — apply the default bulleted style
let paragraph = section.body.paragraphs[0];
paragraph.listFormat.applyDefBulletStyle();
paragraph.appendText('List item 1');

// Following items continue the previously defined list
paragraph = section.body.appendParagraph();
paragraph.appendText('List item 2');
paragraph.listFormat.continueListNumbering();

paragraph = section.body.appendParagraph();
paragraph.appendText('List item 3');
paragraph.listFormat.continueListNumbering();
```

## Numbered list

Same pattern with `applyDefNumberedStyle()`:

```ts
let paragraph = section.body.paragraphs[0];
paragraph.listFormat.applyDefNumberedStyle();
paragraph.appendText('List item 1');

paragraph = section.body.appendParagraph();
paragraph.appendText('List item 2');
paragraph.listFormat.continueListNumbering();
```

## Multilevel lists

```ts
let paragraph = section.body.paragraphs[0];
paragraph.appendText('List item 1 - Level 0');
paragraph.listFormat.applyDefBulletStyle();        // or applyDefNumberedStyle()

paragraph = section.body.appendParagraph();
paragraph.appendText('List item 2 - Level 1');
paragraph.listFormat.continueListNumbering();
paragraph.listFormat.increaseIndentLevel();

paragraph = section.body.appendParagraph();
paragraph.appendText('List item 3 - Level 2');
paragraph.listFormat.continueListNumbering();
paragraph.listFormat.increaseIndentLevel();
```

## Change list levels

`increaseIndentLevel()` and `decreaseIndentLevel()` move an item between levels:

```ts
let paragraph = section.body.paragraphs[0];
paragraph.appendText('Multilevel numbered list - Level 0');
paragraph.listFormat.applyDefNumberedStyle();

paragraph = section.body.appendParagraph();
paragraph.appendText('Multilevel numbered list - Level 1');
paragraph.listFormat.continueListNumbering();
paragraph.listFormat.increaseIndentLevel();

paragraph = section.body.appendParagraph();
paragraph.appendText('Multilevel numbered list - Level 0');
paragraph.listFormat.continueListNumbering();
paragraph.listFormat.decreaseIndentLevel();
```

## Number format (pattern types)

Add a list style with `document.addListStyle(ListType, name)`, set its level `patternType` and `startAt`, then apply it by name with `listFormat.applyStyle(name)`.

```ts
import { ListPatternType, ListType, WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.create();

const listStyle = document.addListStyle(ListType.Numbered, 'CardinalText');
const levelOne = listStyle.levels.getItem(0);
levelOne.patternType = ListPatternType.CardinalText;
levelOne.startAt = 1;

const section = document.sections[0];
let paragraph = section.body.appendParagraph();
paragraph.appendText('List item 1');
paragraph.listFormat.applyStyle('CardinalText');

paragraph = section.body.appendParagraph();
paragraph.appendText('List item 2');
paragraph.listFormat.applyStyle('CardinalText');
paragraph.listFormat.continueListNumbering();
```

Pattern types shown in the documentation: `ListPatternType.CardinalText`, `HindiLetter1`, `Hebrew1`, `RomanLow`, `LetterLow`, `Arabic`, `Bullet`.

## Customize a numbered list

```ts
import { FollowCharacterType, ListNumberAlignment, ListPatternType, ListType, WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const listStyle = document.addListStyle(ListType.Numbered, 'UserDefinedList');

const levelOne = listStyle.levels.getItem(0);
levelOne.followCharacter = FollowCharacterType.Tab;
levelOne.numberPrefix = '(';
levelOne.numberSuffix = ')';
levelOne.patternType = ListPatternType.RomanLow;
levelOne.startAt = 1;
levelOne.tabSpaceAfter = 5;
levelOne.numberAlignment = ListNumberAlignment.Center;

const levelTwo = listStyle.levels.getItem(1);
levelTwo.followCharacter = FollowCharacterType.Tab;
levelTwo.numberSuffix = '}';
levelTwo.patternType = ListPatternType.LetterLow;
levelTwo.startAt = 2;

const section = document.sections[0];
let paragraph = section.body.paragraphs[0];
paragraph.appendText('User defined list - Level 0');
paragraph.listFormat.applyStyle('UserDefinedList');

paragraph = section.body.appendParagraph();
paragraph.appendText('User defined list - Level 1');
paragraph.listFormat.continueListNumbering();
paragraph.listFormat.increaseIndentLevel();
```

## Custom bulleted list

```ts
import { ListPatternType, ListType, WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const listStyle = document.addListStyle(ListType.Bulleted, 'UserDefinedList');

const levelOne = listStyle.levels.getItem(0);
levelOne.patternType = ListPatternType.Bullet;
levelOne.bulletCharacter = '*';
levelOne.startAt = 1;

const levelTwo = listStyle.levels.getItem(1);
levelTwo.patternType = ListPatternType.Bullet;
levelTwo.bulletCharacter = '©';
levelTwo.characterFormat.fontName = 'Wingdings';
levelTwo.startAt = 1;

const levelThree = listStyle.levels.getItem(2);
levelThree.patternType = ListPatternType.Bullet;
levelThree.bulletCharacter = 'v';
levelThree.characterFormat.fontName = 'Wingdings';
levelThree.startAt = 1;

const section = document.sections[0];
let paragraph = section.body.paragraphs[0];
paragraph.appendText('User defined list - Level 0');
paragraph.listFormat.applyStyle('UserDefinedList');

paragraph = section.body.appendParagraph();
paragraph.appendText('User defined list - Level 1');
paragraph.listFormat.continueListNumbering();
paragraph.listFormat.increaseIndentLevel();
```

## Numbers with previous-level prefixes

Use `'\u0000'`, `'\u0001'`, … in `numberPrefix` to include the numbers of previous levels:

```ts
import { FollowCharacterType, ListPatternType, ListType, WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const listStyle = document.addListStyle(ListType.Numbered, 'UserDefinedList');

const levelOne = listStyle.levels.getItem(0);
levelOne.followCharacter = FollowCharacterType.Nothing;
levelOne.patternType = ListPatternType.Arabic;
levelOne.startAt = 1;

const levelTwo = listStyle.levels.getItem(1);
levelTwo.followCharacter = FollowCharacterType.Nothing;
levelTwo.numberPrefix = '\u0000.';
levelTwo.patternType = ListPatternType.Arabic;
levelTwo.startAt = 1;

const levelThree = listStyle.levels.getItem(2);
levelThree.followCharacter = FollowCharacterType.Nothing;
levelThree.numberPrefix = '\u0000.\u0001.';
levelThree.patternType = ListPatternType.Arabic;
levelThree.startAt = 1;
```

Apply with `listFormat.applyStyle('UserDefinedList')`, `continueListNumbering()`, and `increaseIndentLevel()` as above.

## Get the list value

```ts
const document = WordDocument.open(data);
// String that represents the appearance of the list value of the last paragraph.
const listString = document.lastParagraph.listString;
console.log('listString:', JSON.stringify(listString));
```
