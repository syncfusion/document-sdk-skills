# Digital Signatures in Excel Workbooks

> Sign .xlsx workbooks with a .pfx certificate, read and validate existing signatures, and remove signatures using Syncfusion XlsIO.

---

> **Required common usings:** `Syncfusion.XlsIO`, `Syncfusion.Office`, `System`, `System.IO`
> **Required usings for .NET Core / .NET 5+ / ASP.NET Core:** none additional
> **Required usings for .NET Framework (Windows):** none additional
> **Platform:** Not available on UWP. Digital signatures are supported for Open XML formats (.xlsx) only. `Syncfusion.XlsIO.*` packages bring in the `Syncfusion.Compression` dependency that provides `OfficeDigitalSignature*` and `SignatureSettings`; no extra NuGet package is needed (see `nuget-packages.md`).

---

## Supported Scenarios

| Scenario | API |
|---|---|
| Sign a workbook on save | `workbook.AddDigitalSignature(certificate, settings)` |
| Add multiple signatures | Call `AddDigitalSignature` more than once before saving |
| Read signatures of an opened workbook | `workbook.DigitalSignatures` |
| Validate one / all signatures | `signature.IsValid` / `workbook.DigitalSignatures.IsValid` |
| Remove all signatures | `workbook.RemoveAllDigitalSignatures()` |
| Choose signature standard | `SignatureSettings.XmlDsigLevel` (`XmlDsigLevel.XmlDSig` or `XmlDsigLevel.XAdEsEpes`) |
| Add a signing comment | `SignatureSettings.Comments` |

---

## Sign a Workbook

### Minimal Code
```csharp
using (ExcelEngine excelEngine = new ExcelEngine())
{
    IApplication application = excelEngine.Excel;
    application.DefaultVersion = ExcelVersion.Xlsx;
    IWorkbook workbook = application.Workbooks.Create(1);
    workbook.Worksheets[0].Range["A1"].Text = "Signed content";

    // The certificate must be a .pfx file that contains a private key
    OfficeDigitalSignatureCertificate certificate =
        new OfficeDigitalSignatureCertificate("Certificate.pfx", "password");

    SignatureSettings settings = new SignatureSettings();
    settings.Comments = "Approved";
    workbook.AddDigitalSignature(certificate, settings);

    // The signature is computed when the workbook is saved
    workbook.SaveAs("SignedWorkbook.xlsx");
    workbook.Close();
}
```

### Placeholders
- `"Certificate.pfx"` → Replace with `"{certificate-path}"`
- `"password"` → Replace with `"{certificate-password}"`
- `"SignedWorkbook.xlsx"` → Replace with `"{output-path}"`

### Choose the Signature Standard
```csharp
SignatureSettings settings = new SignatureSettings
{
    Comments = "Approved",
    // XmlDsigLevel.XmlDSig  - standard XML digital signature
    // XmlDsigLevel.XAdEsEpes - XAdES-EPES signature
    XmlDsigLevel = XmlDsigLevel.XAdEsEpes
};
workbook.AddDigitalSignature(certificate, settings);
```

### Save to a Stream
```csharp
using (MemoryStream stream = new MemoryStream())
{
    workbook.SaveAs(stream);   // signing also works when saving to a stream
    workbook.Close();
}
```

### Multiple Signatures
```csharp
workbook.AddDigitalSignature(new OfficeDigitalSignatureCertificate("Signer1.pfx", "password1"), new SignatureSettings { Comments = "Reviewed" });
workbook.AddDigitalSignature(new OfficeDigitalSignatureCertificate("Signer2.pfx", "password2"), new SignatureSettings { Comments = "Approved" });
workbook.SaveAs("SignedWorkbook.xlsx");
```
All signatures cover the same final content, so each one validates independently.

---

## Read and Verify Signatures

```csharp
using (ExcelEngine excelEngine = new ExcelEngine())
{
    IWorkbook workbook = excelEngine.Excel.Workbooks.Open("SignedWorkbook.xlsx");

    Console.WriteLine("Signatures: " + workbook.DigitalSignatures.Count);
    Console.WriteLine("All valid: " + workbook.DigitalSignatures.IsValid);

    foreach (OfficeDigitalSignature signature in workbook.DigitalSignatures)
    {
        Console.WriteLine(signature.Certificate.Subject);
        Console.WriteLine(signature.Comments);
        Console.WriteLine(signature.IsValid);   // false if the package was modified after signing
    }

    workbook.Close();
}
```

- `IsValid` is `false` when any signed package part was altered after signing.
- A workbook without signatures returns `DigitalSignatures.Count == 0` (and `DigitalSignatures.IsValid` is `true`, so check `Count` first).
- Read signatures while the workbook is open; they are released by `workbook.Close()`.
- Malformed signature parts are skipped on load (the workbook still opens).

---

## Remove Signatures

```csharp
IWorkbook workbook = excelEngine.Excel.Workbooks.Open("SignedWorkbook.xlsx");
workbook.RemoveAllDigitalSignatures();   // removes loaded and not-yet-saved signatures
workbook.SaveAs("UnsignedWorkbook.xlsx");
workbook.Close();
```

To re-sign: call `RemoveAllDigitalSignatures()`, then `AddDigitalSignature(...)`, then save. Only the newly added signature is written.

---

## Errors

| Exception | Cause |
|---|---|
| `ArgumentNullException` | `certificate` is `null` |
| `ArgumentException` | Certificate has no private key (for example a `.cer` public certificate). Thrown by `AddDigitalSignature`; the `OfficeDigitalSignatureCertificate` constructor itself succeeds for a `.cer` |
| `System.Security.Cryptography.CryptographicException` | Wrong `.pfx` password; thrown by the `OfficeDigitalSignatureCertificate` constructor |
| `InvalidOperationException` | Signature could not be produced at save time (message: "The digital signature could not be created.") |

`settings` may be `null`; default `SignatureSettings` are then used.

---

## Related
- `security.md` - password encryption and sheet/workbook protection
- `nuget-packages.md` - packages by application type
