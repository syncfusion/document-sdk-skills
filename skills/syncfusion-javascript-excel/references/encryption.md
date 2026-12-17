# Encryption and decryption (password to open)

File-level encryption of the whole `.xlsx` with an open password. Verified against the `release/36.1.1` branch of `@syncfusion/ej2-xlsx`.

## Table of contents

- [API](#api)
- [Encrypt on save](#encrypt-on-save)
- [Open an encrypted file](#open-an-encrypted-file)
- [Change or remove the password](#change-or-remove-the-password)
- [Errors](#errors)
- [Encryption vs protection](#encryption-vs-protection)

## API

| API | Notes |
|---|---|
| `workbook.passwordToOpen` (get/set) | Password applied on `save`; `undefined` when not encrypted. Setting `undefined`, `null`, or `''` removes encryption. Max 255 characters |
| `Workbook.open(data, password?)` | `data: Uint8Array \| ArrayBuffer`; decrypts when the file is encrypted |
| `Workbook.open(filePath, password?)` | Node.js path overload, same behavior |
| `InvalidPasswordError` | Missing/wrong password on open, or invalid password on assignment |
| `UnsupportedEncryptionError` | Legacy/unsupported scheme (for example a legacy `.xls` container or Extensible/RMS encryption) |

Written format: ECMA-376 Agile encryption (AES-256, SHA-512) inside an OLE compound file. Reading also accepts Excel 2007 Standard encryption and other Agile hash/AES variants. Everything runs in-library and offline, in Node.js and browsers.

## Encrypt on save

```ts
import { Workbook } from '@syncfusion/ej2-xlsx';

const wb = Workbook.create();
wb.sheet(0).cell('A1').value = 'secret';
wb.passwordToOpen = process.env.XLSX_OPEN_PASSWORD ?? ''; // read from config; never hard-code

const bytes = await wb.save();        // encrypted bytes (browser and Node)
// await wb.save('./out/secret.xlsx'); // Node path overload, also encrypted
```

A new random salt/key is used for every save, so repeated saves differ.

## Open an encrypted file

```ts
import { Workbook, InvalidPasswordError } from '@syncfusion/ej2-xlsx';

try {
  const wb = await Workbook.open(bytes, password);
  console.log(wb.sheet(0).cell('A1').value);
} catch (err) {
  if (err instanceof InvalidPasswordError) { /* ask the user again */ } else { throw err; }
}
```

- The password argument is **ignored** for files that are not encrypted.
- With no password on an encrypted file, Excel's default read-only password is tried first; otherwise `InvalidPasswordError` is thrown.
- Tampered encrypted packages are detected (integrity check) and rejected.

## Change or remove the password

A workbook opened with a password **keeps it**: saving re-encrypts with the same password.

```ts
const wb = await Workbook.open(bytes, 'old');
wb.passwordToOpen = 'new';        // re-encrypt with a new password
// wb.passwordToOpen = undefined; // save unencrypted instead
const out = await wb.save();
```

## Errors

| Error | When |
|---|---|
| `InvalidPasswordError` | Wrong/missing password; assigned password is over 255 characters |
| `UnsupportedEncryptionError` | Encryption scheme the library cannot read, or an OLE container that is not an encrypted workbook |
| `InvalidPackageError` (code `INVALID_PACKAGE`) | Encrypted package fails its integrity check (data corrupt or modified); not exported from the package root, so check `err.code` |
| `InvalidArgumentError` | `password` argument is not a string |

## Encryption vs protection

| Feature | Meaning |
|---|---|
| `wb.passwordToOpen` | Encrypts the whole file; password required to open |
| `wb.protect(...)` | Workbook structure/window lock inside the package (not encryption) |
| `sheet.protect(...)` | Sheet edit restrictions (not encryption) |

They are independent and can be combined. Do not describe `protect` as encryption.
