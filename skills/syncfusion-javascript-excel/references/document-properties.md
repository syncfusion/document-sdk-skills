# Document properties

Built-in metadata (`docProps/core.xml`, `docProps/app.xml`) and custom named properties (`docProps/custom.xml`). Verified against the `release/36.1.1` branch of `@syncfusion/ej2-xlsx`.

## Table of contents

- [Built-in properties](#built-in-properties)
- [Custom properties](#custom-properties)
- [Behavior](#behavior)

## Built-in properties

`workbook.builtInDocumentProperties` returns `BuiltInDocumentProperties`. `workbook.author` is a shortcut for `builtInDocumentProperties.author`.

```ts
import { Workbook } from '@syncfusion/ej2-xlsx';

const wb = Workbook.create();
wb.author = 'Report Service';

const p = wb.builtInDocumentProperties;
p.keywords = 'sales quarterly';
p.comments = 'Generated automatically';
p.category = 'Reports';
p.company = 'Contoso';
p.manager = 'A. Manager';
p.contentStatus = 'Draft';
p.creationDate = new Date();
p.lastSaveDate = new Date();

p.author = null; // null/undefined clears a value
p.clear();       // clears every built-in property
```

Getters return `undefined` when a field is absent. Setters accept `string | undefined | null` (dates `Date`, counts `number`).

| Property | Type | Part |
|---|---|---|
| `author`, `lastAuthor` | string | core |
| `keywords`, `comments`, `category`, `contentStatus`, `language` | string | core |
| `creationDate`, `lastSaveDate`, `lastPrinted` | `Date` | core |
| `company`, `manager`, `applicationName`, `appVersion` | string | app |
| `editTime` | number (minutes) | app |
| `lineCount`, `multimediaClipCount` | number | app |
| `clear()` | method | both |

The members `title`, `subject`, `template`, `revisionNumber`, `revision`, `version`, `identifier`, `hyperlinkBase`, `pageCount`, `wordCount`, `charCount`, `byteCount`, `presentationTarget`, `paragraphCount`, `slideCount`, `noteCount`, `hiddenCount`, and `linksDirty` exist on the implementation (and load/save) but are tagged `@private` in the source TSDoc, so they may be missing from the published type declarations. `title` and `subject` work at runtime in the branch tests; if the host's typings reject them, tell the user instead of casting silently.

## Custom properties

`workbook.customDocumentProperties` is a collection of named values shown on Excel's Custom tab. No import is needed to use it.

```ts
const custom = wb.customDocumentProperties;
custom.add('ClientID', 'ACME-001');       // string
custom.add('Budget', 150000);             // number
custom.add('IsApproved', true);           // boolean
custom.add('Created', new Date('2025-01-01')); // date

const prop = custom.get('ClientID');      // CustomDocumentProperty | undefined
console.log(prop?.value, prop?.type);     // 'string' | 'number' | 'boolean' | 'date' | 'unknown'
if (prop) { prop.value = 'ACME-002'; }    // type is re-detected on assignment

custom.remove('Budget');                  // true if removed
console.log(custom.contains('ClientID'), custom.length);
for (const p of custom) { console.log(p.name, p.value); }
custom.clear();
```

| Member | Notes |
|---|---|
| `add(name, value?)` | Idempotent: an existing name is returned (and updated when a value is given). Empty name throws |
| `get(name)` | `undefined` when missing |
| `remove(name)` | `boolean` |
| `contains(name)` | |
| `getAt(index)` | 0-based; throws `RangeError` out of range |
| `length`, `clear()`, iteration | |
| `CustomDocumentProperty` | `name` (read-only), `value`, `type` (read-only, inferred), `linkToContent`, `linkSource` (reserved) |

## Behavior

- Lossless: untouched loaded property parts are not rewritten on save. Changing a core field dirties only core; app-backed fields only app.
- Timestamps are **not** stamped automatically; set `creationDate` / `lastSaveDate` yourself if needed.
- `byteCount` is memory-only and never written.
- Properties survive open/save round trips, including custom ones.
