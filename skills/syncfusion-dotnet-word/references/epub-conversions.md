# EPUB Conversions

> EPUB conversion — converting EPUB e-books to Word documents (DOCX) and Word documents to EPUB.

---

## Required common usings

```csharp
using Syncfusion.DocIO;
using Syncfusion.DocIO.DLS;
using System.IO;
```

## Convert EPUB to Word

### Minimal Code

#### Common for Cross-Platform and Windows-Specific
```csharp
FileStream fileStreamPath = new FileStream("Input.epub", FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
//Opens an existing EPUB document from file system through constructor of WordDocument class
using (WordDocument document = new WordDocument(fileStreamPath, FormatType.EPub))
{
    //Saves the Word document to MemoryStream
    MemoryStream stream = new MemoryStream();
    document.Save(stream, FormatType.Docx);
    //Closes the Word document
    document.Close();
}
```

---

## Convert Word to EPUB

### Minimal Code

#### Common for Cross-Platform and Windows-Specific
```csharp
FileStream fileStreamPath = new FileStream("Template.docx", FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
//Opens an existing Word document from file system through constructor of WordDocument class
using (WordDocument document = new WordDocument(fileStreamPath, FormatType.Docx))
{
    //Saves the Word document as EPUB to MemoryStream
    MemoryStream stream = new MemoryStream();
    document.Save(stream, FormatType.EPub);
    //Closes the Word document
    document.Close();
}
```

---

## Key Properties and Methods

| Item | Type | Description |
|------|------|-------------|
| `FormatType.EPub` | Enum | Specifies EPUB format for conversion |
| `FormatType.Docx` | Enum | Specifies DOCX format for conversion |
| `Save(stream, FormatType)` | Method | Save document to stream with specified format |
| `WordDocument(stream, FormatType)` | Constructor | Load document from stream with specified format |

---

## Placeholders

- `"Input.epub"` → Replace with `"{epub-file-path}"`
- `"Template.docx"` → Replace with `"{docx-file-path}"`
