# Working with PowerPoint Presentation Properties

## Table of Contents

- [Overview](#overview)
- [Built-in Document Properties](#built-in-document-properties)
  - [Reading built-in document properties](#reading-built-in-document-properties)
  - [Modifying built-in document properties](#modifying-built-in-document-properties)
- [Custom Document Properties](#custom-document-properties)
  - [Adding custom document properties](#adding-custom-document-properties)
  - [Accessing, modifying, and removing custom document properties](#accessing-modifying-and-removing-custom-document-properties)
- [Common Gotchas](#common-gotchas)

---

## Overview

The Syncfusion JavaScript PowerPoint library (`@syncfusion/ej2-pptx`) reads and writes document properties (metadata) stored in a `.pptx` package.

- **Built-in document properties** identify the file (title, author, subject, keywords, dates, company).
- **Custom document properties** are user-defined name/value pairs.

They are exposed as two lazy views on a `Presentation`:

| View | Part | API |
|---|---|---|
| `builtInProperties` | `docProps/core.xml` and `docProps/app.xml` | `get(name)`, `set(name, value)` |
| `customProperties` | `docProps/custom.xml` | `add`, `contains`, `get`, `set`, `remove` |

A property view parses its part only on the first read or write. Changes are written when the presentation is saved. Unknown or unsupported elements in those parts are preserved. A missing property is `undefined` — the library does not substitute an inherited default.

Use named imports. `save()` returns a `Uint8Array`; it does not accept a file name.

```typescript
import { Presentation } from '@syncfusion/ej2-pptx';
```

---

## Built-in Document Properties

Read one property with `get(name)` and upsert one with `set(name, value)`.

| Property | Type | Property | Type |
|---|---|---|---|
| `title` | `string` | `Template` | `string` |
| `creator` | `string` | `Manager` | `string` |
| `subject` | `string` | `Company` | `string` |
| `keywords` | `string` | `PresentationFormat` | `string` |
| `description` | `string` | `Application` | `string` |
| `category` | `string` | `AppVersion` | `string` |
| `comments` | `string` | `HyperlinkBase` | `string` |
| `contentStatus` | `string` | `Pages`, `Words`, `Characters`, `Lines`, `Paragraphs` | `number` |
| `identifier` | `string` | `Slides`, `Notes`, `TotalTime`, `HiddenSlides`, `MMClips` | `number` |
| `language` | `string` | `CharactersWithSpaces`, `DocSecurity` | `number` |
| `version` | `string` | `ScaleCrop`, `LinksUpToDate`, `SharedDoc`, `HyperlinksChanged` | `boolean` |
| `revision` | `string` | | |
| `lastModifiedBy` | `string` | | |
| `created`, `modified`, `lastPrinted` | `Date` | | |

`comments` and `description` share the stored element `dc:description`. Writing one changes the value read from the other.

Dates are written as ISO-8601 UTC. Integers are written as schema text. Booleans are written as `true` or `false`.

### Reading built-in document properties

```typescript
import { Presentation } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of a .pptx file.
const pptxDoc = await Presentation.open(data);

// Absence is undefined, not an inherited default.
const title = pptxDoc.builtInProperties.get('title');
const author = pptxDoc.builtInProperties.get('creator');

const bytes = await pptxDoc.save();
```

### Modifying built-in document properties

`set(name, value)` updates the property when it exists and creates it when it does not. Sibling elements in the same part are left unchanged.

```typescript
import { Presentation } from '@syncfusion/ej2-pptx';

const pptxDoc = await Presentation.open(data);

pptxDoc.builtInProperties.set('category', 'Sales reports');
pptxDoc.builtInProperties.set('Company', 'Northwind traders');
pptxDoc.builtInProperties.set('modified', new Date());

const bytes = await pptxDoc.save();
```

> The extended `Slides` property is refreshed from the slide count when the presentation is saved. A value written with `set('Slides', …)` is replaced by the actual slide count on the next save.

---

## Custom Document Properties

Custom properties are user-defined name/value pairs. Each value is a `string`, `number`, `boolean`, or `Date`.

A newly added property is stored with the user-defined FMTID and the next free property id. Existing `fmtid` and `pid` values are never rewritten. Vector and array variants are preserve-only: their bytes stay in the part, but `get` returns `undefined` for them.

### Adding custom document properties

`add(name, value)` fails when a property with the same name already exists. Check with `contains(name)` first, or use `set(name, value)` to replace an existing value.

```typescript
import { Presentation } from '@syncfusion/ej2-pptx';

const pptxDoc = Presentation.create();

pptxDoc.customProperties.add('PropertyA', '@!123');
pptxDoc.customProperties.add('PropertyB', 'B');

const bytes = await pptxDoc.save();
```

### Accessing, modifying, and removing custom document properties

`get(name)` returns `undefined` when the property is absent or preserve-only. `set(name, value)` replaces an existing value. `remove(name)` deletes one property and leaves siblings unchanged.

A type change is allowed on update: passing a `number` where a `string` was stored rewrites the variant to the number representation.

```typescript
import { Presentation } from '@syncfusion/ej2-pptx';

const pptxDoc = await Presentation.open(data);

if (pptxDoc.customProperties.contains('PropertyA')) {
  const property = pptxDoc.customProperties.get('PropertyA');
}

pptxDoc.customProperties.set('PropertyA', 'Hello world');
pptxDoc.customProperties.remove('PropertyB');

const bytes = await pptxDoc.save();
```

---

## Common Gotchas

| Issue | Cause | Fix |
|---|---|---|
| `get` returns `undefined` | Property was never stored, or it is a vector/array variant | Do not treat `undefined` as an empty string; vector values cannot be read |
| Custom `add` throws | A property with that name already exists | Call `contains` first, or use `set` |
| Written `Slides` count is ignored | Extended `Slides` is refreshed from the slide collection on save | Do not rely on a manually set `Slides` value |
| `comments` and `description` diverge unexpectedly | They share `dc:description` | Write only one of the two |
| `save('Output.pptx')` does not write a file | `save()` returns `Uint8Array` and takes no file name | Persist the bytes in the host (Blob download or `fs.writeFile`) |
