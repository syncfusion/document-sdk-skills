# Working with Find and Replace

## Table of Contents

- [Overview](#overview)
- [Find and replace all occurrences](#find-and-replace-all-occurrences)
- [Match case and whole word](#match-case-and-whole-word)
- [Find and replace the first occurrence](#find-and-replace-the-first-occurrence)
- [Find and replace using regex](#find-and-replace-using-regex)
- [Find and replace in a specific slide](#find-and-replace-in-a-specific-slide)
- [Find and highlight](#find-and-highlight)
- [Common Gotchas](#common-gotchas)

---

## Overview

Search for text and replace or highlight it. Find covers slide body text (shape text bodies and table cells), notes slides, master slides, and layout slides.

| API | Returns |
|---|---|
| `pptxDoc.findAll(text, matchCase, wholeWord)` | All matches in the presentation |
| `pptxDoc.find(text, matchCase, wholeWord)` | The first match |
| `pptxDoc.findAll(regex)` | All matches of a `RegExp` |
| `slide.findAll(text, matchCase, wholeWord)` | Matches in one slide |

Each match is a text selection. `textSelection.getAsOneTextPart()` returns a single text part. Set `.text` to replace and `.font.highlightColor` to highlight.

```typescript
import { Presentation } from '@syncfusion/ej2-pptx';
```

`save()` returns a `Uint8Array`.

---

## Find and replace all occurrences

```typescript
const pptxDoc = await Presentation.open(data);

const textSelections = pptxDoc.findAll('product', false, false);
for (const textSelection of textSelections) {
  const foundText = textSelection.getAsOneTextPart();
  foundText.text = 'Service';
}

const bytes = await pptxDoc.save();
```

---

## Match case and whole word

```typescript
const matchCase = true;
const wholeWord = false;
const textSelections = pptxDoc.findAll('product', matchCase, wholeWord);
for (const textSelection of textSelections) {
  textSelection.getAsOneTextPart().text = 'Service';
}
```

Set `wholeWord` to `true` to match whole words only.

---

## Find and replace the first occurrence

```typescript
const textSelection = pptxDoc.find('product', false, false);
const foundText = textSelection.getAsOneTextPart();
foundText.text = 'Service';
```

---

## Find and replace using regex

```typescript
const textSelections = pptxDoc.findAll(/\{[A-Za-z]+\}/);
for (const textSelection of textSelections) {
  textSelection.getAsOneTextPart().text = 'Service';
}
```

Use this for placeholder tokens such as `{Name}`.

---

## Find and replace in a specific slide

```typescript
const slide = pptxDoc.slides[0];
const textSelections = slide.findAll('product', false, false);
for (const textSelection of textSelections) {
  textSelection.getAsOneTextPart().text = 'Service';
}
```

---

## Find and highlight

Set `font.highlightColor` as a canonical `#RRGGBB` string. This works with text, regex, and per-slide searches.

```typescript
const textSelections = pptxDoc.findAll('product', false, false);
for (const textSelection of textSelections) {
  const foundText = textSelection.getAsOneTextPart();
  foundText.text = 'Service';
  foundText.font.highlightColor = '#FFFF00';
}

const bytes = await pptxDoc.save();
```

To highlight without replacing, skip the `text` assignment.

---

## Common Gotchas

| Issue | Cause | Fix |
|---|---|---|
| `find` returns nothing usable | No match | Check for a missing result before `getAsOneTextPart()` |
| Replace changes more than expected | Not whole-word | Pass `wholeWord = true` |
| Regex misses text | Pattern is a string | Pass a `RegExp` object such as `/\{[A-Za-z]+\}/` |
| Highlight color ignored | Not `#RRGGBB` | Use a canonical hex string such as `#FFFF00` |
