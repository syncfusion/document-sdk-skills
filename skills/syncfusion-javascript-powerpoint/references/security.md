# Security

## Table of Contents

- [Overview](#overview)
- [Encrypting with a password](#encrypting-with-a-password)
- [Opening an encrypted presentation](#opening-an-encrypted-presentation)
- [Removing encryption](#removing-encryption)
- [Write protection](#write-protection)
- [Common Gotchas](#common-gotchas)

---

## Overview

A presentation can be encrypted so a password is required to open it, or write-protected so a password is required to edit it. Passwords must be 1 to 255 characters.

| Operation | API |
|---|---|
| Encrypt | `pptxDoc.encrypt(password)` |
| Open encrypted | `Presentation.open(data, password)` |
| Remove encryption | `pptxDoc.removeEncryption()` |
| Set write protection | `pptxDoc.setWriteProtection(password)` |
| Check write protection | `pptxDoc.isWriteProtected` |
| Remove write protection | `pptxDoc.removeWriteProtection()` |

Encryption and write protection are applied when the presentation is saved. `save()` returns a `Uint8Array`.

Do not hard-code passwords. Read them from user input or a secret store.

---

## Encrypting with a password

```typescript
import { Presentation } from '@syncfusion/ej2-pptx';

const pptxDoc = await Presentation.open(data);
pptxDoc.encrypt(password);

const bytes = await pptxDoc.save();
```

---

## Opening an encrypted presentation

Pass the password as the second argument. An error is thrown when the password is missing or wrong.

```typescript
const pptxDoc = await Presentation.open(data, password);
const bytes = await pptxDoc.save();
```

A presentation opened with a password stays encrypted with the same password on save until `removeEncryption()` is called.

---

## Removing encryption

```typescript
const pptxDoc = await Presentation.open(data, password);
pptxDoc.removeEncryption();

const bytes = await pptxDoc.save();
```

---

## Write protection

Write protection marks a presentation as read-only recommended. PowerPoint asks for the password before allowing edits.

### Setting write protection

```typescript
import { Presentation, SlideLayoutType, AutoShapeType } from '@syncfusion/ej2-pptx';

const pptxDoc = Presentation.create();
const slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
const shape = slide.shapes.addShape(AutoShapeType.BlockArc, {
  x: 0,
  y: 0,
  width: 200,
  height: 200,
});
shape.textBody.addParagraph().addTextPart('welcome');

pptxDoc.builtInProperties.set('creator', 'Syncfusion');
pptxDoc.setWriteProtection(writePassword);

const bytes = await pptxDoc.save();
```

### Removing write protection

```typescript
const pptxDoc = await Presentation.open(data);
if (pptxDoc.isWriteProtected) {
  pptxDoc.removeWriteProtection();
}
const bytes = await pptxDoc.save();
```

---

## Common Gotchas

| Issue | Cause | Fix |
|---|---|---|
| `open` throws on an encrypted file | Password missing or wrong | Pass the correct password as the second argument |
| Output is still encrypted | File was opened with a password | Call `removeEncryption()` before saving |
| Password rejected | Empty or longer than 255 characters | Use 1 to 255 characters |
| Write protection does not block opening | It only recommends read-only | Use `encrypt()` to require a password to open |
