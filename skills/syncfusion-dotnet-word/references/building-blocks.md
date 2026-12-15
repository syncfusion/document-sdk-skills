# Building Blocks

> Building block operations — creating, accessing, modifying, and removing building blocks (reusable content such as AutoText) in the glossary document of a Word document.

---

## Required common usings

```csharp
using Syncfusion.DocIO;
using Syncfusion.DocIO.DLS;
using System.IO;
```

## Create Building Blocks

### Minimal Code

#### Common for Cross-Platform and Windows-Specific
```csharp
//Creates a new Word document.
WordDocument document = new WordDocument();
document.EnsureMinimal();
//Creates the glossary document that stores the building blocks.
document.GlossaryDocument = new GlossaryDocument(document);
GlossaryDocument glossary = document.GlossaryDocument;
//Creates a new building block.
BuildingBlock buildingBlock = new BuildingBlock(glossary);
//Sets the name, gallery, and category of the building block.
buildingBlock.Name = "CompanyAddress";
buildingBlock.Gallery = BuildingBlockGallery.AutoText;
buildingBlock.Category = "General";
//Sets the description and the insert behavior.
buildingBlock.Description = "Address of the company.";
buildingBlock.Behavior = BuildingBlockBehavior.Paragraph;
//Creates a section that holds the content of the building block.
WSection section = new WSection(document);
//Adds a formatted paragraph.
IWTextRange textRange = section.AddParagraph().AppendText("Adventure Works Cycles");
textRange.CharacterFormat.Bold = true;
textRange.CharacterFormat.FontSize = 14;
//Adds more paragraphs.
section.AddParagraph().AppendText("123 Main Street");
section.AddParagraph().AppendText("Seattle, WA 98101");
//Adds the section to the building block.
buildingBlock.Sections.Add(section);
//Adds the building block to the glossary document.
glossary.BuildingBlocks.Add(buildingBlock);
//Saves the Word document to MemoryStream.
MemoryStream stream = new MemoryStream();
document.Save(stream, FormatType.Docx);
//Closes the document.
document.Close();
```

---

## Create and Insert AutoText

#### Common for Cross-Platform and Windows-Specific
```csharp
//Creates a new Word document.
WordDocument document = new WordDocument();
IWSection section = document.AddSection();
section.AddParagraph().AppendText("Quarterly Summary");
//Creates the glossary document.
document.GlossaryDocument = new GlossaryDocument(document);
GlossaryDocument glossary = document.GlossaryDocument;
//Creates a building block in the AutoText gallery.
BuildingBlock autoText = new BuildingBlock(glossary);
autoText.Name = "Confidential";
autoText.Gallery = BuildingBlockGallery.AutoText;
autoText.Category = "General";
//Adds the content of the AutoText entry.
WSection blockSection = new WSection(document);
IWTextRange text = blockSection.AddParagraph().AppendText("This document is confidential.");
text.CharacterFormat.Italic = true;
autoText.Sections.Add(blockSection);
glossary.BuildingBlocks.Add(autoText);
//Inserts the AutoText entry through an AUTOTEXT field.
IWParagraph paragraph = section.AddParagraph();
WAutoTextField field = paragraph.AppendField("AutoText", FieldType.FieldAutoText) as WAutoTextField;
//Sets the name of the AutoText entry that the field inserts.
field.EntryName = "Confidential";
//Updates the fields to fill the field result with the AutoText content.
document.UpdateDocumentFields();
//Saves the Word document to MemoryStream.
MemoryStream stream = new MemoryStream();
document.Save(stream, FormatType.Docx);
//Closes the document.
document.Close();
```

---

## Access and Modify Existing Building Blocks

#### Common for Cross-Platform and Windows-Specific
```csharp
//Opens an existing Word document.
FileStream fileStream = new FileStream("Template.docx", FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
WordDocument document = new WordDocument(fileStream, FormatType.Docx);
GlossaryDocument glossary = document.GlossaryDocument;

if (glossary != null)
{
    //Gets the building block that matches the gallery, category, and name.
    BuildingBlock buildingBlock = glossary.GetBuildingBlock(
        BuildingBlockGallery.AutoText, "General", "CompanyAddress");

    if (buildingBlock != null)
    {
        //Changes the description of the building block.
        buildingBlock.Description = "Head office address.";

        //Adds a paragraph to the content of the building block.
        buildingBlock.FirstSection.AddParagraph()
            .AppendText("Phone: (206) 555-0100");
    }
}

//Saves the Word document to MemoryStream.
MemoryStream stream = new MemoryStream();
document.Save(stream, FormatType.Docx);

//Closes the document.
document.Close();
fileStream.Dispose();
```

---

## Remove Building Blocks

#### Common for Cross-Platform and Windows-Specific
```csharp
//Opens an existing Word document.
FileStream fileStream = new FileStream("Template.docx", FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
WordDocument document = new WordDocument(fileStream, FormatType.Docx);
GlossaryDocument glossary = document.GlossaryDocument;
if (glossary != null)
{
    //Gets the building block to remove.
    BuildingBlock buildingBlock = glossary.GetBuildingBlock(BuildingBlockGallery.AutoText, "General", "CompanyAddress");
    //Removes the building block from the glossary document.
    if (buildingBlock != null)
        glossary.BuildingBlocks.Remove(buildingBlock);
}
//Saves the Word document to MemoryStream.
MemoryStream stream = new MemoryStream();
document.Save(stream, FormatType.Docx);
//Closes the document.
document.Close();
fileStream.Dispose();
```

---

## Key Properties and Methods

| Item | Type | Description |
|------|------|-------------|
| `WordDocument.GlossaryDocument` | Property | Glossary document that stores the building blocks |
| `GlossaryDocument.BuildingBlocks` | Property | Collection of building blocks (`Add`, `Remove`) |
| `GlossaryDocument.GetBuildingBlock(gallery, category, name)` | Method | Gets a building block by gallery, category, and name |
| `BuildingBlock.Name` | Property | Name of the building block |
| `BuildingBlock.Gallery` | Property | Gallery type (`BuildingBlockGallery`) |
| `BuildingBlock.Category` | Property | Category of the building block |
| `BuildingBlock.Description` | Property | Description of the building block |
| `BuildingBlock.Behavior` | Property | Insert behavior (`BuildingBlockBehavior`) |
| `BuildingBlock.Sections` | Property | Sections holding the building block content |
| `WAutoTextField.EntryName` | Property | Name of the AutoText entry that the AUTOTEXT field inserts |
| `FieldType.FieldAutoText` | Enum | Field type for an AUTOTEXT field |
| `WordDocument.UpdateDocumentFields()` | Method | Updates fields so the AUTOTEXT field result is filled |
| `BuildingBlock.FirstSection` | Property | First section of the building block content |

---

## Placeholders

- `"Template.docx"` → Replace with `"{docx-file-path}"`
- `"CompanyAddress"` → Replace with `"{building-block-name}"`
- `"General"` → Replace with `"{building-block-category}"`
